import { ReactNode } from 'react'
import { ApolloClient, InMemoryCache, ApolloProvider as BaseApolloProvider, createHttpLink, from } from '@apollo/client'
import { setContext } from '@apollo/client/link/context'
import { onError } from '@apollo/client/link/error'

interface Props {
  children: ReactNode
}

// Error handling link
const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
  if (graphQLErrors) {
    graphQLErrors.forEach(({ message, locations, path }) =>
      console.error(
        `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`,
      ),
    )
  }
  
  if (networkError) {
    console.error(`[Network error]: ${networkError}`)
  }
})

// Auth link to add JWT token to headers
const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem('token')
  return {
    headers: {
      ...headers,
      'Content-Type': 'application/json',
      ...(token && { authorization: `Bearer ${token}` }),
    }
  }
})

// Create Apollo Client
const httpLink = createHttpLink({
  uri: 'http://192.168.1.14:4000/graphql',
  // Enable credentials to match server CORS
  credentials: 'include',
})

const client = new ApolloClient({
  link: from([errorLink, authLink, httpLink]),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all',
      fetchPolicy: 'cache-and-network', // Use cache but fetch fresh data
    },
    query: {
      errorPolicy: 'all',
      fetchPolicy: 'cache-and-network', // Use cache but fetch fresh data
    },
  },
  // Enable dev tools properly
  ...(process.env.NODE_ENV === 'development' && {
    devtools: { enabled: true }
  }),
})

export const ApolloProvider = ({ children }: Props) => {
  return (
    <BaseApolloProvider client={client}>
      {children}
    </BaseApolloProvider>
  )
}

export default ApolloProvider