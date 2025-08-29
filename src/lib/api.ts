// src/lib/api.ts
import axios from 'axios'

const API_BASE_URL = 'http://139.59.165.92:3010/api/userservice/v1'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': 'eNEnlNl9PlKguULXqmPINPdISCYMezBfOpHqmrvecUXbJF8pjTKHpA7GyCdJs5ZXWfKi8IuYlFy2aSzN3VngoQ=='
  }
})

// Add a request interceptor to include the auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth-storage')
    if (token) {
      const parsedToken = JSON.parse(token).state.token
      if (parsedToken) {
        config.headers.Authorization = `Bearer ${parsedToken}`
      }
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Add a response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear auth state if token is invalid
      localStorage.removeItem('auth-storage')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api