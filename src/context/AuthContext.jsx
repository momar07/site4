import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

const USERS = [
  {
    username: import.meta.env.VITE_ADMIN_USER1 || 'admin',
    password: import.meta.env.VITE_ADMIN_PASS1 || 'Admin@2025',
    role: 'admin',
    name: 'مدير النظام',
  },
  {
    username: import.meta.env.VITE_ADMIN_USER2 || 'manager',
    password: import.meta.env.VITE_ADMIN_PASS2 || 'Manager@2025',
    role: 'manager',
    name: 'مدير المحتوى',
  },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('kk_auth_user')
      return saved ? JSON.parse(saved) : null
    } catch { return null }
  })

  const login = useCallback((username, password) => {
    const found = USERS.find(
      u => u.username === username && u.password === password
    )
    if (found) {
      const userData = { username: found.username, role: found.role, name: found.name }
      setUser(userData)
      localStorage.setItem('kk_auth_user', JSON.stringify(userData))
      return { success: true }
    }
    return { success: false, message: 'اسم المستخدم أو كلمة المرور غير صحيحة' }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('kk_auth_user')
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuth: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
