import { useSyncExternalStore } from 'react'

// React usa o terceiro argumento no servidor e na primeira renderização do navegador.
const subscribe = () => () => {}

export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false)
}
