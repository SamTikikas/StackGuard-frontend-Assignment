import { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [configKey, setConfigKey] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    const storedConfigKey = localStorage.getItem('configKey')

    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    if (storedConfigKey) {
      setConfigKey(storedConfigKey)
    }

    setLoading(false)
  }, [])

  const signIn = (email, password) => {
    const userData = {
      email: email,
      name: email.split('@')[0],
      id: Date.now()
    }

    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    return { success: true, user: userData }
  }

  const signUp = (email, password, name) => {
    const userData = {
      email: email,
      name: name || email.split('@')[0],
      id: Date.now()
    }

    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    return { success: true, user: userData }
  }

  const signOut = () => {
    setUser(null)
    setConfigKey(null)
    localStorage.removeItem('user')
    localStorage.removeItem('configKey')
  }

  const saveConfigKey = (key) => {
    setConfigKey(key)
    localStorage.setItem('configKey', key)
    return { success: true }
  }

  const value = {
    user,
    configKey,
    loading,
    signIn,
    signUp,
    signOut,
    saveConfigKey,
    isAuthenticated: !!user,
    hasConfigKey: !!configKey
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}