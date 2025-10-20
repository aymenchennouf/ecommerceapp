import { gql } from '@apollo/client'

export const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        email
        firstName
        lastName
        phone
        address
        city
        state
        zipCode
        country
        role
      }
    }
  }
`

export const REGISTER = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token
      user {
        id
        email
        firstName
        lastName
        phone
        role
      }
    }
  }
`

export const ADD_TO_CART = gql`
  mutation AddToCart($input: AddToCartInput!) {
    addToCart(input: $input) {
      id
      quantity
      selectedColor
      selectedStorage
      product {
        id
        name
        price
        image
        inStock
        stockQuantity
      }
    }
  }
`

export const UPDATE_CART_ITEM = gql`
  mutation UpdateCartItem($input: UpdateCartItemInput!) {
    updateCartItem(input: $input) {
      id
      quantity
      selectedColor
      selectedStorage
      product {
        id
        name
        price
        image
      }
    }
  }
`

export const REMOVE_FROM_CART = gql`
  mutation RemoveFromCart($cartItemId: ID!) {
    removeFromCart(cartItemId: $cartItemId)
  }
`

export const CLEAR_CART = gql`
  mutation ClearCart {
    clearCart
  }
`

export const CREATE_ORDER = gql`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      id
      status
      total
      subtotal
      tax
      shipping
      shippingMethod
      paymentMethod
      paymentStatus
      createdAt
      orderItems {
        id
        quantity
        price
        selectedColor
        selectedStorage
        product {
          id
          name
          image
        }
      }
    }
  }
`

export const ADD_REVIEW = gql`
  mutation AddReview($input: AddReviewInput!) {
    addReview(input: $input) {
      id
      rating
      title
      comment
      createdAt
      user {
        id
        firstName
        lastName
      }
      product {
        id
        rating
        reviewCount
      }
    }
  }
`

export const UPDATE_REVIEW = gql`
  mutation UpdateReview($reviewId: ID!, $input: AddReviewInput!) {
    updateReview(reviewId: $reviewId, input: $input) {
      id
      rating
      title
      comment
      updatedAt
    }
  }
`

export const DELETE_REVIEW = gql`
  mutation DeleteReview($reviewId: ID!) {
    deleteReview(reviewId: $reviewId)
  }
`

// Admin Mutations
export const CREATE_PRODUCT = gql`
  mutation CreateProduct($input: CreateProductInput!) {
    createProduct(input: $input) {
      id
      name
      description
      price
      originalPrice
      discount
      image
      images
      colors
      storage
      features
      specifications
      inStock
      stockQuantity
      rating
      reviewCount
      category {
        id
        name
      }
    }
  }
`

export const UPDATE_PRODUCT = gql`
  mutation UpdateProduct($productId: ID!, $input: UpdateProductInput!) {
    updateProduct(productId: $productId, input: $input) {
      id
      name
      description
      price
      originalPrice
      discount
      image
      images
      colors
      storage
      features
      specifications
      inStock
      stockQuantity
      rating
      reviewCount
      category {
        id
        name
      }
    }
  }
`

export const DELETE_PRODUCT = gql`
  mutation DeleteProduct($productId: ID!) {
    deleteProduct(productId: $productId) {
      id
      name
    }
  }
`

export const CREATE_USER = gql`
  mutation CreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      id
      email
      firstName
      lastName
      phone
      address
      city
      state
      zipCode
      country
      createdAt
    }
  }
`

export const UPDATE_USER = gql`
  mutation UpdateUser($userId: ID!, $input: UpdateUserInput!) {
    updateUser(userId: $userId, input: $input) {
      id
      email
      firstName
      lastName
      phone
      address
      city
      state
      zipCode
      country
      updatedAt
    }
  }
`

export const DELETE_USER = gql`
  mutation DeleteUser($userId: ID!) {
    deleteUser(userId: $userId) {
      id
      email
    }
  }
`

export const CREATE_CATEGORY = gql`
  mutation CreateCategory($input: CreateCategoryInput!) {
    createCategory(input: $input) {
      id
      name
      description
      icon
      slug
    }
  }
`

export const UPDATE_ORDER_STATUS = gql`
  mutation UpdateOrderStatus($orderId: ID!, $status: OrderStatus!) {
    updateOrderStatus(orderId: $orderId, status: $status) {
      id
      status
      updatedAt
      user {
        firstName
        lastName
        email
      }
    }
  }
`