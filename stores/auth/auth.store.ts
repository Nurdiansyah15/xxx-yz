import { useApi } from '@/composables/useApi'
import { useToast } from '@/composables/useToast'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<any>(null)
  const token = useCookie('token')
  const api = useApi()
  const toast = useToast()

  const isLoggedIn = computed(() => !!token.value)

  const login = async (email: string, password: string) => {
    try {
      const res = await api.post<{ token: string; user: any }>('/login', {
        data: { email, password },
      })

      token.value = res.token
      user.value = res.user

      toast.success('Berhasil', 'Login berhasil.')
      await navigateTo('/dashboard')
    } catch (error: any) {
      toast.error('Gagal Login', error?.data?.message || 'Coba lagi.')
      throw error
    }
  }

  const logout = async () => {
    token.value = null
    user.value = null
    toast.success('Logout', 'Berhasil logout.')
    await navigateTo('/login')
  }

  const fetchUser = async () => {
    if (!token.value) return
    try {
      const res = await api.get<any>('/me') // Endpoint sesuai backend kamu
      user.value = res
    } catch (error) {
      console.error('Gagal ambil user:', error)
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
