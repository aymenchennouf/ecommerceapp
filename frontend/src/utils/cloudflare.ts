// Cloudflare Images Upload Utility

interface CloudflareConfig {
  accountId: string
  apiToken: string
  baseUrl: string
}

interface UploadResponse {
  success: boolean
  result?: {
    id: string
    filename: string
    uploaded: string
    requireSignedURLs: boolean
    variants: string[]
  }
  errors?: Array<{
    code: number
    message: string
  }>
}

// Configuration - these should be environment variables
const CLOUDFLARE_CONFIG: CloudflareConfig = {
  accountId: import.meta.env.VITE_CLOUDFLARE_ACCOUNT_ID || '',
  apiToken: import.meta.env.VITE_CLOUDFLARE_API_TOKEN || '',
  baseUrl: 'https://api.cloudflare.com/client/v4'
}

// Upload single image to Cloudflare Images via backend
export const uploadImageToCloudflare = async (file: File): Promise<string> => {
  const formData = new FormData()
  formData.append('image', file)

  try {
    // Get authentication token from localStorage
    const token = localStorage.getItem('token')
    
    const response = await fetch('http://192.168.1.14:4000/api/upload/image', {
      method: 'POST',
      headers: {
        ...(token && { 'Authorization': `Bearer ${token}` }),
      },
      body: formData,
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Upload failed' }))
      throw new Error(errorData.error || `Upload failed: ${response.status} ${response.statusText}`)
    }

    const result = await response.json()

    if (!result.success || !result.url) {
      throw new Error('Upload failed: No URL returned')
    }

    return result.url
  } catch (error) {
    console.error('Error uploading to Cloudflare:', error)
    throw error
  }
}

// Upload multiple images
export const uploadMultipleImages = async (files: File[]): Promise<string[]> => {
  const uploadPromises = files.map(file => uploadImageToCloudflare(file))
  
  try {
    const results = await Promise.all(uploadPromises)
    return results
  } catch (error) {
    console.error('Error uploading multiple images:', error)
    throw error
  }
}

// Validate image file
export const validateImageFile = (file: File): boolean => {
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
  const maxSize = 10 * 1024 * 1024 // 10MB

  if (!validTypes.includes(file.type)) {
    throw new Error('Invalid file type. Please upload JPEG, PNG, WebP, or GIF images.')
  }

  if (file.size > maxSize) {
    throw new Error('File size too large. Please upload images smaller than 10MB.')
  }

  return true
}

// Get optimized image URL with transformations
export const getOptimizedImageUrl = (imageId: string, options?: {
  width?: number
  height?: number
  quality?: number
  format?: 'auto' | 'webp' | 'avif' | 'jpeg' | 'png'
}): string => {
  const { width, height, quality = 85, format = 'auto' } = options || {}
  
  let variant = 'public'
  
  // Build custom variant string if transformations are needed
  if (width || height || format !== 'auto' || quality !== 85) {
    const transformations = []
    if (width) transformations.push(`w=${width}`)
    if (height) transformations.push(`h=${height}`)
    if (quality !== 85) transformations.push(`q=${quality}`)
    if (format !== 'auto') transformations.push(`f=${format}`)
    
    // For this example, we'll use the public variant
    // In production, you might want to create custom variants in Cloudflare
    variant = 'public'
  }
  
  return `https://imagedelivery.net/${CLOUDFLARE_CONFIG.accountId}/${imageId}/${variant}`
}

// Extract image ID from Cloudflare URL
export const extractImageIdFromUrl = (url: string): string | null => {
  const match = url.match(/imagedelivery\.net\/[^\/]+\/([^\/]+)\//)
  return match ? match[1] : null
}

// Delete image from Cloudflare (optional - for cleanup)
export const deleteImageFromCloudflare = async (imageId: string): Promise<boolean> => {
  if (!CLOUDFLARE_CONFIG.accountId || !CLOUDFLARE_CONFIG.apiToken) {
    throw new Error('Cloudflare configuration is missing')
  }

  try {
    const response = await fetch(
      `${CLOUDFLARE_CONFIG.baseUrl}/accounts/${CLOUDFLARE_CONFIG.accountId}/images/v1/${imageId}`,
      {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${CLOUDFLARE_CONFIG.apiToken}`,
        },
      }
    )

    const result: UploadResponse = await response.json()
    return result.success
  } catch (error) {
    console.error('Error deleting image from Cloudflare:', error)
    return false
  }
}