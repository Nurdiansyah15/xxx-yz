export interface UserPermission {
  module: string
  create: boolean
  read: boolean
  update: boolean
  delete: boolean
  print: boolean
}

export interface Profile {
  user_id: number
  user_name: string
  user_email: string
  user_role: string
  user_photo?: string | null
  user_work_place?: string
  user_permissions?: UserPermission[]
}

export interface LoginResponse {
  token: string
  user: Profile
}


export interface User {
  id: number;
  name: string;
  email: string;
  role?: string;
}