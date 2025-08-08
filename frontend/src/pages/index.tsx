import Head from 'next/head'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <>
      <Head>
        <title>家計簿アプリ - Kakeibo</title>
        <meta name="description" content="シンプルで使いやすい家計簿アプリ" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <main className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-primary-600 mb-4">
              家計簿アプリ
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              楽しく、簡単に、家計管理
            </p>
            
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, duration: 0.3 }}
              className="bg-white rounded-3xl shadow-pop p-8 max-w-md mx-auto"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                開発中です 🚧
              </h2>
              <p className="text-gray-600 mb-6">
                現在、素敵な家計簿アプリを開発中です。
                もうしばらくお待ちください！
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-2xl">💰</span>
                  <span className="text-gray-700">収支管理</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-2xl">📊</span>
                  <span className="text-gray-700">グラフ表示</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-2xl">🎯</span>
                  <span className="text-gray-700">予算管理</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-12"
            >
              <p className="text-sm text-gray-500">
                Made with 💖 using Next.js & Kotlin
              </p>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </>
  )
}