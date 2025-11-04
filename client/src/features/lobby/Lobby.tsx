import React from 'react'
import { useLobby } from './lobbyStore'
import LobbyCard from './LobbyCard'
import Chat from './Chat'

export default function Lobby() {
  const { rooms, createRoom } = useLobby()

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Lobby</h2>
          <div>
            <button
              onClick={() => createRoom()}
              className="px-4 py-2 rounded bg-indigo-600 hover:bg-indigo-500"
            >
              Create room
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {rooms.map(r => (
            <LobbyCard key={r.id} room={r} />
          ))}
        </div>
      </div>

      <aside>
        <Chat />
      </aside>
    </div>
  )
}