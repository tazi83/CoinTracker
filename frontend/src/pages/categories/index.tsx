import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import Layout from '@/components/Layout'
import useAuthStore from '@/store/authStore'
import useCategoryStore, { Category } from '@/store/categoryStore'

interface CategoryFormData {
  name: string
  type: 'income' | 'expense'
  icon: string
  color: string
}

export default function Categories() {
  const router = useRouter()
  const { isAuthenticated, isLoading: authLoading, checkAuth } = useAuthStore()
  const { 
    categories, 
    isLoading, 
    error,
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory 
  } = useCategoryStore()
  
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CategoryFormData>({
    defaultValues: {
      type: 'expense',
      color: '#EC4899'
    }
  })

  const iconOptions = [
    '🍽️', '🚃', '🧺', '💡', '📱', '🎮', '🏥', '📝',
    '💰', '🎁', '💼', '📈', '🏠', '👕', '⛽', '🎪',
    '🎯', '📚', '🎵', '💊', '🐕', '✈️', '🏋️', '🍺'
  ]

  const colorOptions = [
    '#EC4899', '#F59E0B', '#14B8A6', '#3B82F6', '#8B5CF6',
    '#EF4444', '#10B981', '#F97316', '#6366F1', '#84CC16'
  ]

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

  const onSubmit = async (data: CategoryFormData) => {
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, {
          name: data.name,
          icon: data.icon,
          color: data.color
        })
        setEditingCategory(null)
      } else {
        await createCategory(data)
        setShowCreateForm(false)
      }
      reset()
    } catch (error) {
      console.error('Category operation failed:', error)
    }
  }

  const handleEdit = (category: Category) => {
    setEditingCategory(category)
    setValue('name', category.name)
    setValue('type', category.type)
    setValue('icon', category.icon || '')
    setValue('color', category.color || '#EC4899')
    setShowCreateForm(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('このカテゴリを削除しますか？')) return
    
    setDeletingId(id)
    try {
      await deleteCategory(id)
    } catch (error) {
      console.error('Delete failed:', error)
    } finally {
      setDeletingId(null)
    }
  }

  const handleCancel = () => {
    setShowCreateForm(false)
    setEditingCategory(null)
    reset()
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

  const incomeCategories = categories.filter(cat => cat.type === 'income')
  const expenseCategories = categories.filter(cat => cat.type === 'expense')

  return (
    <>
      <Head>
        <title>カテゴリ管理 - 家計簿アプリ</title>
      </Head>

      <Layout>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* ヘッダー */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-primary-600 mb-2">
                カテゴリ管理
              </h1>
              <p className="text-gray-600">
                収支のカテゴリを管理します
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCreateForm(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <span>➕</span>
              <span>新規作成</span>
            </motion.button>
          </div>

          {/* エラー表示 */}
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-50 text-red-600 p-4 rounded-xl mb-6"
            >
              {error}
            </motion.div>
          )}

          {/* カテゴリ作成・編集フォーム */}
          {showCreateForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white rounded-3xl shadow-pop p-6 mb-8"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                {editingCategory ? 'カテゴリ編集' : '新しいカテゴリ'}
              </h2>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="label">
                      カテゴリ名
                    </label>
                    <input
                      id="name"
                      type="text"
                      className="input-field"
                      placeholder="食費、交通費など"
                      {...register('name', {
                        required: 'カテゴリ名は必須です',
                        maxLength: {
                          value: 50,
                          message: 'カテゴリ名は50文字以内で入力してください'
                        }
                      })}
                    />
                    {errors.name && (
                      <p className="error-text">{errors.name.message}</p>
                    )}
                  </div>

                  {!editingCategory && (
                    <div>
                      <label className="label">種類</label>
                      <div className="flex space-x-4">
                        <label className="flex items-center space-x-2">
                          <input
                            type="radio"
                            value="expense"
                            {...register('type')}
                            className="text-primary-600"
                          />
                          <span>💸 支出</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input
                            type="radio"
                            value="income"
                            {...register('type')}
                            className="text-primary-600"
                          />
                          <span>💰 収入</span>
                        </label>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="label">アイコン</label>
                  <div className="grid grid-cols-8 gap-2">
                    {iconOptions.map((icon) => (
                      <label key={icon} className="cursor-pointer">
                        <input
                          type="radio"
                          value={icon}
                          {...register('icon')}
                          className="sr-only"
                        />
                        <div className="text-2xl p-2 rounded-lg hover:bg-gray-100 text-center">
                          {icon}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="label">色</label>
                  <div className="flex space-x-2">
                    {colorOptions.map((color) => (
                      <label key={color} className="cursor-pointer">
                        <input
                          type="radio"
                          value={color}
                          {...register('color')}
                          className="sr-only"
                        />
                        <div
                          className="w-8 h-8 rounded-full border-2 border-gray-300"
                          style={{ backgroundColor: color }}
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="btn-primary flex-1"
                  >
                    {editingCategory ? '更新' : '作成'}
                  </button>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="btn-outline"
                  >
                    キャンセル
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* カテゴリ一覧 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 支出カテゴリ */}
            <div className="bg-white rounded-3xl shadow-pop p-6">
              <h2 className="text-xl font-bold text-red-600 mb-4 flex items-center">
                <span className="mr-2">💸</span>
                支出カテゴリ
              </h2>
              <div className="space-y-3">
                {expenseCategories.map((category) => (
                  <div key={category.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <div className="text-xl">{category.icon}</div>
                      <div>
                        <p className="font-medium text-gray-800">{category.name}</p>
                        {category.isDefault && (
                          <span className="text-xs text-gray-500">デフォルト</span>
                        )}
                      </div>
                    </div>
                    {!category.isDefault && (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(category)}
                          className="p-1 text-gray-400 hover:text-primary-600"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(category.id)}
                          disabled={deletingId === category.id}
                          className="p-1 text-gray-400 hover:text-red-600 disabled:opacity-50"
                        >
                          {deletingId === category.id ? '⏳' : '🗑️'}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 収入カテゴリ */}
            <div className="bg-white rounded-3xl shadow-pop p-6">
              <h2 className="text-xl font-bold text-green-600 mb-4 flex items-center">
                <span className="mr-2">💰</span>
                収入カテゴリ
              </h2>
              <div className="space-y-3">
                {incomeCategories.map((category) => (
                  <div key={category.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <div className="text-xl">{category.icon}</div>
                      <div>
                        <p className="font-medium text-gray-800">{category.name}</p>
                        {category.isDefault && (
                          <span className="text-xs text-gray-500">デフォルト</span>
                        )}
                      </div>
                    </div>
                    {!category.isDefault && (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(category)}
                          className="p-1 text-gray-400 hover:text-primary-600"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(category.id)}
                          disabled={deletingId === category.id}
                          className="p-1 text-gray-400 hover:text-red-600 disabled:opacity-50"
                        >
                          {deletingId === category.id ? '⏳' : '🗑️'}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {isLoading && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">読み込み中...</p>
            </div>
          )}
        </motion.div>
      </Layout>
    </>
  )
}