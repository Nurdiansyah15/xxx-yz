import { useApi } from "@/composables/useApi";
import { useToast } from "@/composables/useToast";
import type {
    ApiResponse,
    CreateUserPayload,
    Pagination,
    User,
    UserFilter,
    UserQueryParams,
} from "@/types";
import { cleanFilter } from "@/utils/filter";
import { defineStore } from "pinia";

export const useUserStore = defineStore("user", {
  state: () => ({
    users: [] as User[],
    filter: {
      roleId: undefined,
      workPlaceId: undefined,
      isActive: undefined,
      search: "",
    } as UserFilter,
    loading: false,
    pagination: {
      page: 1,
      perPage: 10,
      total: 0,
      lastPage: 0,
      from: 0,
      to: 0,
    } as Pagination,
  }),

  actions: {
    async fetchUsers() {
      const api = useApi();
      const toast = useToast();
      this.loading = true;

      try {
        const params: UserQueryParams = {
          ...cleanFilter(this.filter),
          page: this.pagination.page,
          perPage: this.pagination.perPage,
        };

        const res = await api.get<ApiResponse<User[]>>("/users", params);

        this.users = res.data;
        this.pagination = {
          ...this.pagination,
          ...res.meta.pagination,
        };
      } catch (err) {
        toast.error("Gagal", "Tidak bisa mengambil data user.");
        console.error(err);

        // Optional fallback dummy (hapus kalau udah pakai API)
        this.users = [
          {
            id: 1,
            name: "Nande Prasetya",
            username: "nande",
            email: "nande@example.com",
            role: "admin",
            registration_date: "2024-01-01",
            expiration_date: "2025-01-01",
            workplace: "KBN",
            is_active: true,
            photo: "https://i.pravatar.cc/100?u=nande",
          },
          {
            id: 2,
            name: "Saa",
            username: "saa",
            email: "saa@example.com",
            role: "user",
            registration_date: "2023-05-20",
            expiration_date: "2024-05-20",
            workplace: "Curug",
            is_active: false,
            photo: "https://i.pravatar.cc/100?u=saa",
          },
        ];
      } finally {
        this.loading = false;
      }
    },

    async fetchUserById(id: number): Promise<User> {
      const api = useApi();
      const res = await api.get<ApiResponse<User>>(`/users/${id}`);
      return res.data;
    },

    async createUser(payload: CreateUserPayload): Promise<void> {
      const api = useApi();
      const toast = useToast();

      try {
        await api.post("/users", {
          data: payload,
          isMultipart: true,
        });
        toast.success("Berhasil", "User berhasil dibuat.");
        await this.fetchUsers();
      } catch (err) {
        toast.error("Gagal", "Tidak bisa membuat user.");
        throw err;
      }
    },

    async updateUser(id: number, payload: CreateUserPayload): Promise<void> {
      const api = useApi();
      const toast = useToast();

      try {
        await api.put(`/users/${id}`, {
          data: payload,
          isMultipart: true,
        });
        toast.success("Berhasil", "User berhasil diperbarui.");
        await this.fetchUsers();
      } catch (err) {
        toast.error("Gagal", "Tidak bisa memperbarui user.");
        throw err;
      }
    },

    async deleteUser(id: number) {
      const api = useApi();
      const toast = useToast();
      try {
        await api.del(`/users/${id}`);
        toast.success("Berhasil", "User berhasil dihapus.");
        await this.fetchUsers();
      } catch (err) {
        toast.error("Gagal", "Tidak bisa menghapus user.");
        throw err;
      }
    },
  },
});
