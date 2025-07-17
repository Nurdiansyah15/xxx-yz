import { useAuthStore } from '~/stores/auth/auth.store'
import type { UserPermission } from '~/types/auth/auth.types'

export function useAcl() {
  const auth = useAuthStore()
  const hasRole = (roles: string | string[]): boolean => {
    if (!auth.user) return false
    const role = auth.user.user_role
    return Array.isArray(roles) ? roles.includes(role) : role === roles
  }
  const hasPermission = (
    module: string,
    action: keyof UserPermission = 'read',
  ): boolean => {
    if (!auth.user) return false
    const found = auth.user.user_permissions?.find(p => p.module === module)
    return !!found?.[action]
  }
  return {
    hasRole,
    hasPermission,
  }
}
