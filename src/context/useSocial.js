import { createContext, useContext } from 'react'

export const SocialContext = createContext(null)

export function useSocial() {
  const ctx = useContext(SocialContext)
  if (!ctx) {
    throw new Error('useSocial must be used inside SocialProvider')
  }
  return ctx
}
