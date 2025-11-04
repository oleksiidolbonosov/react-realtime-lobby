import create from 'zustand'
import { nanoid } from '../../utils/nanoid-shim'
import { useProfile } from '../../state/profileStore'
import * as socketClient from './socketClient'

type Room = {
  id: string
  name: string
  players: string[]
  createdAt: number
}

interface LobbyState {
  rooms: Room[]
  createRoom: () => void
  joinRoom: (roomId: string) => void
  leaveRoom: (roomId: string) => void
  setRooms: (rooms: Room[]) => void
  pushChatMessage?: (msg: any) => void
}

export const useLobby = create<LobbyState>((set, get) => {
  const profile = useProfile.getState()
  const initialRooms: Room[] = []

  // network push handler for chat
  const pushChatMessage = (msg: any) => {
    // placeholder; Chat component will set its own handler to update messages
    set((state) => state)
  }

  return {
    rooms: initialRooms,
    setRooms: (rooms) => {
      set({ rooms })
    },
    createRoom: () => {
      const rooms = get().rooms.slice()
      const id = nanoid()
      const room: Room = {
        id,
        name: `Room ${rooms.length + 1}`,
        players: [profile.name],
        createdAt: Date.now()
      }
      rooms.unshift(room)
      // send to server
      socketClient.createRoomOnServer(room)
      set({ rooms })
    },
    joinRoom: (roomId) => {
      const profileName = useProfile.getState().name
      const rooms = get().rooms.map(r => r.id === roomId ? { ...r, players: Array.from(new Set([...r.players, profileName])) } : r)
      socketClient.joinRoomOnServer(roomId)
      set({ rooms })
    },
    leaveRoom: (roomId) => {
      const profileName = useProfile.getState().name
      const rooms = get().rooms.map(r => r.id === roomId ? { ...r, players: r.players.filter(p => p !== profileName) } : r)
      socketClient.leaveRoomOnServer(roomId)
      set({ rooms })
    },
    pushChatMessage
  }
})