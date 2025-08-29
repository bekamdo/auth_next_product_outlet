// src/lib/store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  first_name: string
  last_name: string
  email: string
  role_id: string
  phone_number: string
  country_code: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (userData: {
    first_name: string
    last_name: string
    email: string
    role_id: string
    phone_number: string
    country_code: string
    password: string
  }) => Promise<void>
  logout: () => Promise<void>
  clearError: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      
      login: async (email: string, password: string) => {
        set({ isLoading: true, error: null })
        try {
          const response = await fetch('http://139.59.165.92:3010/api/userservice/v1/auth/signin', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-api-key': 'eNEnlNl9PlKguULXqmPINPdISCYMezBfOpHqmrvecUXbJF8pjTKHpA7GyCdJs5ZXWfKi8IuYlFy2aSzN3VngoQ=='
            },
            body: JSON.stringify({
              login_type: 'email',
              email,
              password
            })
          })
          
          const data = await response.json()
          console.log('Login API response:', data)
          console.log('Response headers:', Object.fromEntries(response.headers.entries()))
          
          if (!response.ok) {
            throw new Error(data.message || 'Login failed')
          }
          
          // Try to get token from headers first, then from body
          const token = response.headers.get('authorization') || 
                       response.headers.get('Authorization') ||
                       data.token || 
                       data.access_token || 
                       data.accessToken || 
                       'authenticated'
          
          set({ 
            user: data.user, 
            token: token.replace('Bearer ', ''), // Remove 'Bearer ' prefix if present
            isAuthenticated: true, 
            isLoading: false 
          })
        } catch (error: any) {
          set({ 
            error: error.message, 
            isLoading: false 
          })
          throw error
        }
      },
      
      register: async (userData) => {
        set({ isLoading: true, error: null })
        try {
          const response = await fetch('http://139.59.165.92:3010/api/userservice/v1/auth/signup', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-api-key': 'eNEnlNl9PlKguULXqmPINPdISCYMezBfOpHqmrvecUXbJF8pjTKHpA7GyCdJs5ZXWfKi8IuYlFy2aSzN3VngoQ=='
            },
            body: JSON.stringify(userData)
          })
          
          const data = await response.json()
          
          if (!response.ok) {
            throw new Error(data.message || 'Registration failed')
          }
          
          set({ 
            user: data.user, 
            token: data.token, 
            isAuthenticated: true, 
            isLoading: false 
          })
        } catch (error: any) {
          set({ 
            error: error.message, 
            isLoading: false 
          })
          throw error
        }
      },
      
      logout: async () => {
        set({ isLoading: true, error: null })
        // Just clear local state for now since we don't have proper token
        set({ 
          user: null, 
          token: null, 
          isAuthenticated: false, 
          isLoading: false 
        })
      },
      
      clearError: () => set({ error: null })
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token, 
        isAuthenticated: state.isAuthenticated 
      })
    }
  )
)