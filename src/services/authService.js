import { config } from '../config/config'

// Base API URL from environment variables
const API_BASE_URL = config.API_BASE_URL

class AuthService {
  // Login user
  async login(credentials) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Login failed')
      }

      return data
    } catch (error) {
      // For development - simulate login
      if (config.isDevelopment()) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock successful login with env credentials
        if (credentials.email === config.MOCK_EMAIL && credentials.password === config.MOCK_PASSWORD) {
          return {
            token: 'mock-jwt-token-' + Date.now(),
            user: {
              id: 1,
              name: 'Admin User',
              email: config.MOCK_EMAIL,
              role: 'admin'
            }
          }
        } else {
          throw new Error('Invalid credentials')
        }
      }
      
      throw error
    }
  }

  // Register user
  async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      return data
    } catch (error) {
      // For development - simulate registration
      if (config.isDevelopment()) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock successful registration
        return {
          message: 'Registration successful',
          user: {
            id: Date.now(),
            name: userData.name,
            email: userData.email,
            role: 'user'
          }
        }
      }
      
      throw error
    }
  }

  // Logout user
  async logout() {
    try {
      const token = localStorage.getItem('authToken')
      
      const response = await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      })

      // Always clear local storage, even if API call fails
      localStorage.removeItem('authToken')
      localStorage.removeItem('userData')
      
      return true
    } catch (error) {
      // Always clear local storage on logout
      localStorage.removeItem('authToken')
      localStorage.removeItem('userData')
      return true
    }
  }

  // Get current user
  async getCurrentUser() {
    try {
      const token = localStorage.getItem('authToken')
      
      if (!token) {
        throw new Error('No token found')
      }

      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to get user data')
      }

      return data
    } catch (error) {
      // For development - return mock user if token exists
      if (config.isDevelopment()) {
        const token = localStorage.getItem('authToken')
        const userData = localStorage.getItem('userData')
        
        if (token && userData) {
          return JSON.parse(userData)
        }
      }
      
      throw error
    }
  }

  // Check if user is authenticated
  isAuthenticated() {
    const token = localStorage.getItem('authToken')
    const userData = localStorage.getItem('userData')
    return !!(token && userData)
  }

  // Get auth token
  getToken() {
    return localStorage.getItem('authToken')
  }

  // Get user data
  getUserData() {
    const userData = localStorage.getItem('userData')
    return userData ? JSON.parse(userData) : null
  }
}

export const authService = new AuthService()