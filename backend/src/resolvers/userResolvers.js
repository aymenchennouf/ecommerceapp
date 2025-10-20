import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  })
}

export const userResolvers = {
  Query: {
    me: async (parent, args, { prisma, user }) => {
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      return await prisma.user.findUnique({
        where: { id: user.userId },
        include: {
          orders: {
            include: { orderItems: { include: { product: true } } }
          },
          cartItems: {
            include: { product: true }
          },
          reviews: {
            include: { product: true }
          }
        }
      })
    },
  },
  
  Mutation: {
    register: async (parent, { input }, { prisma }) => {
      const { email, password, firstName, lastName, phone } = input
      
      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email }
      })
      
      if (existingUser) {
        throw new Error('User with this email already exists')
      }
      
      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12)
      
      // Create user
      const user = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
          firstName,
          lastName,
          phone
        }
      })
      
      // Generate token
      const token = generateToken(user.id)
      
      return {
        token,
        user
      }
    },
    
    login: async (parent, { input }, { prisma }) => {
      const { email, password } = input
      
      // Find user
      const user = await prisma.user.findUnique({
        where: { email }
      })
      
      if (!user) {
        throw new Error('Invalid email or password')
      }
      
      // Check password
      const isValidPassword = await bcrypt.compare(password, user.password)
      
      if (!isValidPassword) {
        throw new Error('Invalid email or password')
      }
      
      // Generate token
      const token = generateToken(user.id)
      
      return {
        token,
        user
      }
    },

    // Admin User Management
    createUser: async (parent, { input }, { prisma, user }) => {
      // Check if user is authenticated and is admin
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const currentUser = await prisma.user.findUnique({ where: { id: user.userId } })
      if (!currentUser || (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPER_ADMIN')) {
        throw new Error('Access denied. Admin privileges required.')
      }
      
      try {
        const { email, password, firstName, lastName, phone, address, city, state, zipCode, country, role } = input
        
        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
          where: { email }
        })
        
        if (existingUser) {
          throw new Error('User with this email already exists')
        }
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12)
        
        // Create user
        return await prisma.user.create({
          data: {
            email,
            password: hashedPassword,
            firstName,
            lastName,
            phone,
            address,
            city,
            state,
            zipCode,
            country: country || 'United States',
            role: role || 'USER'
          }
        })
      } catch (error) {
        console.error('Error creating user:', error)
        throw new Error('Failed to create user')
      }
    },

    updateUser: async (parent, { userId, input }, { prisma, user }) => {
      // Check if user is authenticated and is admin
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const currentUser = await prisma.user.findUnique({ where: { id: user.userId } })
      if (!currentUser || (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPER_ADMIN')) {
        throw new Error('Access denied. Admin privileges required.')
      }
      try {
        const updateData = { ...input }
        
        // If password is being updated, hash it
        if (input.password) {
          updateData.password = await bcrypt.hash(input.password, 12)
        }
        
        return await prisma.user.update({
          where: { id: userId },
          data: updateData
        })
      } catch (error) {
        console.error('Error updating user:', error)
        throw new Error('Failed to update user')
      }
    },

    deleteUser: async (parent, { userId }, { prisma, user }) => {
      // Check if user is authenticated and is admin
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const currentUser = await prisma.user.findUnique({ where: { id: user.userId } })
      if (!currentUser || (currentUser.role !== 'ADMIN' && currentUser.role !== 'SUPER_ADMIN')) {
        throw new Error('Access denied. Admin privileges required.')
      }
      
      try {
        return await prisma.user.delete({
          where: { id: userId }
        })
      } catch (error) {
        console.error('Error deleting user:', error)
        throw new Error('Failed to delete user')
      }
    }
    
  }
}