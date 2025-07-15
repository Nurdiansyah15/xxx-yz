import { useApi } from '@/composables/useApi';
import { useToast } from '@/composables/useToast';
import {
    dummyCustomers,
    type ApiResponse,
    type Customer,
    type CustomerFilter,
    type CustomerPayload,
    type CustomerQueryParams,
    type Pagination,
} from "@/types";
import { defineStore } from "pinia";
export const useCustomerStore = defineStore("customer", () => {
  const customers = ref<Customer[]>([]);
  const loading = ref(false);
  const filter = reactive<CustomerFilter>({
    search: "",
    status: undefined,
    customer_type: undefined,
  });
  const pagination = reactive<Pagination>({
    page: 1,
    perPage: 10,
    total: 0,
    lastPage: 0,
    from: 0,
    to: 0,
  });
  const fetchCustomerById = async (id: number): Promise<Customer> => {
    const api = useApi();
    const res = await api.get<ApiResponse<Customer>>(`/customers/${id}`);
    return res.data;
  }
  const getCustomers = async () => {
    const api = useApi();
    const toast = useToast();
    loading.value = true;
    try {
      const params: CustomerQueryParams = {
        ...cleanFilter(filter),
        page: pagination.page,
        perPage: pagination.perPage,
      };
      const res = await api.get<ApiResponse<Customer[]>>("/customers", params);
      customers.value = res.data;
      Object.assign(pagination, res.meta);
    } catch (err) {
        customers.value = dummyCustomers;
      toast.error("Gagal", "Tidak bisa mengambil data customer.");
      console.error(err);
    } finally {
      loading.value = false;
    }
  };
  const createCustomer = async (
    payload: CustomerPayload,
  ): Promise<void> => {
    const api = useApi();
    const toast = useToast();
    try {
      await api.post("/customers", {data: payload, isMultipart: true});
      toast.success("Berhasil", "Customer berhasil dibuat.");
      await getCustomers();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa membuat customer.");
      throw err;
    }
  };
  const updateCustomer = async (
    id: number,
    payload: CustomerPayload,
  ): Promise<void> => {
    const api = useApi();
    const toast = useToast();
    try {
      await api.put(`/customers/${id}`, {data: payload, isMultipart: true});
      toast.success("Berhasil", "Customer berhasil diperbarui.");
      await getCustomers();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa memperbarui customer.");
      throw err;
    }
  };
  const deleteCustomer = async (id: number): Promise<void> => {
    const api = useApi();
    const toast = useToast();
    try {
      await api.del(`/customers/${id}`);
      toast.success("Berhasil", "Customer berhasil dihapus.");
      await getCustomers();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa menghapus customer.");
      throw err;
    }
  };
  return {
    customers,
    loading,
    filter,
    pagination,
    getCustomers,
    createCustomer,
    updateCustomer,
    deleteCustomer,
    fetchCustomerById
  };
});
