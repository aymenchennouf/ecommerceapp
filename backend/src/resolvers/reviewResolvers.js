export const reviewResolvers = {
  Mutation: {
    addReview: async (parent, { input }, { prisma, user }) => {
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const { productId, rating, title, comment } = input
      
      // Check if product exists
      const product = await prisma.product.findUnique({
        where: { id: productId }
      })
      
      if (!product) {
        throw new Error('Product not found')
      }
      
      // Check if user has already reviewed this product
      const existingReview = await prisma.review.findUnique({
        where: {
          userId_productId: {
            userId: user.userId,
            productId
          }
        }
      })
      
      if (existingReview) {
        throw new Error('You have already reviewed this product')
      }
      
      // Check if user has purchased this product
      const userPurchase = await prisma.orderItem.findFirst({
        where: {
          productId,
          order: {
            userId: user.userId,
            status: 'DELIVERED'
          }
        }
      })
      
      if (!userPurchase) {
        throw new Error('You can only review products you have purchased')
      }
      
      // Create review and update product rating in a transaction
      return await prisma.$transaction(async (tx) => {
        // Create the review
        const review = await tx.review.create({
          data: {
            userId: user.userId,
            productId,
            rating,
            title,
            comment
          },
          include: {
            user: true,
            product: true
          }
        })
        
        // Recalculate product rating
        const reviews = await tx.review.findMany({
          where: { productId }
        })
        
        const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        
        await tx.product.update({
          where: { id: productId },
          data: {
            rating: Math.round(avgRating * 10) / 10, // Round to 1 decimal place
            reviewCount: reviews.length
          }
        })
        
        return review
      })
    },
    
    updateReview: async (parent, { reviewId, input }, { prisma, user }) => {
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      const { rating, title, comment } = input
      
      // Check if review belongs to user
      const review = await prisma.review.findFirst({
        where: {
          id: reviewId,
          userId: user.userId
        }
      })
      
      if (!review) {
        throw new Error('Review not found')
      }
      
      // Update review and recalculate product rating in a transaction
      return await prisma.$transaction(async (tx) => {
        // Update the review
        const updatedReview = await tx.review.update({
          where: { id: reviewId },
          data: { rating, title, comment },
          include: {
            user: true,
            product: true
          }
        })
        
        // Recalculate product rating
        const reviews = await tx.review.findMany({
          where: { productId: review.productId }
        })
        
        const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        
        await tx.product.update({
          where: { id: review.productId },
          data: {
            rating: Math.round(avgRating * 10) / 10,
            reviewCount: reviews.length
          }
        })
        
        return updatedReview
      })
    },
    
    deleteReview: async (parent, { reviewId }, { prisma, user }) => {
      if (!user) {
        throw new Error('Not authenticated')
      }
      
      // Check if review belongs to user
      const review = await prisma.review.findFirst({
        where: {
          id: reviewId,
          userId: user.userId
        }
      })
      
      if (!review) {
        throw new Error('Review not found')
      }
      
      // Delete review and recalculate product rating in a transaction
      await prisma.$transaction(async (tx) => {
        // Delete the review
        await tx.review.delete({
          where: { id: reviewId }
        })
        
        // Recalculate product rating
        const reviews = await tx.review.findMany({
          where: { productId: review.productId }
        })
        
        let avgRating = 0
        if (reviews.length > 0) {
          avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          avgRating = Math.round(avgRating * 10) / 10
        }
        
        await tx.product.update({
          where: { id: review.productId },
          data: {
            rating: avgRating,
            reviewCount: reviews.length
          }
        })
      })
      
      return true
    },
  }
}