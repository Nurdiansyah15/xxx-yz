import type { Pagination } from '../api.types'

export interface RawUser {
  user_id: number
  user_name: string
  user_email: string
  user_role: string
  created_at: string
  user_expiration_date: string
  user_work_place: string
  is_user_active: boolean
  user_photo: string
}

export interface User {
  id: number
  name: string
  username: string
  email: string
  role: string
  registrationDate: string
  expirationDate: string | null
  workplace: string
  isActive: boolean
  photo?: string | null
}

export interface UserPayload extends Record<string, unknown> {
  name: string
  username: string
  email: string
  password: string
  password_confirmation: string
  role: string
  workplace?: string
  registration_date?: string
  expiration_date?: string
  is_active: boolean
  avatar?: File | null
  avatar_preview?: string
}

// export interface UpdateUserPayload {
//   name?: string
//   email?: string
//   password?: string
//   role?: string
//   photo?: File | null
// }

export interface UserFilter {
  role_id?: number
  workplace_id?: number
  status?: boolean
  search?: string
}
export interface UserQueryParams extends UserFilter, Pick<Pagination, 'page' | 'perPage'> {}
