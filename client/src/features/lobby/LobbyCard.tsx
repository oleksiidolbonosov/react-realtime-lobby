import React from 'react'
import { motion } from 'framer-motion'
import { useLobby } from './lobbyStore'
import { useProfile } from '../../state/profileStore'

export default function LobbyCard({ room }: { room: any }) {
  const { joinRoom, leaveRoom } = useLobby()
  const profile = useProfile()
  const joined = room.players.includes(profile.name)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      className="bg-white/5 p-4 rounded border border-white/5"
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="font-semibold">{room.name}</div>
          <div className="text-xs opacity-70">Created: {new Date(room.createdAt).toLocaleTimeString()}</div>
          <div className="mt-2 text-sm opacity-80">Players: {room.players.join(', ')}</div>
        </div>
        <div className="flex flex-col gap-2">
          {joined ? (
            <button onClick={() => leaveRoom(room.id)} className="px-3 py-1 rounded bg-red-600">Leave</button>
          ) : (
            <button onClick={() => joinRoom(room.id)} className="px-3 py-1 rounded bg-green-600">Join</button>
          )}
        </div>
      </div>
    </motion.div>
  )
}