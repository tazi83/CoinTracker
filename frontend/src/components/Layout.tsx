import { ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'
import useAuthStore from '@/store/authStore'

interface LayoutProps {
  children: ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  const router = useRouter()
  const { user, logout } = useAuthStore()

  const navigation = [
    { name: 'ダッシュボード', href: '/dashboard', icon: '📊' },
    { name: '取引記録', href: '/transactions', icon: '💰' },
    { name: '取引一覧', href: '/transactions/list', icon: '📋' },
    { name: 'カテゴリ', href: '/categories', icon: '🏷️' },
    { name: '予算', href: '/budgets', icon: '🎯' },
    { name: 'レポート', href: '/reports', icon: '📈' },
  ]

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm border-b border-pink-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center space-x-2">
              <span className="text-3xl">🌸</span>
              <h1 className="text-2xl font-bold text-primary-600">
                家計簿アプリ
              </h1>
            </Link>
            
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 hidden md:block">
                こんにちは、{user?.name}さん
              </span>
              <button
                onClick={handleLogout}
                className="btn-outline text-sm"
              >
                ログアウト
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* サイドバー */}
        <nav className="w-64 bg-white shadow-lg min-h-screen border-r border-pink-200 hidden md:block">
          <div className="p-6">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const isActive = router.pathname === item.href || 
                  (item.href !== '/dashboard' && router.pathname.startsWith(item.href))
                
                return (
                  <li key={item.name}>
                    <Link href={item.href}>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                          isActive
                            ? 'bg-primary-100 text-primary-700 shadow-pop'
                            : 'text-gray-600 hover:bg-pink-50 hover:text-primary-600'
                        }`}
                      >
                        <span className="text-xl">{item.icon}</span>
                        <span className="font-medium">{item.name}</span>
                      </motion.div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </nav>

        {/* モバイル用ボトムナビゲーション */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-pink-200 shadow-lg md:hidden z-50">
          <div className="flex justify-around py-2">
            {navigation.slice(0, 5).map((item) => {
              const isActive = router.pathname === item.href || 
                (item.href !== '/dashboard' && router.pathname.startsWith(item.href))
              
              return (
                <Link key={item.name} href={item.href}>
                  <div className={`flex flex-col items-center p-2 rounded-lg ${
                    isActive ? 'text-primary-600' : 'text-gray-500'
                  }`}>
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-xs font-medium">{item.name}</span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* メインコンテンツ */}
        <main className="flex-1 p-6 pb-20 md:pb-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout