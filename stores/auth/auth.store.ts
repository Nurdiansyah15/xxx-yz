import { useApi } from '@/composables/useApi'
import { useToast } from '@/composables/useToast'
import { defineStore } from 'pinia'
import type { ApiResponse } from '~/types'
import type { Profile } from '~/types/auth/auth.types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<Profile | null>(null)
  const token = useCookie('token')
  const api = useApi()
  const toast = useToast()

  const isLoggedIn = computed(() => !!token.value)

  const login = async (user_name: string, user_password: string) => {
  try {
      const res = await api.post<ApiResponse<any>>('/auth/login', {
        data: { user_name, user_password },
      })

      token.value = res.data.token
      // user.value = res.user
      console.log("token value", token.value)
      toast.success('Success', 'Login successful.')
      await navigateTo('/')
    } catch (error: any) {
      console.log('Login failed:', error)
      toast.error('Login Failed', error || 'Please try again.')
      throw error
    }
  }

  const logout = async () => {
    token.value = null
    user.value = null
    toast.success('Logout', 'You have been logged out.')
    await navigateTo('/login')
  }

  const fetchUser = async () => {
    if (!token.value) return
    try {
      const res = await api.get<ApiResponse<Profile>>('/auth/me')
      user.value = res.data
      console.log("user value", user.value)
    } catch (error) {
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
