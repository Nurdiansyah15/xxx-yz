import type { Role, RawRole } from '@/types/master/role.types'

export const roleMapper = (raw: RawRole): Role => ({
  role_id: raw.role_id,
  role_name: raw.role_name,
  role_level: raw.role_level,
  is_role_admin: raw.is_role_admin,
  is_role_active: raw.is_role_active,
})
