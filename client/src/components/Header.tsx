import React from 'react'
import { useProfile } from '../state/profileStore'

export default function Header() {
  const { name, setName } = useProfile()
  return (
    <header className="bg-black/30 backdrop-blur sticky top-0 z-20">
      <div className="container mx-auto p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 flex items-center justify-center font-bold text-black">
            R
          </div>
          <div>
            <div className="text-lg font-semibold">React WOW Demo</div>
            <div className="text-xs opacity-70">Modern architecture showcase</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            className="px-3 py-1 rounded bg-white/10 placeholder-white/50"
            placeholder="Your name..."
          />
        </div>
      </div>
    </header>
  )
}