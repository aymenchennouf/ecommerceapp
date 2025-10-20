export const orderResolvers = {
  Query: {
    myOrders: async (parent, args, { prisma, user }) => {
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      return await prisma.order.findMany({
        where: { userId: user.userId },
        include: {
          orderItems: {
            include: { product: true }
          }
        },
        orderBy: { createdAt: 'desc' }
      })
    },
    
    order: async (parent, { id }, { prisma, user }) => {
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const order = await prisma.order.findFirst({
        where: {
          id,
          userId: user.userId
        },
        include: {
          orderItems: {
            include: { product: true }
          },
          user: true
        }
      })
      
      if (!order) {
        throw new Error('Order not found')
      }
      
      return order
    },
  },
  
  Mutation: {
    createOrder: async (parent, { input }, { prisma, user }) => {
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const { shippingAddress, shippingMethod, paymentMethod } = input
      
      // Get user's cart items
      const cartItems = await prisma.cartItem.findMany({
        where: { userId: user.userId },
        include: { product: true }
      })
      
      if (cartItems.length === 0) {
        throw new Error('Cart is empty')
      }
      
      // Calculate totals
      let subtotal = 0
      const orderItems = []
      
      for (const cartItem of cartItems) {
        const itemTotal = cartItem.product.price * cartItem.quantity
        subtotal += itemTotal
        
        orderItems.push({
          productId: cartItem.productId,
          quantity: cartItem.quantity,
          price: cartItem.product.price,
          selectedColor: cartItem.selectedColor,
          selectedStorage: cartItem.selectedStorage
        })
        
        // Check stock availability
        if (!cartItem.product.inStock || cartItem.product.stockQuantity < cartItem.quantity) {
          throw new Error(`Product ${cartItem.product.name} is out of stock`)
        }
      }
      
      const shipping = shippingMethod === 'express' ? 25 : 0
      const tax = Math.round(subtotal * 0.08 * 100) / 100
      const total = subtotal + shipping + tax
      
      // Create order in a transaction
      const order = await prisma.$transaction(async (tx) => {
        // Create the order
        const newOrder = await tx.order.create({
          data: {
            userId: user.userId,
            status: 'PENDING',
            total,
            subtotal,
            tax,
            shipping,
            shippingMethod,
            paymentMethod,
            paymentStatus: 'PENDING',
            shippingAddress,
            orderItems: {
              create: orderItems
            }
          },
          include: {
            orderItems: {
              include: { product: true }
            }
          }
        })
        
        // Update product stock quantities
        for (const cartItem of cartItems) {
          await tx.product.update({
            where: { id: cartItem.productId },
            data: {
              stockQuantity: {
                decrement: cartItem.quantity
              }
            }
          })
        }
        
        // Clear the cart
        await tx.cartItem.deleteMany({
          where: { userId: user.userId }
        })
        
        return newOrder
      })
      
      return order
    },
    
    updateOrderStatus: async (parent, { orderId, status }, { prisma, user }) => {
      // This would typically be admin-only
      // Add proper authorization checks here
      
      return await prisma.order.update({
        where: { id: orderId },
        data: { status },
        include: {
          orderItems: {
            include: { product: true }
          },
          user: true
        }
      })
    },
    
  }
}