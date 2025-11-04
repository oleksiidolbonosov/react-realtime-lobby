const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors')

const app = express()
app.use(cors())
const server = http.createServer(app)
const io = new Server(server, { cors: { origin: '*' } })

let roomsState = []

io.on('connection', (socket) => {
  console.log('client connected', socket.id)

  // send current state
  socket.emit('sync-rooms', roomsState)

  socket.on('create-room', (room) => {
    roomsState.unshift(room)
    io.emit('sync-rooms', roomsState)
  })

  socket.on('join-room', ({ roomId, player }) => {
    roomsState = roomsState.map(r => r.id === roomId ? { ...r, players: Array.from(new Set([...r.players, player])) } : r)
    io.emit('sync-rooms', roomsState)
  })

  socket.on('leave-room', ({ roomId, player }) => {
    roomsState = roomsState.map(r => r.id === roomId ? { ...r, players: r.players.filter(p => p !== player) } : r)
    io.emit('sync-rooms', roomsState)
  })

  socket.on('chat-message', (msg) => {
    io.emit('chat-message', msg)
  })

  socket.on('disconnect', () => {
    console.log('client disconnected', socket.id)
  })
})

const PORT = process.env.PORT || 3001
server.listen(PORT, () => console.log('Socket.IO server running on', PORT))