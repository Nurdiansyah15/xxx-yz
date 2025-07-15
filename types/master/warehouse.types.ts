import type { Pagination } from "../api.types";

export interface Warehouse {
  id: number;
  name: string;
  workplace: string;
  useEximReport: boolean;
  is_active: boolean;
}

export interface WarehousePayload {
  name: string;
  workplace: string;
  useEximReport: boolean;
  is_active: boolean;
}

export interface WarehouseFilter {
  workplace?: number;
  search?: string;
  status?: boolean;
}

export interface WarehouseQueryParams
  extends WarehouseFilter,
    Pick<Pagination, "page" | "perPage"> {}
export const dummyWarehouses: Warehouse[] = [
  {
    id: 1,
    name: 'Gudang Utama A',
    workplace: 'CURUG',
    useEximReport: true,
    is_active: true,
  },
  {
    id: 2,
    name: 'Gudang Sentral B',
    workplace: 'KBN',
    useEximReport: false,
    is_active: true,
  },
  {
    id: 3,
    name: 'Gudang Logistik C',
    workplace: 'CURUG',
    useEximReport: true,
    is_active: false,
  },
  {
    id: 4,
    name: 'Gudang Ekspor D',
    workplace: 'KBN',
    useEximReport: true,
    is_active: true,
  },
  {
    id: 5,
    name: 'Gudang Impor E',
    workplace: 'CURUG',
    useEximReport: true,
    is_active: true,
  },
  {
    id: 6,
    name: 'Gudang Transit F',
    workplace: 'KBN',
    useEximReport: false,
    is_active: false,
  },
  {
    id: 7,
    name: 'Gudang Pendingin G',
    workplace: 'CURUG',
    useEximReport: false,
    is_active: true,
  },
  {
    id: 8,
    name: 'Gudang Darurat H',
    workplace: 'KBN',
    useEximReport: false,
    is_active: false,
  },
  {
    id: 9,
    name: 'Gudang Cabang I',
    workplace: 'CURUG',
    useEximReport: true,
    is_active: true,
  },
  {
    id: 10,
    name: 'Gudang Support J',
    workplace: 'KBN',
    useEximReport: false,
    is_active: true,
  },
]
