import { useApi } from "@/composables/useApi";
import { useToast } from "@/composables/useToast";
import {
  dummyWarehouses,
  type ApiResponse,
  type Pagination,
  type Warehouse,
  type WarehouseFilter,
  type WarehousePayload,
  type WarehouseQueryParams,
} from "@/types";
import { cleanFilter } from "@/utils/filter";
import { defineStore } from "pinia";
import { reactive, ref } from "vue";

export const useWarehouseStore = defineStore("warehouse", () => {
  const api = useApi();
  const toast = useToast();

  const warehouses = ref<Warehouse[]>([]);
  const loading = ref(false);

  const filter = reactive<WarehouseFilter>({
    search: "",
    workplace: undefined,
    status: undefined,
  });

  const pagination = reactive<Pagination>({
    page: 1,
    perPage: 10,
    total: 0,
    lastPage: 0,
    from: 0,
    to: 0,
  });

  const fetchWarehouses = async () => {
    loading.value = true;
    try {
      const params: WarehouseQueryParams = {
        ...cleanFilter(filter),
        page: pagination.page,
        perPage: pagination.perPage,
      };

      const res = await api.get<ApiResponse<Warehouse[]>>(
        "/warehouses",
        params,
      );

      warehouses.value = res.data;
      Object.assign(pagination, res.meta);
    } catch (err) {
      warehouses.value = dummyWarehouses;
      toast.error("Gagal", "Gagal memuat data gudang");
      console.error(err);
    } finally {
      loading.value = false;
    }
  };

  const createWarehouse = async (payload: WarehousePayload) => {
    try {
      await api.post("/warehouses", { data: payload });
      toast.success("Berhasil", "Gudang berhasil ditambahkan");
      await fetchWarehouses();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa membuat gudang");
      throw err;
    }
  };

  

  const fetchWarehouseById = async (id: number): Promise<Warehouse> => {
    try {
      const res = await api.get<ApiResponse<Warehouse>>(`/warehouses/${id}`);
      return res.data;
    } catch (err) {
      console.error("Gagal mengambil detail gudang:", err);
      throw err;
    }
  };

  const updateWarehouse = async (id: number, payload: WarehousePayload) => {
    try {
      await api.put(`/warehouses/${id}`, { data: payload });
      toast.success("Berhasil", "Gudang berhasil diperbarui");
      await fetchWarehouses();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa memperbarui gudang");
      throw err;
    }
  };

  const deleteWarehouse = async (id: number) => {
    try {
      await api.del(`/warehouses/${id}`);
      toast.success("Berhasil", "Gudang berhasil dihapus");
      await fetchWarehouses();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa menghapus gudang");
      throw err;
    }
  };

  return {
    warehouses,
    loading,
    filter,
    pagination,
    fetchWarehouses,
    createWarehouse,
    fetchWarehouseById,
    updateWarehouse,
    deleteWarehouse,
  };
});
