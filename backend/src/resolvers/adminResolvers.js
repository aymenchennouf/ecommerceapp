export const adminResolvers = {
  Query: {
    // Get admin dashboard statistics
    adminStats: async (parent, args, { prisma, user }) => {
      // Check if user is authenticated and is admin
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const currentUser = await prisma.user.findUnique({ where: { id: user.userId } })
      if (!currentUser || (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPER_ADMIN')) {
        throw new Error('Access denied. Admin privileges required.')
      }
      
      try {
        // Get total products
        const totalProducts = await prisma.product.count()
        
        // Get total orders
        const totalOrders = await prisma.order.count()
        
        // Get total users
        const totalUsers = await prisma.user.count()
        
        // Calculate total revenue
        const orders = await prisma.order.findMany({
          where: {
            status: 'DELIVERED'
          }
        })
        const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0)
        
        // Get recent orders
        const recentOrders = await prisma.order.findMany({
          take: 5,
          orderBy: { createdAt: 'desc' },
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true
              }
            }
          }
        })
        
        return {
          totalProducts,
          totalOrders,
          totalUsers,
          totalRevenue,
          recentOrders
        }
      } catch (error) {
        console.error('Error fetching admin stats:', error)
        throw new Error('Failed to fetch admin statistics')
      }
    },

    // Get all orders (admin only)
    orders: async (parent, args, { prisma, user }) => {
      // Check if user is authenticated and is admin
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const currentUser = await prisma.user.findUnique({ where: { id: user.userId } })
      if (!currentUser || (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPER_ADMIN')) {
        throw new Error('Access denied. Admin privileges required.')
      }
      
      try {
        return await prisma.order.findMany({
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true
              }
            },
            orderItems: {
              include: {
                product: {
                  select: {
                    id: true,
                    name: true,
                    image: true
                  }
                }
              }
            }
          },
          orderBy: { createdAt: 'desc' }
        })
      } catch (error) {
        console.error('Error fetching orders:', error)
        throw new Error('Failed to fetch orders')
      }
    },

    // Get all users (admin only)
    users: async (parent, args, { prisma, user }) => {
      // Check if user is authenticated and is admin
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const currentUser = await prisma.user.findUnique({ where: { id: user.userId } })
      if (!currentUser || (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPER_ADMIN')) {
        throw new Error('Access denied. Admin privileges required.')
      }
      
      try {
        return await prisma.user.findMany({
          include: {
            orders: {
              select: {
                id: true,
                total: true
              }
            }
          },
          orderBy: { createdAt: 'desc' }
        })
      } catch (error) {
        console.error('Error fetching users:', error)
        throw new Error('Failed to fetch users')
      }
    }
  },

  Mutation: {
    // Update order status (admin only)
    updateOrderStatus: async (parent, { orderId, status }, { prisma, user }) => {
      // Check if user is authenticated and is admin
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const currentUser = await prisma.user.findUnique({ where: { id: user.userId } })
      if (!currentUser || (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPER_ADMIN')) {
        throw new Error('Access denied. Admin privileges required.')
      }
      
      try {
        return await prisma.order.update({
          where: { id: orderId },
          data: { status },
          include: {
            user: true,
            orderItems: {
              include: {
                product: true
              }
            }
          }
        })
      } catch (error) {
        console.error('Error updating order status:', error)
        throw new Error('Failed to update order status')
      }
    }
  }
}