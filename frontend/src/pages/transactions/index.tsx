import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import Layout from '@/components/Layout'
import useAuthStore from '@/store/authStore'
import useCategoryStore from '@/store/categoryStore'
import useTransactionStore, { TransactionCreateData } from '@/store/transactionStore'

interface TransactionFormData {
  amount: string
  type: 'income' | 'expense'
  categoryId: string
  description: string
  transactionDate: string
}

export default function TransactionForm() {
  const router = useRouter()
  const { isAuthenticated, isLoading: authLoading, checkAuth } = useAuthStore()
  const { incomeCategories, expenseCategories, fetchCategories } = useCategoryStore()
  const { createTransaction, isLoading: transactionLoading } = useTransactionStore()
  const [selectedType, setSelectedType] = useState<'income' | 'expense'>('expense')

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<TransactionFormData>({
    defaultValues: {
      type: 'expense',
      transactionDate: new Date().toISOString().split('T')[0]
    }
  })

  const watchedType = watch('type')

  useEffect(() => {
    checkAuth()
  }, [])

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [authLoading, isAuthenticated, router])

  useEffect(() => {
    if (isAuthenticated) {
      fetchCategories()
    }
  }, [isAuthenticated])

  useEffect(() => {
    setSelectedType(watchedType)
  }, [watchedType])

  const onSubmit = async (data: TransactionFormData) => {
    try {
      const transactionData: TransactionCreateData = {
        amount: parseFloat(data.amount),
        type: data.type,
        categoryId: data.categoryId,
        description: data.description || undefined,
        transactionDate: data.transactionDate
      }

      await createTransaction(transactionData)
      reset()
      
      // 成功メッセージを表示後、取引一覧に遷移
      setTimeout(() => {
        router.push('/transactions/list')
      }, 1000)
    } catch (error) {
      console.error('Transaction creation failed:', error)
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">読み込み中...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  const currentCategories = selectedType === 'income' ? incomeCategories : expenseCategories

  return (
    <>
      <Head>
        <title>取引記録 - 家計簿アプリ</title>
      </Head>

      <Layout>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-pop p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-primary-600 mb-2">
                取引を記録
              </h1>
              <p className="text-gray-600">
                収入・支出を記録して家計を管理しましょう
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* 取引タイプ選択 */}
              <div>
                <label className="label">取引タイプ</label>
                <div className="flex space-x-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      value="expense"
                      {...register('type', { required: '取引タイプを選択してください' })}
                      className="sr-only"
                    />
                    <div className={`px-6 py-3 rounded-xl border-2 transition-all ${
                      selectedType === 'expense'
                        ? 'border-red-400 bg-red-50 text-red-700'
                        : 'border-gray-200 hover:border-red-200'
                    }`}>
                      <span className="text-xl mr-2">💸</span>
                      支出
                    </div>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      value="income"
                      {...register('type', { required: '取引タイプを選択してください' })}
                      className="sr-only"
                    />
                    <div className={`px-6 py-3 rounded-xl border-2 transition-all ${
                      selectedType === 'income'
                        ? 'border-green-400 bg-green-50 text-green-700'
                        : 'border-gray-200 hover:border-green-200'
                    }`}>
                      <span className="text-xl mr-2">💰</span>
                      収入
                    </div>
                  </label>
                </div>
                {errors.type && (
                  <p className="error-text">{errors.type.message}</p>
                )}
              </div>

              {/* 金額 */}
              <div>
                <label htmlFor="amount" className="label">
                  金額
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                    ¥
                  </span>
                  <input
                    id="amount"
                    type="number"
                    step="0.01"
                    min="0"
                    className="input-field pl-8"
                    placeholder="1000"
                    {...register('amount', {
                      required: '金額は必須です',
                      pattern: {
                        value: /^\d+(\.\d{1,2})?$/,
                        message: '有効な金額を入力してください'
                      },
                      min: {
                        value: 0.01,
                        message: '金額は0.01以上である必要があります'
                      }
                    })}
                  />
                </div>
                {errors.amount && (
                  <p className="error-text">{errors.amount.message}</p>
                )}
              </div>

              {/* カテゴリ */}
              <div>
                <label htmlFor="categoryId" className="label">
                  カテゴリ
                </label>
                <select
                  id="categoryId"
                  className="input-field"
                  {...register('categoryId', { required: 'カテゴリを選択してください' })}
                >
                  <option value="">カテゴリを選択</option>
                  {currentCategories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.icon} {category.name}
                    </option>
                  ))}
                </select>
                {errors.categoryId && (
                  <p className="error-text">{errors.categoryId.message}</p>
                )}
              </div>

              {/* 説明 */}
              <div>
                <label htmlFor="description" className="label">
                  説明（任意）
                </label>
                <input
                  id="description"
                  type="text"
                  className="input-field"
                  placeholder="ランチ代、電気代など"
                  {...register('description', {
                    maxLength: {
                      value: 500,
                      message: '説明は500文字以内で入力してください'
                    }
                  })}
                />
                {errors.description && (
                  <p className="error-text">{errors.description.message}</p>
                )}
              </div>

              {/* 取引日 */}
              <div>
                <label htmlFor="transactionDate" className="label">
                  取引日
                </label>
                <input
                  id="transactionDate"
                  type="date"
                  className="input-field"
                  {...register('transactionDate', { required: '取引日は必須です' })}
                />
                {errors.transactionDate && (
                  <p className="error-text">{errors.transactionDate.message}</p>
                )}
              </div>

              {/* 送信ボタン */}
              <div className="flex space-x-4">
                <button
                  type="submit"
                  disabled={transactionLoading}
                  className="btn-primary flex-1 py-3 text-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {transactionLoading ? '記録中...' : '記録する'}
                </button>
                <button
                  type="button"
                  onClick={() => router.push('/transactions/list')}
                  className="btn-outline px-6"
                >
                  一覧へ
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </Layout>
    </>
  )
}