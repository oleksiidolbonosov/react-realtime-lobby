import { io, Socket } from 'socket.io-client'
import { useLobby } from './lobbyStore'
import { useProfile } from '../../state/profileStore'

let socket: Socket | null = null

export function initSocket(url: string) {
  if (socket) return socket
  socket = io(url)
  socket.on('connect', () => {
    console.log('socket connected', socket?.id)
  })

  socket.on('sync-rooms', (rooms: any[]) => {
    useLobby.getState().setRooms(rooms)
  })

  socket.on('chat-message', (msg: any) => {
    // forward to chat via lobby store (chat component keeps its own state)
    const push = useLobby.getState().pushChatMessage
    if (push) push(msg)
  })

  return socket
}

export function createRoomOnServer(room: any) {
  socket?.emit('create-room', room)
}

export function joinRoomOnServer(roomId: string) {
  const player = useProfile.getState().name
  socket?.emit('join-room', { roomId, player })
}

export function leaveRoomOnServer(roomId: string) {
  const player = useProfile.getState().name
  socket?.emit('leave-room', { roomId, player })
}

export function sendChat(msg: any) {
  socket?.emit('chat-message', msg)
}