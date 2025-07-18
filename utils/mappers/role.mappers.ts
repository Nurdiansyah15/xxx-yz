import type { RawRole, Role } from '@/types/master/role.types'

export const roleMapper = (raw: RawRole): Role => ({
  id: raw.role_id,
  name: raw.role_name,
  level: raw.role_level,
  isAdmin: raw.is_role_admin,
  isActive: raw.is_role_active,
})
