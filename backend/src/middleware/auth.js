import jwt from 'jsonwebtoken'

export const getUser = async (req) => {
  const token = req.headers.authorization?.replace('Bearer ', '')
  
  if (!token) {
    return null
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    return decoded
  } catch (error) {
    return null
  }
}

export const requireAuth = (user) => {
  if (!user) {
    throw new Error('You must be logged in to perform this action')
  }
  return user
}