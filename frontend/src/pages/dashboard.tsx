import { useEffect } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'
import Layout from '@/components/Layout'
import useAuthStore from '@/store/authStore'
import useTransactionStore from '@/store/transactionStore'

export default function Dashboard() {
  const router = useRouter()
  const { user, isAuthenticated, isLoading, checkAuth } = useAuthStore()
  const { transactions, fetchTransactions } = useTransactionStore()

  useEffect(() => {
    checkAuth()
  }, [])

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isLoading, isAuthenticated, router])

  useEffect(() => {
    if (isAuthenticated) {
      fetchTransactions(0, 10) // 最新10件を取得
    }
  }, [isAuthenticated])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">読み込み中...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  // 今月の収支を計算
  const currentMonth = new Date().getMonth() + 1
  const currentYear = new Date().getFullYear()
  
  const monthlyTransactions = transactions.filter(t => {
    const transactionDate = new Date(t.transactionDate)
    return transactionDate.getMonth() + 1 === currentMonth && 
           transactionDate.getFullYear() === currentYear
  })

  const monthlyIncome = monthlyTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
    
  const monthlyExpense = monthlyTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
    
  const monthlyBalance = monthlyIncome - monthlyExpense

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('ja-JP').format(amount)
  }

  return (
    <>
      <Head>
        <title>ダッシュボード - 家計簿アプリ</title>
      </Head>

      <Layout>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* ヘッダー */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary-600 mb-2">
              ダッシュボード
            </h1>
            <p className="text-gray-600">
              今月の家計状況をひと目で確認
            </p>
          </div>

          {/* サマリーカード */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div 
              className="card"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                今月の収入
              </h3>
              <p className="text-3xl font-bold text-green-600">
                ¥{formatAmount(monthlyIncome)}
              </p>
            </motion.div>
            <motion.div 
              className="card"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                今月の支出
              </h3>
              <p className="text-3xl font-bold text-red-600">
                ¥{formatAmount(monthlyExpense)}
              </p>
            </motion.div>
            <motion.div 
              className="card"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                今月の収支
              </h3>
              <p className={`text-3xl font-bold ${
                monthlyBalance >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {monthlyBalance >= 0 ? '+' : ''}¥{formatAmount(monthlyBalance)}
              </p>
            </motion.div>
          </div>

          {/* アクションボタン */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Link href="/transactions">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="card text-center hover:shadow-pop-lg transition-all cursor-pointer"
              >
                <div className="text-4xl mb-2">💰</div>
                <h3 className="text-xl font-semibold text-gray-800">
                  取引を記録
                </h3>
                <p className="text-gray-600 mt-2">
                  収入・支出を記録します
                </p>
              </motion.div>
            </Link>

            <Link href="/transactions/list">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="card text-center hover:shadow-pop-lg transition-all cursor-pointer"
              >
                <div className="text-4xl mb-2">📋</div>
                <h3 className="text-xl font-semibold text-gray-800">
                  取引履歴
                </h3>
                <p className="text-gray-600 mt-2">
                  過去の取引を確認します
                </p>
              </motion.div>
            </Link>
          </div>

          {/* 最近の取引 */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">
                最近の取引
              </h2>
              {transactions.length > 0 && (
                <Link href="/transactions/list" className="text-primary-600 hover:text-primary-700 font-medium">
                  すべて見る →
                </Link>
              )}
            </div>
            
            {transactions.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <div className="text-4xl mb-4">📝</div>
                <p>まだ取引がありません</p>
                <p className="text-sm mt-2">
                  最初の取引を記録してみましょう
                </p>
                <Link href="/transactions">
                  <button className="btn-primary mt-4">
                    取引を記録する
                  </button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {transactions.slice(0, 5).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center space-x-3">
                      <div className="text-xl">
                        {transaction.category.icon || (transaction.type === 'income' ? '💰' : '💸')}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">
                          {transaction.category.name}
                        </p>
                        {transaction.description && (
                          <p className="text-sm text-gray-600">
                            {transaction.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className={`font-bold ${
                      transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}¥{formatAmount(transaction.amount)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </Layout>
    </>
  )
}