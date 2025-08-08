import { create } from 'zustand'
import axios from '@/api/axios'

export interface Category {
  id: string
  name: string
  type: 'income' | 'expense'
  icon: string | null
  color: string | null
  isDefault: boolean
  createdAt: string
  updatedAt: string
}

interface CategoryState {
  categories: Category[]
  incomeCategories: Category[]
  expenseCategories: Category[]
  isLoading: boolean
  error: string | null
  fetchCategories: () => Promise<void>
  fetchCategoriesByType: (type: 'income' | 'expense') => Promise<void>
  createCategory: (data: { name: string; type: 'income' | 'expense'; icon?: string; color?: string }) => Promise<Category>
  updateCategory: (id: string, data: { name?: string; icon?: string; color?: string }) => Promise<Category>
  deleteCategory: (id: string) => Promise<void>
}

const useCategoryStore = create<CategoryState>((set, get) => ({
  categories: [],
  incomeCategories: [],
  expenseCategories: [],
  isLoading: false,
  error: null,

  fetchCategories: async () => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get('/categories')
      const categories = response.data
      set({
        categories,
        incomeCategories: categories.filter((cat: Category) => cat.type === 'income'),
        expenseCategories: categories.filter((cat: Category) => cat.type === 'expense'),
        isLoading: false
      })
    } catch (error: any) {
      set({ error: error.response?.data?.message || 'カテゴリの取得に失敗しました', isLoading: false })
      throw error
    }
  },

  fetchCategoriesByType: async (type: 'income' | 'expense') => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get(`/categories?type=${type}`)
      const categories = response.data
      if (type === 'income') {
        set({ incomeCategories: categories, isLoading: false })
      } else {
        set({ expenseCategories: categories, isLoading: false })
      }
    } catch (error: any) {
      set({ error: error.response?.data?.message || 'カテゴリの取得に失敗しました', isLoading: false })
      throw error
    }
  },

  createCategory: async (data) => {
    try {
      const response = await axios.post('/categories', data)
      const newCategory = response.data
      
      const state = get()
      const updatedCategories = [...state.categories, newCategory]
      
      set({
        categories: updatedCategories,
        incomeCategories: data.type === 'income' 
          ? [...state.incomeCategories, newCategory]
          : state.incomeCategories,
        expenseCategories: data.type === 'expense'
          ? [...state.expenseCategories, newCategory]
          : state.expenseCategories
      })
      
      return newCategory
    } catch (error: any) {
      set({ error: error.response?.data?.message || 'カテゴリの作成に失敗しました' })
      throw error
    }
  },

  updateCategory: async (id, data) => {
    try {
      const response = await axios.put(`/categories/${id}`, data)
      const updatedCategory = response.data
      
      const state = get()
      const updatedCategories = state.categories.map(cat => 
        cat.id === id ? updatedCategory : cat
      )
      
      set({
        categories: updatedCategories,
        incomeCategories: state.incomeCategories.map(cat => 
          cat.id === id ? updatedCategory : cat
        ),
        expenseCategories: state.expenseCategories.map(cat => 
          cat.id === id ? updatedCategory : cat
        )
      })
      
      return updatedCategory
    } catch (error: any) {
      set({ error: error.response?.data?.message || 'カテゴリの更新に失敗しました' })
      throw error
    }
  },

  deleteCategory: async (id) => {
    try {
      await axios.delete(`/categories/${id}`)
      
      const state = get()
      set({
        categories: state.categories.filter(cat => cat.id !== id),
        incomeCategories: state.incomeCategories.filter(cat => cat.id !== id),
        expenseCategories: state.expenseCategories.filter(cat => cat.id !== id)
      })
    } catch (error: any) {
      set({ error: error.response?.data?.message || 'カテゴリの削除に失敗しました' })
      throw error
    }
  }
}))

export default useCategoryStore