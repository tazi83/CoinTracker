import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { ja } from 'date-fns/locale'
import Layout from '@/components/Layout'
import useAuthStore from '@/store/authStore'
import useTransactionStore, { Transaction } from '@/store/transactionStore'

export default function TransactionList() {
  const router = useRouter()
  const { isAuthenticated, isLoading: authLoading, checkAuth } = useAuthStore()
  const { 
    transactions, 
    currentPage, 
    isLoading, 
    error,
    fetchTransactions,
    deleteTransaction 
  } = useTransactionStore()
  const [deletingId, setDeletingId] = useState<string | null>(null)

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
      fetchTransactions()
    }
  }, [isAuthenticated])

  const handleDelete = async (id: string) => {
    if (!confirm('この取引を削除しますか？')) return
    
    setDeletingId(id)
    try {
      await deleteTransaction(id)
    } catch (error) {
      console.error('Delete failed:', error)
    } finally {
      setDeletingId(null)
    }
  }

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('ja-JP').format(amount)
  }

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'M/d (E)', { locale: ja })
    } catch {
      return dateString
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

  return (
    <>
      <Head>
        <title>取引一覧 - 家計簿アプリ</title>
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
                取引一覧
              </h1>
              <p className="text-gray-600">
                すべての取引履歴を確認できます
              </p>
            </div>
            <Link href="/transactions">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center space-x-2"
              >
                <span>💰</span>
                <span>新規記録</span>
              </motion.button>
            </Link>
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

          {/* ローディング */}
          {isLoading && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">読み込み中...</p>
            </div>
          )}

          {/* 取引一覧 */}
          {!isLoading && (
            <div className="bg-white rounded-3xl shadow-pop overflow-hidden">
              {transactions.length === 0 ? (
                <div className="text-center py-16">
                  <div className="text-6xl mb-4">📝</div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    まだ取引がありません
                  </h3>
                  <p className="text-gray-500 mb-6">
                    最初の取引を記録してみましょう
                  </p>
                  <Link href="/transactions">
                    <button className="btn-primary">
                      取引を記録する
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {transactions.map((transaction) => (
                    <motion.div
                      key={transaction.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="p-6 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 flex-1">
                          <div className="text-2xl">
                            {transaction.category.icon || 
                             (transaction.type === 'income' ? '💰' : '💸')}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h3 className="font-semibold text-gray-800">
                                {transaction.category.name}
                              </h3>
                              <span className="text-sm text-gray-500">
                                {formatDate(transaction.transactionDate)}
                              </span>
                            </div>
                            {transaction.description && (
                              <p className="text-sm text-gray-600">
                                {transaction.description}
                              </p>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <div className={`text-lg font-bold ${
                            transaction.type === 'income' 
                              ? 'text-green-600' 
                              : 'text-red-600'
                          }`}>
                            {transaction.type === 'income' ? '+' : '-'}
                            ¥{formatAmount(transaction.amount)}
                          </div>
                          
                          <div className="flex space-x-2">
                            <button
                              onClick={() => router.push(`/transactions/edit/${transaction.id}`)}
                              className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
                              title="編集"
                            >
                              ✏️
                            </button>
                            <button
                              onClick={() => handleDelete(transaction.id)}
                              disabled={deletingId === transaction.id}
                              className="p-2 text-gray-400 hover:text-red-600 transition-colors disabled:opacity-50"
                              title="削除"
                            >
                              {deletingId === transaction.id ? '⏳' : '🗑️'}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* ページネーション */}
              {currentPage && currentPage.totalPages > 1 && (
                <div className="p-6 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600">
                      {currentPage.totalElements}件中 {currentPage.currentPage * 20 + 1}-
                      {Math.min((currentPage.currentPage + 1) * 20, currentPage.totalElements)}件を表示
                    </p>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => fetchTransactions(currentPage.currentPage - 1)}
                        disabled={currentPage.currentPage === 0}
                        className="btn-outline text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        前へ
                      </button>
                      <button
                        onClick={() => fetchTransactions(currentPage.currentPage + 1)}
                        disabled={currentPage.currentPage >= currentPage.totalPages - 1}
                        className="btn-outline text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        次へ
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </motion.div>
      </Layout>
    </>
  )
}