import type { ApiResponse } from '~/types'
import type { Profile, LoginResponse } from '~/types/auth/auth.types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<Profile | null>(null)
  const token = useCookie<string | null>('token')
  const api = useApi()
  const toast = useToast()

  const isLoggedIn = computed(() => !!token.value)

  const login = async (user_name: string, user_password: string): Promise<void> => {
    try {
      const res = await api.post<ApiResponse<LoginResponse>, { user_name: string, user_password: string }>(
        '/auth/login',
        {
          data: { user_name, user_password },
        },
      )

      token.value = res.data.token
      user.value = res.data.user
      console.log('token value', token.value)
      toast.success('Success', 'Login successful.')
      await navigateTo('/')
    }
    catch (error: unknown) {
      console.log('Login failed:', error)
      toast.error('Login Failed', (error as Error)?.message || 'Please try again.')
      throw error
    }
  }

  const logout = async (): Promise<void> => {
    token.value = null
    user.value = null
    toast.success('Logout', 'You have been logged out.')
    await navigateTo('/login')
  }

  const fetchUser = async (): Promise<void> => {
    if (!token.value) return
    try {
      const res = await api.get<ApiResponse<Profile>>('/auth/me')
      user.value = res.data
      console.log('user value', user.value)
    }
    catch (error) {
      console.error('Failed to fetch user:', error)
      token.value = null
      user.value = null
      await navigateTo('/login')
    }
  }

  return {
    user,
    token,
    isLoggedIn,
    login,
    logout,
    fetchUser,
  }
})
