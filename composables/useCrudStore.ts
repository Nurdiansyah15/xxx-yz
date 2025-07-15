// composables/useCrudStore.ts
import { useApi } from "@/composables/useApi";
import { useToast } from "@/composables/useToast";
import { cleanFilter } from "@/utils/filter";
import { reactive, ref } from "vue";

export function createCrudStore<TData, TPayload, TFilter extends object, TParams extends object>(
  resourcePath: string,
  resourceName = "data"
) {
  const api = useApi();
  const toast = useToast();

  const items = ref<TData[]>([]);
  const loading = ref(false);

  const filter = reactive<TFilter>({} as TFilter);

  const pagination = reactive({
    page: 1,
    perPage: 10,
    total: 0,
    lastPage: 0,
    from: 0,
    to: 0,
  });

  const fetchAll = async () => {
    loading.value = true;
    try {
      const params: TParams = {
        ...cleanFilter(filter as Record<string, unknown>),
        page: pagination.page,
        perPage: pagination.perPage,
      } as TParams;

      const res = await api.get(`/` + resourcePath, params);
      items.value = res.data;
      Object.assign(pagination, res.meta);
    } catch (err) {
      toast.error("Gagal", `Gagal memuat ${resourceName}`);
      console.error(err);
    } finally {
      loading.value = false;
    }
  };

  const createItem = async (payload: TPayload) => {
    try {
      await api.post(`/${resourcePath}`, { data: payload });
      toast.success("Berhasil", `${resourceName} berhasil ditambahkan`);
      await fetchAll();
    } catch (err) {
      toast.error("Gagal", `Tidak bisa membuat ${resourceName}`);
      throw err;
    }
  };

  const getItemById = async (id: number): Promise<TData> => {
    try {
      const res = await api.get(`/${resourcePath}/${id}`);
      return res.data;
    } catch (err) {
      toast.error("Gagal", `Gagal mengambil detail ${resourceName}`);
      throw err;
    }
  };

  const updateItem = async (id: number, payload: TPayload) => {
    try {
      await api.put(`/${resourcePath}/${id}`, { data: payload });
      toast.success("Berhasil", `${resourceName} berhasil diperbarui`);
      await fetchAll();
    } catch (err) {
      toast.error("Gagal", `Tidak bisa memperbarui ${resourceName}`);
      throw err;
    }
  };

  const deleteItem = async (id: number) => {
    try {
      await api.del(`/${resourcePath}/${id}`);
      toast.success("Berhasil", `${resourceName} berhasil dihapus`);
      await fetchAll();
    } catch (err) {
      toast.error("Gagal", `Tidak bisa menghapus ${resourceName}`);
      throw err;
    }
  };

  return {
    items,
    loading,
    filter,
    pagination,
    fetchAll,
    createItem,
    getItemById,
    updateItem,
    deleteItem,
  };
}
