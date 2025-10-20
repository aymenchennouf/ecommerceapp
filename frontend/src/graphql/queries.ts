import { gql } from '@apollo/client'

export const GET_PRODUCTS = gql`
  query GetProducts($categoryId: ID, $search: String, $limit: Int, $offset: Int) {
    products(categoryId: $categoryId, search: $search, limit: $limit, offset: $offset) {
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
      inStock
      stockQuantity
      rating
      reviewCount
      category {
        id
        name
        slug
      }
    }
  }
`

export const GET_PRODUCT = gql`
  query GetProduct($id: ID!) {
    product(id: $id) {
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
      createdAt
      category {
        id
        name
        slug
      }
      reviews {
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
      }
    }
  }
`

export const GET_CATEGORIES = gql`
  query GetCategories {
    categories {
      id
      name
      description
      icon
      slug
      products {
        id
        name
        price
        image
      }
    }
  }
`

export const GET_MY_CART = gql`
  query GetMyCart {
    myCart {
      id
      quantity
      selectedColor
      selectedStorage
      createdAt
      product {
        id
        name
        price
        originalPrice
        image
        inStock
        stockQuantity
      }
    }
  }
`

export const GET_MY_ORDERS = gql`
  query GetMyOrders {
    myOrders {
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

export const GET_ORDER = gql`
  query GetOrder($id: ID!) {
    order(id: $id) {
      id
      status
      total
      subtotal
      tax
      shipping
      shippingMethod
      paymentMethod
      paymentStatus
      shippingAddress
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
          description
        }
      }
    }
  }
`

export const GET_ME = gql`
  query GetMe {
    me {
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
      createdAt
    }
  }
`

// Admin Queries
export const GET_ADMIN_STATS = gql`
  query GetAdminStats {
    adminStats {
      totalProducts
      totalOrders
      totalUsers
      totalRevenue
      recentOrders {
        id
        total
        status
        createdAt
        user {
          firstName
          lastName
        }
      }
    }
  }
`

export const GET_ALL_ORDERS = gql`
  query GetAllOrders {
    orders {
      id
      status
      total
      subtotal
      tax
      shipping
      paymentStatus
      paymentMethod
      createdAt
      user {
        id
        firstName
        lastName
        email
      }
      orderItems {
        id
        quantity
        price
        product {
          id
          name
          image
        }
      }
    }
  }
`

export const GET_ALL_USERS = gql`
  query GetAllUsers {
    users {
      id
      firstName
      lastName
      email
      phone
      createdAt
      orders {
        id
        total
      }
    }
  }
`