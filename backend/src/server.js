import { ApolloServer } from '@apollo/server'
import { expressMiddleware } from '@apollo/server/express4'
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer'
import express from 'express'
import http from 'http'
import cors from 'cors'
import dotenv from 'dotenv'
import { PrismaClient } from '@prisma/client'

import { typeDefs } from './schema/typeDefs.js'
import { resolvers } from './resolvers/index.js'
import { getUser } from './middleware/auth.js'
import uploadRouter from './routes/upload.js'

// Load environment variables
dotenv.config()

// Initialize Prisma Client
const prisma = new PrismaClient()

// Create Express app
const app = express()
const httpServer = http.createServer(app)

// Create Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  formatError: (error) => {
    console.error('GraphQL Error:', error)
    return {
      message: error.message,
      code: error.extensions?.code,
      path: error.path,
    }
  },
})

async function startServer() {
  // Start Apollo Server
  await server.start()

  // Apply CORS globally
  app.use(cors({
    origin: [
      'http://localhost:5173',
      'http://localhost:5174', 
      'http://localhost:5175',
      'http://192.168.1.14:5173', // Network access
      process.env.FRONTEND_URL
    ].filter(Boolean),
    credentials: true,
  }))

  // Apply upload routes
  app.use('/api/upload', uploadRouter)

  // Apply GraphQL middleware
  app.use(
    '/graphql',
    express.json({ limit: '50mb' }),
    expressMiddleware(server, {
      context: async ({ req }) => {
        // Get user from token
        const user = await getUser(req)
        
        return {
          prisma,
          user,
          req,
        }
      },
    })
  )

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() })
  })

  // Start HTTP server
  const PORT = process.env.PORT || 4000
  
  await new Promise((resolve) => {
    httpServer.listen({ port: PORT }, resolve)
  })
  
  console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`)
  console.log(`📊 GraphQL Playground available in development`)
  console.log(`🏥 Health check available at http://localhost:${PORT}/health`)
}

// Handle graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down gracefully')
  await prisma.$disconnect()
  httpServer.close(() => {
    console.log('Process terminated')
  })
})

process.on('SIGINT', async () => {
  console.log('SIGINT received, shutting down gracefully')
  await prisma.$disconnect()
  httpServer.close(() => {
    console.log('Process terminated')
  })
})

// Start the server
startServer().catch((error) => {
  console.error('Failed to start server:', error)
  process.exit(1)
})