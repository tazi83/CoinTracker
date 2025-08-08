import { create } from 'zustand'
import axios from '@/api/axios'

interface User {
  id: string
  email: string
  name: string
  createdAt: string
}

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  checkAuth: () => Promise<void>
}

const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  login: async (email: string, password: string) => {
    try {
      const response = await axios.post('/auth/login', { email, password })
      const { token, user } = response.data
      
      localStorage.setItem('token', token)
      set({ user, token, isAuthenticated: true })
    } catch (error) {
      throw error
    }
  },

  register: async (email: string, password: string, name: string) => {
    try {
      const response = await axios.post('/auth/register', { email, password, name })
      const { token, user } = response.data
      
      localStorage.setItem('token', token)
      set({ user, token, isAuthenticated: true })
    } catch (error) {
      throw error
    }
  },

  logout: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null, isAuthenticated: false })
  },

  checkAuth: async () => {
    const token = localStorage.getItem('token')
    if (!token) {
      set({ isLoading: false, isAuthenticated: false })
      return
    }

    try {
      const response = await axios.get('/auth/me')
      set({ 
        user: response.data, 
        token, 
        isAuthenticated: true, 
        isLoading: false 
      })
    } catch (error) {
      localStorage.removeItem('token')
      set({ 
        user: null, 
        token: null, 
        isAuthenticated: false, 
        isLoading: false 
      })
    }
  },
}))

export default useAuthStore