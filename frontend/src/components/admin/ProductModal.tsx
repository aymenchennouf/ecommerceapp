import React, { useState, useEffect } from 'react'
import { useMutation, useQuery } from '@apollo/client'
import { CREATE_PRODUCT, UPDATE_PRODUCT } from '../../graphql/mutations'
import { GET_PRODUCTS, GET_CATEGORIES } from '../../graphql/queries'
import Modal from './Modal'
import ImageUpload from './ImageUpload'

interface ProductModalProps {
  isOpen: boolean
  onClose: () => void
  product?: any // Product to edit, null for create
  mode: 'create' | 'edit'
}

const ProductModal = ({ isOpen, onClose, product, mode }: ProductModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    discount: '',
    image: '',
    images: [] as string[],
    colors: '',
    storage: '',
    features: '',
    specifications: '',
    inStock: true,
    stockQuantity: '',
    categoryId: ''
  })

  const { data: categoriesData } = useQuery(GET_CATEGORIES)
  const categories = categoriesData?.categories || []

  const [createProduct, { loading: createLoading }] = useMutation(CREATE_PRODUCT, {
    refetchQueries: [{ query: GET_PRODUCTS }],
    onCompleted: () => {
      onClose()
      setFormData({
        name: '',
        description: '',
        price: '',
        originalPrice: '',
        discount: '',
        image: '',
        images: [],
        colors: '',
        storage: '',
        features: '',
        specifications: '',
        inStock: true,
        stockQuantity: '',
        categoryId: ''
      })
    }
  })

  const [updateProduct, { loading: updateLoading }] = useMutation(UPDATE_PRODUCT, {
    refetchQueries: [{ query: GET_PRODUCTS }],
    onCompleted: () => {
      onClose()
    }
  })

  // Populate form when editing
  useEffect(() => {
    if (mode === 'edit' && product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        price: product.price?.toString() || '',
        originalPrice: product.originalPrice?.toString() || '',
        discount: product.discount?.toString() || '',
        image: product.image || '',
        images: Array.isArray(product.images) ? product.images : [],
        colors: Array.isArray(product.colors) ? product.colors.join(', ') : '',
        storage: Array.isArray(product.storage) ? product.storage.join(', ') : '',
        features: Array.isArray(product.features) ? product.features.join(', ') : '',
        specifications: typeof product.specifications === 'object' ? JSON.stringify(product.specifications) : '',
        inStock: product.inStock ?? true,
        stockQuantity: product.stockQuantity?.toString() || '',
        categoryId: product.category?.id || ''
      })
    }
  }, [mode, product])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const handleImagesChange = (images: string[]) => {
    setFormData(prev => ({
      ...prev,
      images,
      image: images[0] || '' // Set the first image as the main image
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const input = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
        discount: formData.discount ? parseInt(formData.discount) : 0,
        image: formData.image,
        images: formData.images,
        colors: formData.colors ? formData.colors.split(',').map(s => s.trim()) : [],
        storage: formData.storage ? formData.storage.split(',').map(s => s.trim()) : [],
        features: formData.features ? formData.features.split(',').map(s => s.trim()) : [],
        specifications: formData.specifications ? JSON.parse(formData.specifications) : {},
        inStock: formData.inStock,
        stockQuantity: parseInt(formData.stockQuantity),
        categoryId: formData.categoryId
      }

      if (mode === 'create') {
        await createProduct({ variables: { input } })
      } else {
        await updateProduct({ 
          variables: { 
            productId: product.id, 
            input 
          } 
        })
      }
    } catch (error) {
      console.error('Error saving product:', error)
    }
  }

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={mode === 'create' ? 'Create New Product' : 'Edit Product'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <select
                name="categoryId"
                value={formData.categoryId}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select a category</option>
                {categories.map((category: any) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price *
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                step="0.01"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Original Price
              </label>
              <input
                type="number"
                name="originalPrice"
                value={formData.originalPrice}
                onChange={handleInputChange}
                step="0.01"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Discount (%)
              </label>
              <input
                type="number"
                name="discount"
                value={formData.discount}
                onChange={handleInputChange}
                min="0"
                max="100"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock Quantity *
              </label>
              <input
                type="number"
                name="stockQuantity"
                value={formData.stockQuantity}
                onChange={handleInputChange}
                min="0"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Additional Information */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Images *
              </label>
              <ImageUpload
                onImagesChange={handleImagesChange}
                initialImages={formData.images}
                maxImages={5}
                multiple={true}
              />
              <p className="text-sm text-gray-500 mt-2">
                Upload up to 5 product images. The first image will be used as the main product image.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Colors (comma-separated)
              </label>
              <input
                type="text"
                name="colors"
                value={formData.colors}
                onChange={handleInputChange}
                placeholder="Red, Blue, Green"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Storage Options (comma-separated)
              </label>
              <input
                type="text"
                name="storage"
                value={formData.storage}
                onChange={handleInputChange}
                placeholder="64GB, 128GB, 256GB"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Features (comma-separated)
              </label>
              <input
                type="text"
                name="features"
                value={formData.features}
                onChange={handleInputChange}
                placeholder="Feature 1, Feature 2"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                name="inStock"
                checked={formData.inStock}
                onChange={handleInputChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm text-gray-700">
                In Stock
              </label>
            </div>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Specifications */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Specifications (JSON format)
          </label>
          <textarea
            name="specifications"
            value={formData.specifications}
            onChange={handleInputChange}
            rows={3}
            placeholder='{"display": "6.1 inch", "processor": "A15 Bionic"}'
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={createLoading || updateLoading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {createLoading || updateLoading ? 'Saving...' : (mode === 'create' ? 'Create Product' : 'Update Product')}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default ProductModal