import { createContext, useContext, type ReactNode } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'

const ActiveSectionContext = createContext(0)

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const { active } = useActiveSection()
  return <ActiveSectionContext.Provider value={active}>{children}</ActiveSectionContext.Provider>
}

export function useActiveSectionIndex() {
  return useContext(ActiveSectionContext)
}
