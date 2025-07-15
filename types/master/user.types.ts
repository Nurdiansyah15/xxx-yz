import type { Pagination } from '../api.types'

export interface User {
  id: number
  name: string
  username: string
  email: string
  role: string
  registration_date: string
  expiration_date: string
  workplace: string
  is_active: boolean
  photo?: string
}
export interface UserPayload {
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
export const dummyUsers: User[] = [
  {
    id: 1,
    name: 'Andi Pratama',
    username: 'andip',
    email: 'andi@example.com',
    role: 'admin',
    registration_date: '2025-01-01',
    expiration_date: '2026-01-01',
    workplace: 'PT Sumber Makmur',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=Andi+Pratama'
  },
  {
    id: 2,
    name: 'Siti Rahmawati',
    username: 'sitir',
    email: 'siti@example.com',
    role: 'user',
    registration_date: '2025-02-10',
    expiration_date: '2026-02-10',
    workplace: 'CV Maju Jaya',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=Siti+Rahmawati'
  },
  {
    id: 3,
    name: 'Budi Santoso',
    username: 'budis',
    email: 'budi@example.com',
    role: 'manager',
    registration_date: '2025-03-15',
    expiration_date: '2026-03-15',
    workplace: 'PT Mitra Sejahtera',
    is_active: false,
    photo: 'https://ui-avatars.com/api/?name=Budi+Santoso'
  },
  {
    id: 4,
    name: 'Dewi Lestari',
    username: 'dewil',
    email: 'dewi@example.com',
    role: 'user',
    registration_date: '2025-04-01',
    expiration_date: '2026-04-01',
    workplace: 'CV Berkah Abadi',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=Dewi+Lestari'
  },
  {
    id: 5,
    name: 'Rudi Hartono',
    username: 'rudih',
    email: 'rudi@example.com',
    role: 'admin',
    registration_date: '2025-05-20',
    expiration_date: '2026-05-20',
    workplace: 'PT Nusantara Mandiri',
    is_active: false,
    photo: 'https://ui-avatars.com/api/?name=Rudi+Hartono'
  },
  {
    id: 6,
    name: 'Nina Kartika',
    username: 'ninak',
    email: 'nina@example.com',
    role: 'user',
    registration_date: '2025-06-05',
    expiration_date: '2026-06-05',
    workplace: 'CV Teknologi Global',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=Nina+Kartika'
  },
  {
    id: 7,
    name: 'Tono Supriyadi',
    username: 'tonos',
    email: 'tono@example.com',
    role: 'user',
    registration_date: '2025-07-01',
    expiration_date: '2026-07-01',
    workplace: 'PT Agro Lestari',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=Tono+Supriyadi'
  },
  {
    id: 8,
    name: 'Eka Saputra',
    username: 'ekas',
    email: 'eka@example.com',
    role: 'manager',
    registration_date: '2025-07-08',
    expiration_date: '2026-07-08',
    workplace: 'CV Jaya Teknik',
    is_active: false,
    photo: 'https://ui-avatars.com/api/?name=Eka+Saputra'
  },
  {
    id: 9,
    name: 'Lina Marlina',
    username: 'linam',
    email: 'lina@example.com',
    role: 'user',
    registration_date: '2025-07-12',
    expiration_date: '2026-07-12',
    workplace: 'PT Mega Karya',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=Lina+Marlina'
  },
  {
    id: 10,
    name: 'Agus Wijaya',
    username: 'agusw',
    email: 'agus@example.com',
    role: 'admin',
    registration_date: '2025-07-14',
    expiration_date: '2026-07-14',
    workplace: 'CV Sinar Terang',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=Agus+Wijaya'
  }
]
