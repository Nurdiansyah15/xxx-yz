import type {
  ApiResponse,
  Pagination,
  RawUser,
  User,
  UserFilter,
  UserPayload,
} from "@/types";
import { toUserRawPayload, userMapper } from "~/utils/mappers/user.mappers";

export const useUserStore = defineStore("user", () => {
  const users = ref<User[]>([]);
  const loading = ref(false);

  const filter = reactive<UserFilter>({
    role_id: undefined,
    work_place_id: undefined,
    is_user_active: undefined,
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

  const endpoint = "/api/v1/master/users";

  const getUsers = async (): Promise<void> => {
    const api = useApi();
    // const toast = useToast()
    loading.value = true;

    try {
      const mappedFilter: Record<string, unknown> = { ...filter };

      if (mappedFilter.is_user_active === "Active") {
        mappedFilter.is_user_active = true;
      } else if (mappedFilter.is_user_active === "Inactive") {
        mappedFilter.is_user_active = false;
      } else if (
        mappedFilter.is_user_active !== undefined &&
        mappedFilter.is_user_active !== ""
      ) {
        throw new Error(
          `Invalid is_user_active value: ${mappedFilter.is_user_active}`
        );
      }

      const params = {
        ...cleanFilter(mappedFilter),
        limit: pagination.perPage,
        page: pagination.page,
      };

      const res = await api.get<ApiResponse<RawUser[]>>(endpoint, params);
      users.value = res.data.map(userMapper);
      Object.assign(pagination, res.meta);
    } catch (err) {
      // toast.error('Gagal', 'Tidak bisa mengambil data user.')
      console.log(err);
    } finally {
      loading.value = false;
    }
  };

  const fetchUserById = async (id: number): Promise<User> => {
    const api = useApi();
    const res = await api.get<ApiResponse<RawUser>>(`${endpoint}/${id}`);
    return userMapper(res.data);
  };

  const createUser = async (payload: UserPayload): Promise<void> => {
    const api = useApi();
    const toast = useToast();
    try {
      await api.post(endpoint, {
        data: toUserRawPayload(payload),
        isMultipart: false,
      });
      toast.success("Berhasil", "User berhasil dibuat.");
      await getUsers();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa membuat user ." + err);
      throw err;
    }
  };
  const getUsersPdf = async (): Promise<void> => {
    const api = useApi();
    const toast = useToast();

    try {
      const res = await api.get<ApiResponse<{ file_path: string }>>(
        `${endpoint}/pdf`
      );
      const fileUrl = res.data?.file_path;
      if (!fileUrl) throw new Error("File path tidak ditemukan");

      // Ambil file sebagai blob
      const response = await fetch(fileUrl);
      const blob = await response.blob();

      // Buat elemen a untuk download
      const link = document.createElement("a");
      const url = window.URL.createObjectURL(blob);
      link.href = url;

      // Opsional: kasih nama file
      link.download = "users.pdf";

      // Trigger download
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success("Berhasil", "File berhasil diunduh");
    } catch (err) {
      toast.error("Gagal", "Tidak bisa mengunduh file.");
      throw err;
    }
  };

  const getUserExcel = async (): Promise<void> => {
    const api = useApi();
    const toast = useToast();
    try {
      await api.download(`${endpoint}/excel`);
      toast.success("Berhasil", "User berhasil dibuat.");
      await getUsers();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa membuat user ." + err);
      throw err;
    }
  };

  const updateUser = async (
    id: number,
    payload: UserPayload
  ): Promise<void> => {
    const api = useApi();
    const toast = useToast();
    try {
      await api.put(`${endpoint}/${id}`, { data: toUserRawPayload(payload) });
      toast.success("Berhasil", "User berhasil diperbarui.");
      await getUsers();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa memperbarui user.");
      throw err;
    }
  };

  const deleteUser = async (id: number): Promise<void> => {
    const api = useApi();
    const toast = useToast();
    try {
      await api.del(`${endpoint}/${id}`);
      toast.success("Berhasil", "User berhasil dihapus.");
      await getUsers();
    } catch (err) {
      toast.error("Gagal", "Tidak bisa menghapus user.");
      throw err;
    }
  };

  return {
    users,
    loading,
    filter,
    pagination,
    getUsers,
    fetchUserById,
    createUser,
    updateUser,
    deleteUser,
    getUsersPdf,
    getUserExcel,
  };
});
