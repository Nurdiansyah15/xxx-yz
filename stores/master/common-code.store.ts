import {
  commonCodeMapper,
  toCommonCodePayload,
} from "@/utils/mappers/common-code.mappers";
import type { ApiResponse } from "~/types";
import type {
  CommonCode,
  CommonCodeFilter,
  CommonCodePayload,
  CommonCodeResponse,
} from "~/types/master/common-code.types";

export const useCommonCodeStore = defineStore("commonCode", () => {
  const api = useApi();
  const toast = useToast();

  const codes = ref<CommonCode[]>([]);
  const loading = ref(false);

  const filter = reactive<CommonCodeFilter>({
    common_code_name: undefined,
    global: undefined,
    is_common_code_active: undefined,
    common_category_id: undefined,
    common_category_code: undefined,
    limit: 10,
    page: 1,
    sort_by: "common_code_name",
    sort_type: "asc",
  });
  const endpoint = "/api/v1/master/common-codes";

  const getCommonCodes = async (): Promise<void> => {
    loading.value = true;
    try {
      const res = await api.get<ApiResponse<CommonCode[]>>(endpoint, filter);
      codes.value = res.data.map(commonCodeMapper);
    } catch (error) {
      console.error("Failed to fetch common codes:", error);
    } finally {
      loading.value = false;
    }
  };

  const getCommonCodeById = async (id: number): Promise<CommonCode> => {
    const res = await api.get<ApiResponse<CommonCode>>(`${endpoint}/${id}`);
    return commonCodeMapper(res.data);
  };

  const createCommonCode = async (
    payload: CommonCodePayload
  ): Promise<void> => {
    loading.value = true;
    try {
      const data = toCommonCodePayload(payload);
      await api.post(endpoint, { data });
      toast.success("Berhasil", "Common code berhasil ditambahkan");
    } catch (error) {
      toast.error("Gagal", error?.message || "Gagal menambahkan common code");
      throw error;
    } finally {
      loading.value = false;
    }
  };

  const updateCommonCode = async (id: number, payload: CommonCodePayload) => {
    try {
      const data = toCommonCodePayload(payload);
      await api.put(`${endpoint}/${id}`, { data });
      toast.success("Berhasil", "Common code berhasil diperbarui");
    } catch (error) {
      toast.error("Gagal", "Gagal memperbarui common code");
      throw error;
    }
  };

  const deleteCommonCode = async (id: number) => {
    try {
      await api.del(`${endpoint}/${id}`);
      toast.success("Berhasil", "Common code berhasil dihapus");
      await getCommonCodes();
    } catch (error) {
      toast.error("Gagal", "Gagal menghapus common code");
      throw error;
    }
  };

  const getCommonCodeByName = async (name: string) => {
    loading.value = true;

    const res = await api.get<
      ApiResponse<{ common_code_id: number; common_code_name: string }[]>
    >(endpoint, {
      common_category_code: name,
      limit: 100,
      page: 1,
    });
    console.log(res);

    return res.data;
  };

  const getCommonCodeByCodeName = async (name: string, category: string) => {
    loading.value = true;
    console.log(name, category);

    const res = await api.get<ApiResponse<CommonCodeResponse[]>>(endpoint, {
      common_code_name: name,
      common_category_code: category,
      limit: 100,
      page: 1,
    });
    console.log(res);

    return res.data;
  };

  const resetStore = () => {
    codes.value = [];
    loading.value = false;
    filter.page = 1;
  };

  return {
    codes,
    loading,
    filter,
    getCommonCodeByCodeName,
    getCommonCodes,
    getCommonCodeById,
    createCommonCode,
    updateCommonCode,
    deleteCommonCode,
    resetStore,
    getCommonCodeByName,
  };
});
