// Using built-in fetch available in Node.js 18+

async function testGraphQL() {
  try {
    console.log('Testing GraphQL connection...')
    
    const response = await fetch('http://localhost:4000/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Origin': 'http://localhost:5174'
      },
      body: JSON.stringify({
        query: `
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
        `,
        variables: {
          limit: 6
        }
      })
    })
    
    const result = await response.json()
    console.log('GraphQL Response:', JSON.stringify(result, null, 2))
    
    if (result.errors) {
      console.error('GraphQL Errors:', result.errors)
    } else {
      console.log('✅ GraphQL admin stats query successful!')
    }
    
  } catch (error) {
    console.error('❌ Connection error:', error.message)
  }
}

testGraphQL()