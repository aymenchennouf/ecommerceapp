export const cartResolvers = {
  Query: {
    myCart: async (parent, args, { prisma, user }) => {
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      return await prisma.cartItem.findMany({
        where: { userId: user.userId },
        include: {
          product: {
            include: { category: true }
          }
        },
        orderBy: { createdAt: 'desc' }
      })
    },
  },
  
  Mutation: {
    addToCart: async (parent, { input }, { prisma, user }) => {
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const { productId, quantity, selectedColor, selectedStorage } = input
      
      // Check if product exists
      const product = await prisma.product.findUnique({
        where: { id: productId }
      })
      
      if (!product) {
        throw new Error('Product not found')
      }
      
      if (!product.inStock || product.stockQuantity < quantity) {
        throw new Error('Product is out of stock')
      }
      
      // Check if item already exists in cart
      const existingCartItem = await prisma.cartItem.findUnique({
        where: {
          userId_productId: {
            userId: user.userId,
            productId
          }
        }
      })
      
      if (existingCartItem) {
        // Update existing cart item
        return await prisma.cartItem.update({
          where: { id: existingCartItem.id },
          data: {
            quantity: existingCartItem.quantity + quantity,
            selectedColor: selectedColor || existingCartItem.selectedColor,
            selectedStorage: selectedStorage || existingCartItem.selectedStorage
          },
          include: {
            product: {
              include: { category: true }
            }
          }
        })
      } else {
        // Create new cart item
        return await prisma.cartItem.create({
          data: {
            userId: user.userId,
            productId,
            quantity,
            selectedColor,
            selectedStorage
          },
          include: {
            product: {
              include: { category: true }
            }
          }
        })
      }
    },
    
    updateCartItem: async (parent, { input }, { prisma, user }) => {
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const { cartItemId, quantity, selectedColor, selectedStorage } = input
      
      // Check if cart item belongs to user
      const cartItem = await prisma.cartItem.findFirst({
        where: {
          id: cartItemId,
          userId: user.userId
        }
      })
      
      if (!cartItem) {
        throw new Error('Cart item not found')
      }
      
      return await prisma.cartItem.update({
        where: { id: cartItemId },
        data: {
          quantity,
          selectedColor,
          selectedStorage
        },
        include: {
          product: {
            include: { category: true }
          }
        }
      })
    },
    
    removeFromCart: async (parent, { cartItemId }, { prisma, user }) => {
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      // Check if cart item belongs to user
      const cartItem = await prisma.cartItem.findFirst({
        where: {
          id: cartItemId,
          userId: user.userId
        }
      })
      
      if (!cartItem) {
        throw new Error('Cart item not found')
      }
      
      await prisma.cartItem.delete({
        where: { id: cartItemId }
      })
      
      return true
    },
    
    clearCart: async (parent, args, { prisma, user }) => {
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      await prisma.cartItem.deleteMany({
        where: { userId: user.userId }
      })
      
      return true
    },
  }
}