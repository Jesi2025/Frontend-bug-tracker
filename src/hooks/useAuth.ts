import { useMutation, useQuery } from 'react-query'
import { authService } from '@services/authService'
import { useAuthStore } from '@store/authStore'
import { LoginCredentials } from '@types/api'
import { useNavigate } from 'react-router-dom'

export const useAuth = () => {
  const navigate = useNavigate()
  const { user, setUser, logout: logoutStore } = useAuthStore()

  const loginMutation = useMutation(
    (credentials: LoginCredentials) => authService.login(credentials),
    {
      onSuccess: data => {
        setUser(data.user as any)
        navigate('/')
      },
    }
  )

  const logoutMutation = useMutation(() => authService.logout(), {
    onSuccess: () => {
      logoutStore()
      navigate('/login')
    },
  })

  const { data: currentUser } = useQuery('currentUser', () => authService.getCurrentUser(), {
    enabled: !!localStorage.getItem('auth_token'),
    onSuccess: data => {
      setUser(data)
    },
  })

  return {
    user: user || currentUser,
    login: loginMutation.mutate,
    logout: logoutMutation.mutate,
    isLoggingIn: loginMutation.isLoading,
    loginError: loginMutation.error,
  }
}
