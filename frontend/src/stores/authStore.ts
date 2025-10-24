import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { User, LoginCredentials, RegisterCredentials } from '@/types'
import { authApi } from '@/api/authApi'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('token'))
  const isAuthenticated = ref<boolean>(!!token.value)

  const setAuth = (newUser: User, newToken: string) => {
    user.value = newUser
    token.value = newToken
    isAuthenticated.value = true
    localStorage.setItem('token', newToken)
    localStorage.setItem('user', JSON.stringify(newUser))
  }

  const clearAuth = () => {
    user.value = null
    token.value = null
    isAuthenticated.value = false
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  const register = async (credentials: RegisterCredentials) => {
    const response = await authApi.register(credentials)
    setAuth(response.user, response.token)
    return response
  }

  const login = async (credentials: LoginCredentials) => {
    const response = await authApi.login(credentials)
    setAuth(response.user, response.token)
    return response
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } finally {
      clearAuth()
    }
  }

  const fetchUser = async () => {
    const response = await authApi.me()
    user.value = response.user
  }

  const initAuth = () => {
    const savedUser = localStorage.getItem('user')
    if (savedUser && token.value) {
      user.value = JSON.parse(savedUser)
      isAuthenticated.value = true
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    register,
    login,
    logout,
    fetchUser,
    initAuth,
  }
})
