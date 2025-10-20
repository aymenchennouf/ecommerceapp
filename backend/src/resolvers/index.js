import { userResolvers } from './userResolvers.js'
import { productResolvers } from './productResolvers.js'
import { orderResolvers } from './orderResolvers.js'
import { cartResolvers } from './cartResolvers.js'
import { reviewResolvers } from './reviewResolvers.js'
import { adminResolvers } from './adminResolvers.js'
import { GraphQLScalarType, Kind } from 'graphql'
import { GraphQLJSON } from 'graphql-type-json'

// Custom DateTime scalar
const DateTimeScalar = new GraphQLScalarType({
  name: 'DateTime',
  description: 'DateTime custom scalar type',
  serialize(value) {
    return value instanceof Date ? value.toISOString() : null
  },
  parseValue(value) {
    return new Date(value)
  },
  parseLiteral(ast) {
    if (ast.kind === Kind.STRING) {
      return new Date(ast.value)
    }
    return null
  },
})

export const resolvers = {
  DateTime: DateTimeScalar,
  JSON: GraphQLJSON,
  
  Query: {
    ...productResolvers.Query,
    ...userResolvers.Query,
    ...orderResolvers.Query,
    ...cartResolvers.Query,
    ...adminResolvers.Query,
  },
  
  Mutation: {
    ...userResolvers.Mutation,
    ...productResolvers.Mutation,
    ...orderResolvers.Mutation,
    ...cartResolvers.Mutation,
    ...reviewResolvers.Mutation,
    ...adminResolvers.Mutation,
  },
  
  // Type resolvers for relationships
  User: {
    orders: async (parent, args, { prisma }) => {
      return await prisma.order.findMany({
        where: { userId: parent.id },
        include: { orderItems: { include: { product: true } } }
      })
    },
    cartItems: async (parent, args, { prisma }) => {
      return await prisma.cartItem.findMany({
        where: { userId: parent.id },
        include: { product: true }
      })
    },
    reviews: async (parent, args, { prisma }) => {
      return await prisma.review.findMany({
        where: { userId: parent.id },
        include: { product: true }
      })
    },
  },
  
  Product: {
    category: async (parent, args, { prisma }) => {
      return await prisma.category.findUnique({
        where: { id: parent.categoryId }
      })
    },
    reviews: async (parent, args, { prisma }) => {
      return await prisma.review.findMany({
        where: { productId: parent.id },
        include: { user: true }
      })
    },
  },
  
  Category: {
    products: async (parent, args, { prisma }) => {
      return await prisma.product.findMany({
        where: { categoryId: parent.id }
      })
    },
  },
  
  Order: {
    user: async (parent, args, { prisma }) => {
      return await prisma.user.findUnique({
        where: { id: parent.userId }
      })
    },
    orderItems: async (parent, args, { prisma }) => {
      return await prisma.orderItem.findMany({
        where: { orderId: parent.id },
        include: { product: true }
      })
    },
  },
  
  OrderItem: {
    product: async (parent, args, { prisma }) => {
      return await prisma.product.findUnique({
        where: { id: parent.productId }
      })
    },
  },
  
  CartItem: {
    user: async (parent, args, { prisma }) => {
      return await prisma.user.findUnique({
        where: { id: parent.userId }
      })
    },
    product: async (parent, args, { prisma }) => {
      return await prisma.product.findUnique({
        where: { id: parent.productId }
      })
    },
  },
  
  Review: {
    user: async (parent, args, { prisma }) => {
      return await prisma.user.findUnique({
        where: { id: parent.userId }
      })
    },
    product: async (parent, args, { prisma }) => {
      return await prisma.product.findUnique({
        where: { id: parent.productId }
      })
    },
  },
}