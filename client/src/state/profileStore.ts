import create from 'zustand'

interface ProfileState {
  name: string
  setName: (n: string) => void
}

export const useProfile = create<ProfileState>(set => ({
  name: 'Player' + Math.floor(Math.random() * 900 + 100),
  setName: (n) => set({ name: n })
}))