import type { AuthResponse, LoginCredentials, RegisterCredentials, User } from '@/types'
import apiClient from './axios'

export const authApi = {
  register: async (credentials: RegisterCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('/register', credentials)
    return data
  },

  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('/login', credentials)
    return data
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/logout')
  },

  me: async (): Promise<{ user: User }> => {
    const { data } = await apiClient.get<{ user: User }>('/me')
    return data
  },
}
