import { useApi } from "@/composables/useApi";
import { useToast } from "@/composables/useToast";
import {
  dummyExchangeRates,
  type ApiResponse,
  type ExchangeRate,
  type ExchangeRateFilter,
  type ExchangeRatePayload,
  type ExchangeRateQueryParams,
  type Pagination,
} from "@/types";
import { cleanFilter } from "@/utils/filter";
import { ref } from "vue";

export const useExchangeRateStore = defineStore("exchange-rate", () => {
  const api = useApi();
  const toast = useToast();

  const exchangeRates = ref<ExchangeRate[]>([]);
  const loading = ref(false);

  const filter = reactive<ExchangeRateFilter>({
    search: "",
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

  const fetchExchangeRates = async () => {
    loading.value = true;
    try {
      const params: ExchangeRateQueryParams = {
        ...cleanFilter(filter),
        page: pagination.page,
        perPage: pagination.perPage,
      };

      const res = await api.get<ApiResponse<ExchangeRate[]>>(
        "/exchange-rates",
        params,
      );

      exchangeRates.value = res.data;
      Object.assign(pagination, res.meta);
    } catch (err) {
      exchangeRates.value = dummyExchangeRates;
      toast.error("Gagal", "Gagal memuat data exchange rate");
      console.error(err);
    } finally {
      loading.value = false;
    }
  };

  const createExchangeRate = async (payload: ExchangeRatePayload) => {
    try {
      await api.post("/exchange-rates", {data: payload});
      toast.success("Berhasil", "Exchange rate berhasil ditambahkan");
      await fetchExchangeRates();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa membuat exchange rate");
      throw err;
    }
  };

  const fetchExchangeRateById = async (id: number): Promise<ExchangeRate> => {
    try {
      return await api.get(`/exchange-rates/${id}`);
    } catch (err) {
      console.error("Gagal mengambil detail exchange rate:", err);
      throw err;
    }
  };

  const updateExchangeRate = async (
    id: number,
    payload: ExchangeRatePayload,
  ) => {
    try {
      await api.put(`/exchange-rates/${id}`, {data: payload});
      toast.success("Berhasil", "Exchange rate berhasil diperbarui");
      await fetchExchangeRates();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa memperbarui exchange rate");
      throw err;
    }
  };
  const getExchangeRateById = async (id: number): Promise<ExchangeRate> => {
    try {
      const res = await api.get<ApiResponse<ExchangeRate>>(
        `/exchange-rates/${id}`,
      );
      return res.data;
    } catch (err) {
      console.error("Gagal mengambil detail exchange rate:", err);
      throw err;
    }
  };

  const deleteExchangeRate = async (id: number) => {
    try {
      await api.del(`/exchange-rates/${id}`);
      toast.success("Berhasil", "Exchange rate berhasil dihapus");
      await fetchExchangeRates();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa menghapus exchange rate");
      throw err;
    }
  };

  return {
    exchangeRates,
    loading,
    filter,
    pagination,
    fetchExchangeRates,
    createExchangeRate,
    fetchExchangeRateById,
    updateExchangeRate,
    deleteExchangeRate,
    getExchangeRateById,
  };
});
