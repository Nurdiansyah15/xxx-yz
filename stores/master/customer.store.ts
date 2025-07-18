import type {
  ApiResponse,
  Customer,
  CustomerFilter,
  CustomerPayload,
  Pagination,
  RawCustomer,
} from "@/types";
import { dummyCustomers } from "@/types";
import {
  customerMapper,
  toRawPayloadCustomer,
} from "~/utils/mappers/customer.mappers";

export const useCustomerStore = defineStore("customer", () => {
  const customers = ref<Customer[]>([]);
  const loading = ref(false);
  const filter = reactive<CustomerFilter>({
    search: "",
  });
  const pagination = reactive<Pagination>({
    page: 1,
    perPage: 10,
    total: 0,
    lastPage: 0,
    from: 0,
    to: 0,
  });
  const endpoint = "/api/v1/master/customers";
  const fetchCustomerById = async (id: number): Promise<Customer> => {
    const api = useApi();
    const res = await api.get<ApiResponse<RawCustomer>>(`${endpoint}/${id}`);
    return customerMapper(res.data);
  };
  const getCustomers = async () => {
    const api = useApi();
    const toast = useToast();
    loading.value = true;
    try {
      const params: Record<string, any> = {
        ...cleanFilter(filter),
        page: pagination.page,
        limit: pagination.perPage,
      };
      const res = await api.get<ApiResponse<RawCustomer[]>>(endpoint, params);
      customers.value = res.data.map(customerMapper);
      Object.assign(pagination, res.meta);
    } catch (err) {
      customers.value = dummyCustomers;
      // toast.error('Gagal', 'Tidak bisa mengambil data customer.' + err.message)
      console.log(err);
    } finally {
      loading.value = false;
    }
  };
  const createCustomer = async (payload: CustomerPayload): Promise<void> => {
    loading.value = true;
    const api = useApi();
    const toast = useToast();
    try {
      await api.post(endpoint, {data: toRawPayloadCustomer(payload)});
      toast.success("Berhasil", "Customer berhasil dibuat.");
      await getCustomers();
    } catch (err: any) {
      toast.error("Gagal", err.message || "Tidak bisa membuat customer.");
      throw err;
    } finally {
      loading.value = false;
    }
  };
  const updateCustomer = async (
    id: number,
    payload: CustomerPayload,
  ): Promise<void> => {
    const api = useApi();
    const toast = useToast();
    try {
      await api.put(`${endpoint}/${id}`, {data: toRawPayloadCustomer(payload)});
      toast.success("Berhasil", "Customer berhasil diperbarui.");
      await getCustomers();
    } catch (err: any) {
      toast.error("Gagal", err.message || "Tidak bisa memperbarui customer.");
      throw err;
    }
  };
  const deleteCustomer = async (id: number): Promise<void> => {
    const api = useApi();
    const toast = useToast();
    try {
      await api.del(`${endpoint}/${id}`);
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
    fetchCustomerById,
  };
});
