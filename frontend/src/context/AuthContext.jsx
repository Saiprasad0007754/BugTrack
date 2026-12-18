import { useCallback, useEffect, useState } from 'react'
import { authService } from '../services/authService'
import { TOKEN_KEY } from '../services/api'
import { getApiErrorMessage } from '../utils/apiError'
import { AuthContext } from './authContextValue'

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => window.sessionStorage.getItem(TOKEN_KEY))
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(token))
  const [authError, setAuthError] = useState('')

  const clearAuth = useCallback(() => {
    window.sessionStorage.removeItem(TOKEN_KEY)
    setToken(null)
    setUser(null)
    setAuthError('')
    setLoading(false)
  }, [])

  const refreshProfile = useCallback(async () => {
    setLoading(true)
    setAuthError('')
    try {
      const result = await authService.getProfile()
      setUser(result.user)
    } catch (error) {
      if (error.response?.status !== 401) {
        setAuthError(getApiErrorMessage(error))
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const handleUnauthorized = () => clearAuth()
    window.addEventListener('bugtrack:unauthorized', handleUnauthorized)
    let active = true

    if (token) {
      authService.getProfile()
        .then((result) => {
          if (active) setUser(result.user)
        })
        .catch((error) => {
          if (active && error.response?.status !== 401) {
            setAuthError(getApiErrorMessage(error))
          }
        })
        .finally(() => {
          if (active) setLoading(false)
        })
    }

    return () => {
      active = false
      window.removeEventListener('bugtrack:unauthorized', handleUnauthorized)
    }
  }, [clearAuth, token])

  const acceptSession = useCallback((result) => {
    window.sessionStorage.setItem(TOKEN_KEY, result.token)
    setToken(result.token)
    setUser(result.user)
    setAuthError('')
    setLoading(false)
  }, [])

  const login = useCallback(async (credentials) => {
    const result = await authService.login(credentials)
    acceptSession(result)
    return result.user
  }, [acceptSession])

  const register = useCallback(async (details) => {
    const result = await authService.register(details)
    acceptSession(result)
    return result.user
  }, [acceptSession])

  const value = {
    token,
    user,
    loading,
    authError,
    login,
    register,
    logout: clearAuth,
    refreshProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
