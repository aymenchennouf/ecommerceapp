import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useQuery, useMutation } from '@apollo/client'
import { GET_ME } from '../graphql/queries'
import { LOGIN, REGISTER } from '../graphql/mutations'

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'USER' | 'ADMIN' | 'SUPER_ADMIN'
  phone?: string
}

interface AuthContextType {
  user: User | null
  token: string | null
  isLoading: boolean
  isAuthenticated: boolean
  isAdmin: boolean
  login: (email: string, password: string) => Promise<void>
  register: (input: RegisterInput) => Promise<void>
  logout: () => void
}

interface RegisterInput {
  email: string
  password: string
  firstName: string
  lastName: string
  phone?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))
  const [user, setUser] = useState<User | null>(null)

  const { data: userData, loading: userLoading, error: userError } = useQuery(GET_ME, {
    skip: !token,
    errorPolicy: 'ignore'
  })

  const [loginMutation, { loading: loginLoading }] = useMutation(LOGIN)
  const [registerMutation, { loading: registerLoading }] = useMutation(REGISTER)

  const isLoading = userLoading || loginLoading || registerLoading
  const isAuthenticated = !!user && !!token
  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN'

  useEffect(() => {
    if (userData?.me) {
      setUser(userData.me)
    } else if (userError && token) {
      // Token is invalid, clear it
      localStorage.removeItem('token')
      setToken(null)
      setUser(null)
    }
  }, [userData, userError, token])

  const login = async (email: string, password: string) => {
    try {
      const { data } = await loginMutation({
        variables: {
          input: { email, password }
        }
      })

      if (data?.login) {
        const { token, user } = data.login
        localStorage.setItem('token', token)
        setToken(token)
        setUser(user)
      }
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  }

  const register = async (input: RegisterInput) => {
    try {
      const { data } = await registerMutation({
        variables: { input }
      })

      if (data?.register) {
        const { token, user } = data.register
        localStorage.setItem('token', token)
        setToken(token)
        setUser(user)
      }
    } catch (error) {
      console.error('Register error:', error)
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setUser(null)
  }

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    isAuthenticated,
    isAdmin,
    login,
    register,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}