import React, { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, X, Image as ImageIcon, Loader } from 'lucide-react'
import { uploadImageToCloudflare, validateImageFile } from '../../utils/cloudflare'

interface ImageUploadProps {
  onImagesChange: (images: string[]) => void
  initialImages?: string[]
  maxImages?: number
  multiple?: boolean
}

interface UploadedImage {
  url: string
  file?: File
  uploading?: boolean
  error?: string
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  onImagesChange,
  initialImages = [],
  maxImages = 5,
  multiple = true
}) => {
  const [images, setImages] = useState<UploadedImage[]>(
    initialImages.map(url => ({ url }))
  )
  const [uploading, setUploading] = useState(false)

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    // Limit number of files
    const remainingSlots = maxImages - images.length
    const filesToUpload = acceptedFiles.slice(0, remainingSlots)

    if (filesToUpload.length === 0) {
      alert(`Maximum ${maxImages} images allowed`)
      return
    }

    // Add files to state immediately with uploading status
    const newImages: UploadedImage[] = filesToUpload.map(file => ({
      url: URL.createObjectURL(file),
      file,
      uploading: true
    }))

    setImages(prev => [...prev, ...newImages])
    setUploading(true)

    // Upload files to Cloudflare
    const uploadPromises = filesToUpload.map(async (file, index) => {
      try {
        validateImageFile(file)
        const cloudflareUrl = await uploadImageToCloudflare(file)
        
        // Update the specific image in state
        setImages(prev => prev.map((img, imgIndex) => {
          if (img.file === file) {
            // Revoke the object URL to free memory
            URL.revokeObjectURL(img.url)
            return { url: cloudflareUrl, uploading: false }
          }
          return img
        }))

        return cloudflareUrl
      } catch (error) {
        console.error('Upload error:', error)
        
        // Update with error state
        setImages(prev => prev.map(img => {
          if (img.file === file) {
            return { 
              ...img, 
              uploading: false, 
              error: error instanceof Error ? error.message : 'Upload failed' 
            }
          }
          return img
        }))

        return null
      }
    })

    try {
      const results = await Promise.all(uploadPromises)
      const successfulUploads = results.filter(Boolean) as string[]
      
      // Update parent component with all successful image URLs
      const allSuccessfulImages = images
        .filter(img => !img.uploading && !img.error)
        .map(img => img.url)
        .concat(successfulUploads)
      
      onImagesChange(allSuccessfulImages)
    } catch (error) {
      console.error('Error uploading images:', error)
    } finally {
      setUploading(false)
    }
  }, [images, maxImages, onImagesChange])

  const removeImage = (indexToRemove: number) => {
    const imageToRemove = images[indexToRemove]
    
    // Revoke object URL if it's a local preview
    if (imageToRemove.file) {
      URL.revokeObjectURL(imageToRemove.url)
    }

    const newImages = images.filter((_, index) => index !== indexToRemove)
    setImages(newImages)
    
    // Update parent component
    const imageUrls = newImages
      .filter(img => !img.uploading && !img.error)
      .map(img => img.url)
    onImagesChange(imageUrls)
  }

  const retryUpload = async (index: number) => {
    const image = images[index]
    if (!image.file) return

    setImages(prev => prev.map((img, i) => 
      i === index ? { ...img, uploading: true, error: undefined } : img
    ))

    try {
      validateImageFile(image.file)
      const cloudflareUrl = await uploadImageToCloudflare(image.file)
      
      setImages(prev => prev.map((img, i) => {
        if (i === index) {
          URL.revokeObjectURL(img.url)
          return { url: cloudflareUrl, uploading: false }
        }
        return img
      }))

      // Update parent component
      const allImages = images.map((img, i) => 
        i === index ? cloudflareUrl : img.url
      ).filter(url => typeof url === 'string')
      
      onImagesChange(allImages)
    } catch (error) {
      setImages(prev => prev.map((img, i) => 
        i === index ? { 
          ...img, 
          uploading: false, 
          error: error instanceof Error ? error.message : 'Upload failed' 
        } : img
      ))
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp', '.gif']
    },
    multiple,
    disabled: uploading || images.length >= maxImages
  })

  return (
    <div className="space-y-4">
      {/* Upload Area */}
      {images.length < maxImages && (
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors
            ${isDragActive 
              ? 'border-blue-500 bg-blue-50' 
              : 'border-gray-300 hover:border-gray-400'
            }
            ${uploading ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center space-y-2">
            <Upload className="w-8 h-8 text-gray-400" />
            <div>
              {isDragActive ? (
                <p className="text-blue-600">Drop the images here...</p>
              ) : (
                <div>
                  <p className="text-gray-600">
                    Drag & drop images here, or{' '}
                    <span className="text-blue-600 underline">browse</span>
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    JPEG, PNG, WebP, GIF up to 10MB each
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Image Previews */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div key={index} className="relative group">
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden border">
                {image.uploading ? (
                  <div className="w-full h-full flex items-center justify-center">
                    <Loader className="w-6 h-6 animate-spin text-blue-600" />
                  </div>
                ) : image.error ? (
                  <div className="w-full h-full flex flex-col items-center justify-center text-red-500 p-2">
                    <ImageIcon className="w-6 h-6 mb-1" />
                    <p className="text-xs text-center">{image.error}</p>
                    <button
                      onClick={() => retryUpload(index)}
                      className="text-xs text-blue-600 underline mt-1"
                    >
                      Retry
                    </button>
                  </div>
                ) : (
                  <img
                    src={image.url}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              
              {/* Remove Button */}
              {!image.uploading && (
                <button
                  onClick={() => removeImage(index)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Image Count */}
      <div className="text-sm text-gray-500">
        {images.length} / {maxImages} images
        {uploading && ' (uploading...)'}
      </div>
    </div>
  )
}

export default ImageUpload