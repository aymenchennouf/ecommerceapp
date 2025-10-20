export const productResolvers = {
  Query: {
    products: async (parent, { categoryId, search, limit = 20, offset = 0 }, { prisma }) => {
      const where = {}
      
      if (categoryId) {
        where.categoryId = categoryId
      }
      
      if (search) {
        where.OR = [
          { name: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } }
        ]
      }
      
      return await prisma.product.findMany({
        where,
        include: {
          category: true,
          reviews: {
            include: { user: true }
          }
        },
        take: limit,
        skip: offset,
        orderBy: { createdAt: 'desc' }
      })
    },
    
    product: async (parent, { id }, { prisma }) => {
      return await prisma.product.findUnique({
        where: { id },
        include: {
          category: true,
          reviews: {
            include: { user: true },
            orderBy: { createdAt: 'desc' }
          }
        }
      })
    },
    
    categories: async (parent, args, { prisma }) => {
      return await prisma.category.findMany({
        include: {
          products: true
        },
        orderBy: { name: 'asc' }
      })
    },
    
    category: async (parent, { id }, { prisma }) => {
      return await prisma.category.findUnique({
        where: { id },
        include: {
          products: true
        }
      })
    },
  },
  
  Mutation: {
    // Create Product (Admin only)
    createProduct: async (parent, { input }, { prisma, user }) => {
      // Check if user is authenticated and is admin
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const currentUser = await prisma.user.findUnique({ where: { id: user.userId } })
      if (!currentUser || (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPER_ADMIN')) {
        throw new Error('Access denied. Admin privileges required.')
      }
      
      try {
        const {
          name,
          description,
          price,
          originalPrice,
          discount = 0,
          image,
          images = [],
          colors = [],
          storage = [],
          features = [],
          specifications = {},
          inStock = true,
          stockQuantity = 0,
          categoryId
        } = input

        return await prisma.product.create({
          data: {
            name,
            description,
            price,
            originalPrice,
            discount,
            image,
            images,
            colors,
            storage,
            features,
            specifications,
            inStock,
            stockQuantity,
            categoryId
          },
          include: {
            category: true
          }
        })
      } catch (error) {
        console.error('Error creating product:', error)
        throw new Error('Failed to create product')
      }
    },

    // Update Product (Admin only)
    updateProduct: async (parent, { productId, input }, { prisma, user }) => {
      // Check if user is authenticated and is admin
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const currentUser = await prisma.user.findUnique({ where: { id: user.userId } })
      if (!currentUser || (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPER_ADMIN')) {
        throw new Error('Access denied. Admin privileges required.')
      }
      
      try {
        return await prisma.product.update({
          where: { id: productId },
          data: input,
          include: {
            category: true
          }
        })
      } catch (error) {
        console.error('Error updating product:', error)
        throw new Error('Failed to update product')
      }
    },

    // Delete Product (Admin only)
    deleteProduct: async (parent, { productId }, { prisma, user }) => {
      // Check if user is authenticated and is admin
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const currentUser = await prisma.user.findUnique({ where: { id: user.userId } })
      if (!currentUser || (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPER_ADMIN')) {
        throw new Error('Access denied. Admin privileges required.')
      }
      
      try {
        return await prisma.product.delete({
          where: { id: productId },
          include: {
            category: true
          }
        })
      } catch (error) {
        console.error('Error deleting product:', error)
        throw new Error('Failed to delete product')
      }
    },

    // Create Category (Admin only)
    createCategory: async (parent, { input }, { prisma, user }) => {
      // Check if user is authenticated and is admin
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const currentUser = await prisma.user.findUnique({ where: { id: user.userId } })
      if (!currentUser || (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPER_ADMIN')) {
        throw new Error('Access denied. Admin privileges required.')
      }
      
      try {
        const { name, description, icon, slug } = input
        
        return await prisma.category.create({
          data: {
            name,
            description,
            icon,
            slug
          }
        })
      } catch (error) {
        console.error('Error creating category:', error)
        throw new Error('Failed to create category')
      }
    }
  }
}