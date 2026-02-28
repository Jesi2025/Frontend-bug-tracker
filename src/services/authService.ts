import { apiService } from './api'
import { LoginCredentials, AuthResponse } from '@types/api'
import { User } from '@types/bug'

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>('/auth/login', credentials)
    if (response.data.token) {
      localStorage.setItem('auth_token', response.data.token)
    }
    return response.data
  },

  async logout(): Promise<void> {
    localStorage.removeItem('auth_token')
    await apiService.post('/auth/logout')
  },

  async getCurrentUser(): Promise<User> {
    const response = await apiService.get<User>('/auth/me')
    return response.data
  },

  async register(data: { name: string; email: string; password: string }): Promise<AuthResponse> {
    const response = await apiService.post<AuthResponse>('/auth/register', data)
    if (response.data.token) {
      localStorage.setItem('auth_token', response.data.token)
    }
    return response.data
  },
}
