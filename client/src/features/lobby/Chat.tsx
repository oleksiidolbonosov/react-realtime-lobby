import React, { useEffect, useState, useRef } from 'react'
import { useProfile } from '../../state/profileStore'
import { sendChat } from './socketClient'
import { useLobby } from './lobbyStore'

type Msg = { id: string; author: string; text: string; ts: number }

export default function Chat() {
  const profile = useProfile()
  const [messages, setMessages] = useState<Msg[]>([])
  const [text, setText] = useState('')
  const listRef = useRef<HTMLDivElement | null>(null)

  // register handler to receive server messages forwarded via lobby store
  useEffect(() => {
    // set push handler so socketClient can forward messages
    useLobby.getState().pushChatMessage = (msg: Msg) => {
      setMessages(prev => [...prev, msg])
    }
    return () => {
      useLobby.getState().pushChatMessage = undefined
    }
  }, [])

  useEffect(() => {
    listRef.current?.scrollTo({ top: 99999, behavior: 'smooth' })
  }, [messages])

  const send = () => {
    if (!text.trim()) return
    const msg = { id: String(Date.now()) + Math.random().toString(36).slice(2,6), author: profile.name, text: text.trim(), ts: Date.now() }
    setMessages(prev => [...prev, msg])
    sendChat(msg)
    setText('')
  }

  return (
    <div className="bg-white/5 p-4 rounded h-96 flex flex-col">
      <div className="font-semibold mb-2">Global Chat (Socket.IO demo)</div>
      <div ref={listRef} className="flex-1 overflow-y-auto space-y-2 mb-3">
        {messages.map(m => (
          <div key={m.id} className="text-sm">
            <div className="font-semibold text-xs">{m.author} <span className="opacity-60 text-[10px]">· {new Date(m.ts).toLocaleTimeString()}</span></div>
            <div className="mt-1">{m.text}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          className="flex-1 px-3 py-2 rounded bg-white/10"
          placeholder="Type message..."
          onKeyDown={(e) => { if (e.key === 'Enter') send() }}
        />
        <button onClick={send} className="px-4 py-2 rounded bg-indigo-600">Send</button>
      </div>
    </div>
  )
}