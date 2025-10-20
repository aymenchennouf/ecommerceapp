import { gql } from 'graphql-tag'

export const typeDefs = gql`
  scalar DateTime
  scalar JSON

  type User {
    id: ID!
    email: String!
    firstName: String!
    lastName: String!
    phone: String
    address: String
    city: String
    state: String
    zipCode: String
    country: String!
    role: UserRole!
    createdAt: DateTime!
    updatedAt: DateTime!
    orders: [Order!]!
    cartItems: [CartItem!]!
    reviews: [Review!]!
  }

  type Category {
    id: ID!
    name: String!
    description: String
    icon: String
    slug: String!
    createdAt: DateTime!
    updatedAt: DateTime!
    products: [Product!]!
  }

  type Product {
    id: ID!
    name: String!
    description: String!
    price: Float!
    originalPrice: Float
    discount: Int!
    image: String!
    images: [String!]!
    colors: [String!]!
    storage: [String!]!
    features: [String!]!
    specifications: JSON!
    inStock: Boolean!
    stockQuantity: Int!
    rating: Float!
    reviewCount: Int!
    createdAt: DateTime!
    updatedAt: DateTime!
    category: Category!
    reviews: [Review!]!
  }

  type Order {
    id: ID!
    status: OrderStatus!
    total: Float!
    subtotal: Float!
    tax: Float!
    shipping: Float!
    shippingMethod: String!
    paymentMethod: String!
    paymentStatus: PaymentStatus!
    shippingAddress: JSON!
    createdAt: DateTime!
    updatedAt: DateTime!
    user: User!
    orderItems: [OrderItem!]!
  }

  type OrderItem {
    id: ID!
    quantity: Int!
    price: Float!
    selectedColor: String
    selectedStorage: String
    product: Product!
  }

  type CartItem {
    id: ID!
    quantity: Int!
    selectedColor: String
    selectedStorage: String
    createdAt: DateTime!
    updatedAt: DateTime!
    user: User!
    product: Product!
  }

  type Review {
    id: ID!
    rating: Int!
    title: String
    comment: String
    createdAt: DateTime!
    updatedAt: DateTime!
    user: User!
    product: Product!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type AdminStats {
    totalProducts: Int!
    totalOrders: Int!
    totalUsers: Int!
    totalRevenue: Float!
    recentOrders: [Order!]!
  }

  enum OrderStatus {
    PENDING
    CONFIRMED
    PROCESSING
    SHIPPED
    DELIVERED
    CANCELLED
  }

  enum PaymentStatus {
    PENDING
    COMPLETED
    FAILED
    REFUNDED
  }

  enum UserRole {
    USER
    ADMIN
    SUPER_ADMIN
  }

  input RegisterInput {
    email: String!
    firstName: String!
    lastName: String!
    password: String!
    phone: String
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input AddToCartInput {
    productId: ID!
    quantity: Int!
    selectedColor: String
    selectedStorage: String
  }

  input UpdateCartItemInput {
    cartItemId: ID!
    quantity: Int!
    selectedColor: String
    selectedStorage: String
  }

  input ShippingAddressInput {
    firstName: String!
    lastName: String!
    email: String!
    phone: String!
    address: String!
    city: String!
    state: String!
    zipCode: String!
    country: String!
  }

  input CreateOrderInput {
    shippingAddress: ShippingAddressInput!
    shippingMethod: String!
    paymentMethod: String!
  }

  input AddReviewInput {
    productId: ID!
    rating: Int!
    title: String
    comment: String
  }

  input CreateProductInput {
    name: String!
    description: String!
    price: Float!
    originalPrice: Float
    discount: Int
    image: String!
    images: [String!]
    colors: [String!]
    storage: [String!]
    features: [String!]
    specifications: JSON
    inStock: Boolean
    stockQuantity: Int!
    categoryId: ID!
  }

  input UpdateProductInput {
    name: String
    description: String
    price: Float
    originalPrice: Float
    discount: Int
    image: String
    images: [String!]
    colors: [String!]
    storage: [String!]
    features: [String!]
    specifications: JSON
    inStock: Boolean
    stockQuantity: Int
    categoryId: ID
  }

  input CreateUserInput {
    email: String!
    password: String!
    firstName: String!
    lastName: String!
    phone: String
    address: String
    city: String
    state: String
    zipCode: String
    country: String
    role: UserRole
  }

  input UpdateUserInput {
    email: String
    password: String
    firstName: String
    lastName: String
    phone: String
    address: String
    city: String
    state: String
    zipCode: String
    country: String
    role: UserRole
  }

  input CreateCategoryInput {
    name: String!
    description: String
    icon: String
    slug: String!
  }

  type Query {
    # Product queries
    products(categoryId: ID, search: String, limit: Int, offset: Int): [Product!]!
    product(id: ID!): Product
    categories: [Category!]!
    category(id: ID!): Category

    # User queries
    me: User
    myOrders: [Order!]!
    myCart: [CartItem!]!

    # Order queries
    order(id: ID!): Order

    # Admin queries
    adminStats: AdminStats!
    orders: [Order!]!
    users: [User!]!
  }

  type Mutation {
    # Authentication
    register(input: RegisterInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!

    # Cart management
    addToCart(input: AddToCartInput!): CartItem!
    updateCartItem(input: UpdateCartItemInput!): CartItem!
    removeFromCart(cartItemId: ID!): Boolean!
    clearCart: Boolean!

    # Order management
    createOrder(input: CreateOrderInput!): Order!
    updateOrderStatus(orderId: ID!, status: OrderStatus!): Order!

    # Reviews
    addReview(input: AddReviewInput!): Review!
    updateReview(reviewId: ID!, input: AddReviewInput!): Review!
    deleteReview(reviewId: ID!): Boolean!

    # Admin mutations
    createProduct(input: CreateProductInput!): Product!
    updateProduct(productId: ID!, input: UpdateProductInput!): Product!
    deleteProduct(productId: ID!): Product!
    createUser(input: CreateUserInput!): User!
    updateUser(userId: ID!, input: UpdateUserInput!): User!
    deleteUser(userId: ID!): User!
    createCategory(input: CreateCategoryInput!): Category!
  }
`