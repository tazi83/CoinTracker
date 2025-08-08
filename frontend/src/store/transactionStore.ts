import { create } from 'zustand'
import axios from '@/api/axios'
import { Category } from './categoryStore'

export interface Transaction {
  id: string
  amount: number
  type: 'income' | 'expense'
  category: {
    id: string
    name: string
    type: 'income' | 'expense'
    icon: string | null
    color: string | null
  }
  description: string | null
  transactionDate: string
  createdAt: string
  updatedAt: string
}

export interface TransactionCreateData {
  amount: number
  type: 'income' | 'expense'
  categoryId: string
  description?: string
  transactionDate: string
}

export interface TransactionPage {
  transactions: Transaction[]
  totalPages: number
  currentPage: number
  totalElements: number
}

interface TransactionState {
  transactions: Transaction[]
  currentPage: TransactionPage | null
  isLoading: boolean
  error: string | null
  fetchTransactions: (page?: number, size?: number) => Promise<void>
  fetchTransactionsByMonth: (year: number, month: number) => Promise<void>
  createTransaction: (data: TransactionCreateData) => Promise<Transaction>
  updateTransaction: (id: string, data: Partial<TransactionCreateData>) => Promise<Transaction>
  deleteTransaction: (id: string) => Promise<void>
  clearError: () => void
}

const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: [],
  currentPage: null,
  isLoading: false,
  error: null,

  fetchTransactions: async (page = 0, size = 20) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get(`/transactions?page=${page}&size=${size}`)
      const pageData = response.data
      set({
        currentPage: pageData,
        transactions: pageData.transactions,
        isLoading: false
      })
    } catch (error: any) {
      set({ error: error.response?.data?.message || '取引の取得に失敗しました', isLoading: false })
      throw error
    }
  },

  fetchTransactionsByMonth: async (year: number, month: number) => {
    set({ isLoading: true, error: null })
    try {
      const response = await axios.get(`/transactions?year=${year}&month=${month}`)
      const transactions = response.data
      set({
        transactions,
        isLoading: false
      })
    } catch (error: any) {
      set({ error: error.response?.data?.message || '取引の取得に失敗しました', isLoading: false })
      throw error
    }
  },

  createTransaction: async (data) => {
    try {
      const response = await axios.post('/transactions', data)
      const newTransaction = response.data
      
      const state = get()
      set({
        transactions: [newTransaction, ...state.transactions]
      })
      
      return newTransaction
    } catch (error: any) {
      set({ error: error.response?.data?.message || '取引の作成に失敗しました' })
      throw error
    }
  },

  updateTransaction: async (id, data) => {
    try {
      const response = await axios.put(`/transactions/${id}`, data)
      const updatedTransaction = response.data
      
      const state = get()
      const updatedTransactions = state.transactions.map(transaction => 
        transaction.id === id ? updatedTransaction : transaction
      )
      
      set({
        transactions: updatedTransactions
      })
      
      return updatedTransaction
    } catch (error: any) {
      set({ error: error.response?.data?.message || '取引の更新に失敗しました' })
      throw error
    }
  },

  deleteTransaction: async (id) => {
    try {
      await axios.delete(`/transactions/${id}`)
      
      const state = get()
      set({
        transactions: state.transactions.filter(transaction => transaction.id !== id)
      })
    } catch (error: any) {
      set({ error: error.response?.data?.message || '取引の削除に失敗しました' })
      throw error
    }
  },

  clearError: () => {
    set({ error: null })
  }
}))

export default useTransactionStore