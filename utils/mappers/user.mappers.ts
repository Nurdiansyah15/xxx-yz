import type { RawUser, User, UserPayload } from '@/types/master/user.types'
import { commonCodeMapper } from './common-code.mappers'
import { roleMapper } from './role.mappers'

export const userMapper = (raw: RawUser): User => ({

  id: raw.user_id,
  name: raw.user_name,
  username: raw.user_name, // karena username tidak ada field khusus
  email: raw.user_email,
  role: roleMapper(raw?.user_role || raw?.role),
  registrationDate: formatDate(raw.created_at),
  expirationDate: formatDate(raw.user_expiration_date),
  workplace: raw?.user_work_place || raw?.work_place
    ? commonCodeMapper(raw?.user_work_place || raw?.work_place)
    : undefined,
  isActive: raw.is_user_active,
  photo: raw.user_photo,
})

export const toUserRawPayload = (user: UserPayload): Record<string, unknown> => ({
  is_user_active: user.isActive,
  role_id: user.roleId,
  user_email: user.email,
  user_expiration_date: user.expirationDate,
  user_name: user.name,
  user_username: user.username,
  user_password: user.password,
  user_photo: user.photo,
  work_place_id: user.workplaceId,
})
