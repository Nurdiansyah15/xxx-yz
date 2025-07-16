import type { User, RawUser } from '@/types/master/user.types'

export const userMapper = (raw: RawUser): User => ({
  id: raw.user_id,
  name: raw.user_name,
  username: raw.user_name, // karena username tidak ada field khusus
  email: raw.user_email,
  role: raw.user_role,
  registrationDate: formatDate(raw.created_at),
  expirationDate: formatDate(raw.user_expiration_date),
  workplace: raw.user_work_place,
  isActive: raw.is_user_active,
  photo: raw.user_photo,
})
