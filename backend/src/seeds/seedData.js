import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const categories = [
  {
    name: 'Smartphones',
    description: 'Latest flagship phones and mobile devices',
    icon: '📱',
    slug: 'smartphones'
  },
  {
    name: 'Laptops',
    description: 'High-performance laptops for work and gaming',
    icon: '💻',
    slug: 'laptops'
  },
  {
    name: 'Tablets',
    description: 'iPads and Android tablets for productivity',
    icon: '📱',
    slug: 'tablets'
  },
  {
    name: 'Audio',
    description: 'Headphones, earbuds, and speakers',
    icon: '🎧',
    slug: 'audio'
  },
  {
    name: 'Accessories',
    description: 'Cases, chargers, and tech accessories',
    icon: '⌚',
    slug: 'accessories'
  }
]

const products = [
  {
    name: 'iPhone 15 Pro Max',
    description: 'The iPhone 15 Pro Max features a stunning titanium design with the powerful A17 Pro chip, advanced camera system, and Action Button for quick access to your favorite features.',
    price: 1199,
    originalPrice: 1299,
    discount: 8,
    image: '📱',
    images: ['📱', '📱', '📱', '📱'],
    colors: ['Space Black', 'Natural Titanium', 'White Titanium', 'Blue Titanium'],
    storage: ['128GB', '256GB', '512GB', '1TB'],
    features: [
      'A17 Pro chip with 6-core GPU',
      'Pro camera system with 48MP main camera',
      'Action Button for customizable controls',
      'Titanium design with textured matte glass back',
      'USB-C connector for universal connectivity',
      'Up to 29 hours video playback'
    ],
    specifications: {
      display: '6.7-inch Super Retina XDR display',
      chip: 'A17 Pro chip',
      camera: '48MP Main, 12MP Ultra Wide, 12MP Telephoto',
      battery: 'Up to 29 hours video playback',
      storage: '128GB, 256GB, 512GB, 1TB',
      os: 'iOS 17'
    },
    inStock: true,
    stockQuantity: 50,
    rating: 4.9,
    reviewCount: 1234,
    categorySlug: 'smartphones'
  },
  {
    name: 'MacBook Pro 16"',
    description: 'The MacBook Pro 16-inch with M3 Pro chip delivers exceptional performance for professionals and creatives with stunning Liquid Retina XDR display.',
    price: 2499,
    originalPrice: 2699,
    discount: 7,
    image: '💻',
    images: ['💻', '💻', '💻', '💻'],
    colors: ['Space Gray', 'Silver'],
    storage: ['512GB', '1TB', '2TB', '4TB'],
    features: [
      'M3 Pro chip with 12-core CPU',
      '16-inch Liquid Retina XDR display',
      'Up to 22 hours battery life',
      'Advanced thermal design',
      'Six-speaker sound system',
      'Studio-quality three-mic array'
    ],
    specifications: {
      display: '16.2-inch Liquid Retina XDR display',
      chip: 'Apple M3 Pro chip',
      memory: 'Up to 128GB unified memory',
      storage: 'Up to 8TB SSD storage',
      battery: 'Up to 22 hours',
      ports: 'Three Thunderbolt 4 ports, HDMI, SDXC, MagSafe 3'
    },
    inStock: true,
    stockQuantity: 25,
    rating: 4.8,
    reviewCount: 856,
    categorySlug: 'laptops'
  },
  {
    name: 'Samsung Galaxy S24 Ultra',
    description: 'The Samsung Galaxy S24 Ultra features a built-in S Pen, AI-powered camera, and the most powerful Galaxy performance yet.',
    price: 1099,
    originalPrice: 1199,
    discount: 8,
    image: '📱',
    images: ['📱', '📱', '📱', '📱'],
    colors: ['Titanium Gray', 'Titanium Black', 'Titanium Violet', 'Titanium Yellow'],
    storage: ['256GB', '512GB', '1TB'],
    features: [
      'Built-in S Pen for precision',
      '200MP main camera with AI zoom',
      'Snapdragon 8 Gen 3 processor',
      'Titanium frame construction',
      '6.8-inch Dynamic AMOLED 2X display',
      'All-day battery with fast charging'
    ],
    specifications: {
      display: '6.8-inch Dynamic AMOLED 2X',
      processor: 'Snapdragon 8 Gen 3',
      camera: '200MP main, 50MP periscope telephoto',
      battery: '5000mAh with 45W fast charging',
      storage: '256GB, 512GB, 1TB',
      os: 'Android 14 with One UI 6.1'
    },
    inStock: true,
    stockQuantity: 40,
    rating: 4.7,
    reviewCount: 967,
    categorySlug: 'smartphones'
  },
  {
    name: 'Dell XPS 13',
    description: 'The Dell XPS 13 combines premium design with powerful performance in an ultra-portable package perfect for professionals.',
    price: 999,
    originalPrice: 1149,
    discount: 13,
    image: '💻',
    images: ['💻', '💻', '💻', '💻'],
    colors: ['Platinum Silver', 'Graphite'],
    storage: ['256GB', '512GB', '1TB'],
    features: [
      'Intel Core i7 processor',
      '13.4-inch InfinityEdge display',
      'Premium machined aluminum',
      'All-day battery life',
      'Thunderbolt 4 ports',
      'Windows 11 Pro'
    ],
    specifications: {
      display: '13.4-inch FHD+ InfinityEdge',
      processor: 'Intel Core i7-1355U',
      memory: '16GB LPDDR5',
      storage: 'Up to 1TB SSD',
      battery: 'Up to 12 hours',
      weight: '2.59 lbs'
    },
    inStock: true,
    stockQuantity: 30,
    rating: 4.6,
    reviewCount: 542,
    categorySlug: 'laptops'
  },
  {
    name: 'iPad Pro 12.9"',
    description: 'The iPad Pro 12.9-inch with M2 chip delivers next-level performance for creative professionals and power users.',
    price: 1099,
    originalPrice: 1199,
    discount: 8,
    image: '📱',
    images: ['📱', '📱', '📱', '📱'],
    colors: ['Space Gray', 'Silver'],
    storage: ['128GB', '256GB', '512GB', '1TB', '2TB'],
    features: [
      'M2 chip with 8-core CPU',
      '12.9-inch Liquid Retina XDR display',
      'Apple Pencil (2nd generation) support',
      'Face ID for secure authentication',
      'Pro camera system with LiDAR',
      'All-day battery life'
    ],
    specifications: {
      display: '12.9-inch Liquid Retina XDR',
      chip: 'Apple M2 chip',
      camera: '12MP Wide, 10MP Ultra Wide',
      connectivity: 'Wi-Fi 6E, 5G cellular option',
      storage: 'Up to 2TB',
      battery: 'Up to 10 hours'
    },
    inStock: true,
    stockQuantity: 35,
    rating: 4.8,
    reviewCount: 743,
    categorySlug: 'tablets'
  },
  {
    name: 'AirPods Pro 2',
    description: 'AirPods Pro (2nd generation) feature Active Noise Cancellation, Adaptive Transparency, and Personalized Spatial Audio.',
    price: 249,
    originalPrice: 279,
    discount: 11,
    image: '🎧',
    images: ['🎧', '🎧', '🎧', '🎧'],
    colors: ['White'],
    storage: [],
    features: [
      'Active Noise Cancellation',
      'Adaptive Transparency',
      'Personalized Spatial Audio',
      'Touch control',
      'MagSafe charging case',
      'Up to 6 hours listening time'
    ],
    specifications: {
      chip: 'Apple H2 chip',
      battery: 'Up to 6 hours with ANC on',
      case: 'MagSafe charging case',
      resistance: 'IPX4 sweat and water resistant',
      audio: 'Adaptive EQ, Spatial Audio',
      controls: 'Touch control, Hey Siri'
    },
    inStock: true,
    stockQuantity: 100,
    rating: 4.9,
    reviewCount: 2156,
    categorySlug: 'audio'
  }
]

async function main() {
  console.log('🌱 Starting database seed...')
  
  // Create categories
  console.log('Creating categories...')
  const createdCategories = {}
  
  for (const categoryData of categories) {
    const category = await prisma.category.upsert({
      where: { slug: categoryData.slug },
      update: categoryData,
      create: categoryData
    })
    createdCategories[categoryData.slug] = category
    console.log(`✅ Created category: ${category.name}`)
  }
  
  // Create products
  console.log('Creating products...')
  
  for (const productData of products) {
    const { categorySlug, ...productInfo } = productData
    const category = createdCategories[categorySlug]
    
    if (!category) {
      console.log(`❌ Category not found for slug: ${categorySlug}`)
      continue
    }
    
    const existingProduct = await prisma.product.findFirst({
      where: { name: productInfo.name }
    })
    
    const product = existingProduct 
      ? await prisma.product.update({
          where: { id: existingProduct.id },
          data: {
            ...productInfo,
            categoryId: category.id
          }
        })
      : await prisma.product.create({
          data: {
            ...productInfo,
            categoryId: category.id
          }
        })
    
    console.log(`✅ Created product: ${product.name}`)
  }
  
  // Create test users
  console.log('Creating test users...')
  const hashedPassword = await bcrypt.hash('password123', 12)
  
  const testUsers = [
    {
      email: 'admin@techstore.com',
      firstName: 'Admin',
      lastName: 'User',
      phone: '+1 (555) 123-4567',
      address: '123 Tech Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94105',
      role: 'ADMIN'
    },
    {
      email: 'test@techstore.com',
      firstName: 'Test',
      lastName: 'User',
      phone: '+1 (555) 123-4567',
      address: '123 Tech Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94105'
    },
    {
      email: 'john.doe@example.com',
      firstName: 'John',
      lastName: 'Doe',
      phone: '+1 (555) 234-5678',
      address: '456 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    },
    {
      email: 'jane.smith@example.com',
      firstName: 'Jane',
      lastName: 'Smith',
      phone: '+1 (555) 345-6789',
      address: '789 Oak Avenue',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210'
    },
    {
      email: 'mike.johnson@example.com',
      firstName: 'Mike',
      lastName: 'Johnson',
      phone: '+1 (555) 456-7890',
      address: '321 Pine Road',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601'
    }
  ]
  
  const createdUsers = []
  for (const userData of testUsers) {
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        ...userData,
        password: hashedPassword,
        country: 'United States',
        role: userData.role || 'USER'
      }
    })
    createdUsers.push(user)
    console.log(`✅ Created test user: ${user.email} (${user.role})`)
  }
  
  // Create sample orders
  console.log('Creating sample orders...')
  const allProducts = await prisma.product.findMany()
  
  const sampleOrders = [
    {
      userId: createdUsers[1].id,
      status: 'DELIVERED',
      subtotal: 1199.00,
      tax: 95.92,
      shipping: 9.99,
      total: 1304.91,
      shippingMethod: 'Standard Shipping',
      paymentMethod: 'Credit Card',
      paymentStatus: 'COMPLETED',
      productIds: [allProducts[0].id], // iPhone 15 Pro Max
      quantities: [1]
    },
    {
      userId: createdUsers[2].id,
      status: 'SHIPPED',
      subtotal: 2499.00,
      tax: 199.92,
      shipping: 0.00,
      total: 2698.92,
      shippingMethod: 'Express Shipping',
      paymentMethod: 'PayPal',
      paymentStatus: 'COMPLETED',
      productIds: [allProducts[1].id], // MacBook Pro 16"
      quantities: [1]
    },
    {
      userId: createdUsers[3].id,
      status: 'PROCESSING',
      subtotal: 1348.00,
      tax: 107.84,
      shipping: 9.99,
      total: 1465.83,
      shippingMethod: 'Standard Shipping',
      paymentMethod: 'Credit Card',
      paymentStatus: 'COMPLETED',
      productIds: [allProducts[2].id, allProducts[5].id], // Galaxy S24 Ultra + AirPods Pro 2
      quantities: [1, 1]
    },
    {
      userId: createdUsers[0].id,
      status: 'DELIVERED',
      subtotal: 999.00,
      tax: 79.92,
      shipping: 9.99,
      total: 1088.91,
      shippingMethod: 'Standard Shipping',
      paymentMethod: 'Credit Card',
      paymentStatus: 'COMPLETED',
      productIds: [allProducts[3].id], // Dell XPS 13
      quantities: [1]
    },
    {
      userId: createdUsers[1].id,
      status: 'DELIVERED',
      subtotal: 1348.00,
      tax: 107.84,
      shipping: 0.00,
      total: 1455.84,
      shippingMethod: 'Express Shipping',
      paymentMethod: 'Apple Pay',
      paymentStatus: 'COMPLETED',
      productIds: [allProducts[4].id, allProducts[5].id], // iPad Pro + AirPods Pro 2
      quantities: [1, 1]
    }
  ]
  
  for (const orderData of sampleOrders) {
    const { productIds, quantities, ...orderInfo } = orderData
    
    const order = await prisma.order.create({
      data: {
        ...orderInfo,
        shippingAddress: {
          firstName: createdUsers.find(u => u.id === orderData.userId).firstName,
          lastName: createdUsers.find(u => u.id === orderData.userId).lastName,
          email: createdUsers.find(u => u.id === orderData.userId).email,
          phone: createdUsers.find(u => u.id === orderData.userId).phone || '+1 (555) 000-0000',
          address: createdUsers.find(u => u.id === orderData.userId).address || '123 Default Street',
          city: createdUsers.find(u => u.id === orderData.userId).city || 'Default City',
          state: createdUsers.find(u => u.id === orderData.userId).state || 'CA',
          zipCode: createdUsers.find(u => u.id === orderData.userId).zipCode || '00000',
          country: 'United States'
        }
      }
    })
    
    // Create order items
    for (let i = 0; i < productIds.length; i++) {
      const product = allProducts.find(p => p.id === productIds[i])
      await prisma.orderItem.create({
        data: {
          orderId: order.id,
          productId: productIds[i],
          quantity: quantities[i],
          price: product.price
        }
      })
    }
    
    console.log(`✅ Created order: ${order.id} for ${createdUsers.find(u => u.id === orderData.userId).email}`)
  }
  
  console.log(`✅ Created ${testUsers.length} test users and ${sampleOrders.length} sample orders`)
  console.log(`   Test user password: password123`)
  
  console.log('🎉 Database seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })