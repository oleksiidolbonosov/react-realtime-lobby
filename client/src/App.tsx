import React, { useEffect } from 'react'
import Header from './components/Header'
import Lobby from './features/lobby/Lobby'
import { motion } from 'framer-motion'
import { initSocket } from './features/lobby/socketClient'

export default function App() {
  useEffect(() => {
    initSocket('http://localhost:3001')
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Lobby />
        </motion.div>
      </main>
      <footer className="text-center p-4 text-sm opacity-80">
        React WOW Demo — Socket.IO edition
      </footer>
    </div>
  )
}