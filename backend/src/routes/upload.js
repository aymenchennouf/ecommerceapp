import express from 'express'
import multer from 'multer'
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import { v4 as uuidv4 } from 'uuid'
import { getUser } from '../middleware/auth.js'

const router = express.Router()

// Configure Cloudflare R2 client
const r2Client = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.CLOUDFLARE_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || '',
  },
})

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // Check file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed.'))
    }
  }
})

// Upload single image to Cloudflare R2
router.post('/image', upload.single('image'), async (req, res) => {
  try {
    // Check authentication - require admin for now
    const user = await getUser(req)
    if (!user) {
      return res.status(401).json({ error: 'Authentication required' })
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }

    // R2 configuration
    const bucketName = process.env.R2_BUCKET_NAME
    const publicDomain = process.env.R2_PUBLIC_DOMAIN

    if (!bucketName) {
      return res.status(500).json({ error: 'R2 bucket configuration missing' })
    }

    // Generate unique filename
    const fileExtension = req.file.originalname.split('.').pop()
    const uniqueFilename = `products/${uuidv4()}.${fileExtension}`

    // Upload to R2
    console.log('Uploading to R2 bucket:', bucketName)
    
    const uploadCommand = new PutObjectCommand({
      Bucket: bucketName,
      Key: uniqueFilename,
      Body: req.file.buffer,
      ContentType: req.file.mimetype,
      Metadata: {
        originalName: req.file.originalname,
        uploadedBy: user.userId,
        uploadedAt: new Date().toISOString(),
        productImage: 'true'
      }
    })

    await r2Client.send(uploadCommand)
    console.log('R2 upload successful:', uniqueFilename)

    // Generate public URL
    let imageUrl
    if (publicDomain) {
      // If you have a custom domain configured for R2
      imageUrl = `https://${publicDomain}/${uniqueFilename}`
    } else {
      // Use R2.dev public URL with the correct hash
      const publicHash = process.env.R2_PUBLIC_HASH || process.env.CLOUDFLARE_ACCOUNT_ID
      imageUrl = `https://pub-${publicHash}.r2.dev/${uniqueFilename}`
    }
    
    res.json({
      success: true,
      url: imageUrl,
      filename: uniqueFilename,
      originalName: req.file.originalname
    })

  } catch (error) {
    console.error('R2 upload error:', error)
    res.status(500).json({ 
      error: 'Upload failed', 
      details: error.message 
    })
  }
})

// Upload multiple images to R2
router.post('/images', upload.array('images', 5), async (req, res) => {
  try {
    // Check authentication
    const user = await getUser(req)
    if (!user) {
      return res.status(401).json({ error: 'Authentication required' })
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' })
    }

    const bucketName = process.env.R2_BUCKET_NAME
    const publicDomain = process.env.R2_PUBLIC_DOMAIN

    if (!bucketName) {
      return res.status(500).json({ error: 'R2 bucket configuration missing' })
    }

    // Upload all files to R2
    const uploadPromises = req.files.map(async (file) => {
      // Generate unique filename
      const fileExtension = file.originalname.split('.').pop()
      const uniqueFilename = `products/${uuidv4()}.${fileExtension}`

      const uploadCommand = new PutObjectCommand({
        Bucket: bucketName,
        Key: uniqueFilename,
        Body: file.buffer,
        ContentType: file.mimetype,
        Metadata: {
          originalName: file.originalname,
          uploadedBy: user.userId,
          uploadedAt: new Date().toISOString(),
          productImage: 'true'
        }
      })

      await r2Client.send(uploadCommand)

      // Generate public URL
      let imageUrl
      if (publicDomain) {
        imageUrl = `https://${publicDomain}/${uniqueFilename}`
      } else {
        // Use R2.dev public URL with the correct hash
        const publicHash = process.env.R2_PUBLIC_HASH || process.env.CLOUDFLARE_ACCOUNT_ID
        imageUrl = `https://pub-${publicHash}.r2.dev/${uniqueFilename}`
      }

      return {
        url: imageUrl,
        filename: uniqueFilename,
        originalName: file.originalname
      }
    })

    const results = await Promise.all(uploadPromises)
    
    res.json({
      success: true,
      images: results
    })

  } catch (error) {
    console.error('Multiple R2 upload error:', error)
    res.status(500).json({ 
      error: 'Upload failed', 
      details: error.message 
    })
  }
})

export default router