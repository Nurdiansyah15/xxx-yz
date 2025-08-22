import type { Pagination } from '../api.types'
import type { CommonCode, RawCommonCode } from './common-code.types'
import type { RawRole, Role } from './role.types'

export interface RawUser {
  user_id: number
  user_name: string
  user_email: string
  user_role: RawRole
  created_at: string
  user_expiration_date: string
  user_work_place?: RawCommonCode
  is_user_active: boolean
  user_photo: string
}

export interface User {
  id: number
  name: string
  username: string
  email: string
  role?: Role
  registrationDate: string
  expirationDate: string | null
  workplace?: CommonCode
  isActive: boolean
  photo?: string | null
}

export interface UserPayload {
  name: string
  username: string
  email: string
  password: string
  passwordConfirmation: string
  roleId?: number
  workplaceId?: number
  registrationDate?: string
  expirationDate?: string
  isActive: boolean
  avatar?: string | null
  photo?: File | null
}

// export interface UpdateUserPayload {
//   name?: string
//   email?: string
//   password?: string
//   role?: string
//   photo?: File | null
// }

export interface UserFilter {
  role_id?: number;
  work_place_id?: number;
  is_user_active?: boolean;
  search?: string;
}
export interface UserQueryParams extends UserFilter, Pick<Pagination, 'page' | 'perPage'> {}
