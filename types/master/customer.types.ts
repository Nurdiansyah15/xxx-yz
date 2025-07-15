import type { Pagination } from ".."

export interface Customer {
  id: number
  name: string
  short_name: string
  email: string
  phone_1: string
  phone_2: string
  address: string
  city: string
  company_name: string
  npwp: string
  pic_name: string
  pic_phone: string
  pic_mail: string
  is_active: boolean
  photo: string
  created_at: string
  updated_at: string
}
export interface CustomerPayload {
  name: string
  short_name: string
  email: string
  phone_1: string
  phone_2: string
  address: string
  city: string
  company_name: string
  npwp: string
  pic_name: string
  pic_phone: string
  pic_mail: string
  is_active: boolean
  photo?: File | string // jika pakai upload file
}

export interface CustomerFilter{
    search?: string
    status?: boolean
    customer_type?: number
}
export interface CustomerQueryParams extends CustomerFilter, Pick<Pagination, 'page' | 'perPage'> {}
export const dummyCustomers: Customer[] = [
  {
    id: 1,
    name: 'PT Sumber Makmur',
    short_name: 'Sumber',
    email: 'sumber@example.com',
    phone_1: '081234567890',
    phone_2: '02187654321',
    address: 'Jl. Raya Industri No. 123, Bekasi',
    city: 'Bekasi',
    company_name: 'PT Sumber Makmur',
    npwp: '01.234.567.8-901.000',
    pic_name: 'Budi Santoso',
    pic_phone: '081234567891',
    pic_mail: 'budi.s@example.com',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=PT+Sumber+Makmur',
    created_at: '2025-01-01T10:00:00Z',
    updated_at: '2025-01-01T10:00:00Z',
  },
  {
    id: 2,
    name: 'CV Maju Jaya',
    short_name: 'MajuJaya',
    email: 'majujaya@example.com',
    phone_1: '081122334455',
    phone_2: '02199887766',
    address: 'Jl. Cempaka Putih No. 45, Jakarta Pusat',
    city: 'Jakarta',
    company_name: 'CV Maju Jaya',
    npwp: '02.345.678.9-012.000',
    pic_name: 'Siti Lestari',
    pic_phone: '081133344455',
    pic_mail: 'siti.l@example.com',
    is_active: false,
    photo: 'https://ui-avatars.com/api/?name=CV+Maju+Jaya',
    created_at: '2025-02-15T09:30:00Z',
    updated_at: '2025-02-16T11:00:00Z',
  },
  {
    id: 3,
    name: 'PT Mitra Sejahtera',
    short_name: 'Mitra',
    email: 'mitra@example.com',
    phone_1: '081298765432',
    phone_2: '02155667788',
    address: 'Jl. Merdeka No. 10, Bandung',
    city: 'Bandung',
    company_name: 'PT Mitra Sejahtera',
    npwp: '03.456.789.0-123.000',
    pic_name: 'Ahmad Fauzi',
    pic_phone: '081298765433',
    pic_mail: 'ahmad.f@example.com',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=PT+Mitra+Sejahtera',
    created_at: '2025-03-05T08:15:00Z',
    updated_at: '2025-03-05T08:15:00Z',
  },
  {
    id: 4,
    name: 'CV Berkah Abadi',
    short_name: 'Berkah',
    email: 'berkah@example.com',
    phone_1: '081344556677',
    phone_2: '02133445566',
    address: 'Jl. Mangga Dua No. 20, Surabaya',
    city: 'Surabaya',
    company_name: 'CV Berkah Abadi',
    npwp: '04.567.890.1-234.000',
    pic_name: 'Dewi Anggraini',
    pic_phone: '081344556688',
    pic_mail: 'dewi.a@example.com',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=CV+Berkah+Abadi',
    created_at: '2025-04-10T12:45:00Z',
    updated_at: '2025-04-10T12:45:00Z',
  },
  {
    id: 5,
    name: 'PT Nusantara Mandiri',
    short_name: 'Nusantara',
    email: 'nusantara@example.com',
    phone_1: '081366677788',
    phone_2: '02144332211',
    address: 'Jl. Asia Afrika No. 5, Medan',
    city: 'Medan',
    company_name: 'PT Nusantara Mandiri',
    npwp: '05.678.901.2-345.000',
    pic_name: 'Rudi Hartono',
    pic_phone: '081366677799',
    pic_mail: 'rudi.h@example.com',
    is_active: false,
    photo: 'https://ui-avatars.com/api/?name=PT+Nusantara+Mandiri',
    created_at: '2025-05-01T07:00:00Z',
    updated_at: '2025-05-02T07:00:00Z',
  },
  {
    id: 6,
    name: 'CV Teknologi Global',
    short_name: 'TeknoGlob',
    email: 'teknoglobal@example.com',
    phone_1: '081388899900',
    phone_2: '02166778899',
    address: 'Jl. Teknologi No. 50, Yogyakarta',
    city: 'Yogyakarta',
    company_name: 'CV Teknologi Global',
    npwp: '06.789.012.3-456.000',
    pic_name: 'Nina Kartika',
    pic_phone: '081388899901',
    pic_mail: 'nina.k@example.com',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=CV+Teknologi+Global',
    created_at: '2025-06-10T14:00:00Z',
    updated_at: '2025-06-10T14:00:00Z',
  },
  {
    id: 7,
    name: 'PT Agro Lestari',
    short_name: 'Agro',
    email: 'agro@example.com',
    phone_1: '081300112233',
    phone_2: '02133221100',
    address: 'Jl. Pertanian No. 12, Makassar',
    city: 'Makassar',
    company_name: 'PT Agro Lestari',
    npwp: '07.890.123.4-567.000',
    pic_name: 'Tono Supriyadi',
    pic_phone: '081300112234',
    pic_mail: 'tono.s@example.com',
    is_active: false,
    photo: 'https://ui-avatars.com/api/?name=PT+Agro+Lestari',
    created_at: '2025-07-01T09:00:00Z',
    updated_at: '2025-07-02T10:00:00Z',
  },
  {
    id: 8,
    name: 'CV Jaya Teknik',
    short_name: 'JayaTeknik',
    email: 'jayateknik@example.com',
    phone_1: '081400223344',
    phone_2: '02122110099',
    address: 'Jl. Teknik No. 30, Malang',
    city: 'Malang',
    company_name: 'CV Jaya Teknik',
    npwp: '08.901.234.5-678.000',
    pic_name: 'Eka Saputra',
    pic_phone: '081400223355',
    pic_mail: 'eka.s@example.com',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=CV+Jaya+Teknik',
    created_at: '2025-07-05T11:30:00Z',
    updated_at: '2025-07-05T11:30:00Z',
  },
  {
    id: 9,
    name: 'PT Mega Karya',
    short_name: 'MegaKarya',
    email: 'megakarya@example.com',
    phone_1: '081500334455',
    phone_2: '02111002233',
    address: 'Jl. Mega No. 18, Palembang',
    city: 'Palembang',
    company_name: 'PT Mega Karya',
    npwp: '09.012.345.6-789.000',
    pic_name: 'Lina Marlina',
    pic_phone: '081500334466',
    pic_mail: 'lina.m@example.com',
    is_active: false,
    photo: 'https://ui-avatars.com/api/?name=PT+Mega+Karya',
    created_at: '2025-07-10T08:00:00Z',
    updated_at: '2025-07-11T09:00:00Z',
  },
  {
    id: 10,
    name: 'CV Sinar Terang',
    short_name: 'Sinar',
    email: 'sinar@example.com',
    phone_1: '081611445566',
    phone_2: '02199887700',
    address: 'Jl. Pelita No. 8, Semarang',
    city: 'Semarang',
    company_name: 'CV Sinar Terang',
    npwp: '10.123.456.7-890.000',
    pic_name: 'Agus Wijaya',
    pic_phone: '081611445577',
    pic_mail: 'agus.w@example.com',
    is_active: true,
    photo: 'https://ui-avatars.com/api/?name=CV+Sinar+Terang',
    created_at: '2025-07-12T13:00:00Z',
    updated_at: '2025-07-12T13:00:00Z',
  }
];


