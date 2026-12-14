import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { auth, type AuthUser } from './api'

type AuthState = { user: AuthUser | null; loading: boolean }
const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, loading: true })
  useEffect(() => {
    let alive = true
    auth.getUser().then((user) => { if (alive) setState({ user, loading: false }) })
    const off = auth.onChange((user) => setState({ user, loading: false }))
    return () => { alive = false; off() }
  }, [])
  return <AuthContext.Provider value={state}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth는 AuthProvider 안에서만 사용할 수 있습니다.')
  return ctx
}
