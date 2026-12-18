import axios from 'axios'

export const TOKEN_KEY = 'bugtrack_token'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = window.sessionStorage.getItem(TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || ''
    const isAuthSubmission = /^\/?auth\/(login|register)(?:\?|$)/i.test(url)

    if (error.response?.status === 401 && !isAuthSubmission) {
      window.sessionStorage.removeItem(TOKEN_KEY)
      window.dispatchEvent(new Event('bugtrack:unauthorized'))
    }

    return Promise.reject(error)
  },
)

export default api
