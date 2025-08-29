import type { ApiResponse } from "~/types";
import type {
  Material,
  MaterialParam,
  MaterialPayload,
  Materials,
} from "~/types/master/material.types";

export const useMaterialStore = defineStore("material", () => {
  const api = useApi();
  const toast = useToast();
  const loading = ref(false);
  const endpoint = "/api/v1/master/items";
  const materials = ref<Materials>({
    status: "success",
    status_code: 200,
    message: "success",
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const material = ref<Material>({
    item_id: 0,
    category_id: 0,
    item_category: {
      common_code_id: 0,
      common_category_id: 0,
      common_code_name: "",
      common_code_sort: "",
      common_code_desc: "",
      common_code_string_value_1: "",
      common_code_string_value_2: "",
      common_code_string_value_3: "",
      common_code_number_value_1: "",
      common_code_number_value_2: "",
      common_code_number_value_3: "",
      is_common_code_active: true,
    },
    type_id: 0,
    item_type: {
      common_code_id: 0,
      common_category_id: 0,
      common_code_name: "",
      common_code_sort: 0,
      common_code_desc: "",
      common_code_string_value_1: "",
      common_code_string_value_2: "",
      common_code_string_value_3: "",
      common_code_number_value_1: 0,
      common_code_number_value_2: 0,
      common_code_number_value_3: 0,
      is_common_code_active: true,
    },
    group_id: 0,
    item_group: {
      common_code_id: 0,
      common_category_id: 0,
      common_code_name: "",
      common_code_sort: 0,
      common_code_desc: "",
      common_code_string_value_1: "",
      common_code_string_value_2: "",
      common_code_string_value_3: "",
      common_code_number_value_1: 0,
      common_code_number_value_2: 0,
      common_code_number_value_3: 0,
      is_common_code_active: true,
    },
    sub_group_id: 0,
    item_sub_group: {
      common_code_id: 0,
      common_category_id: 0,
      common_code_name: "",
      common_code_sort: 0,
      common_code_desc: "",
      common_code_string_value_1: "",
      common_code_string_value_2: "",
      common_code_string_value_3: "",
      common_code_number_value_1: 0,
      common_code_number_value_2: 0,
      common_code_number_value_3: 0,
      is_common_code_active: true,
    },
    hs_code_id: 0,
    item_code: "",
    item_name: "",
    item_description: "",
    color_id: 0,
    item_color: {
      common_code_id: 0,
      common_category_id: 0,
      common_code_name: "",
      common_code_sort: 0,
      common_code_desc: "",
      common_code_string_value_1: "",
      common_code_string_value_2: "",
      common_code_string_value_3: "",
      common_code_number_value_1: 0,
      common_code_number_value_2: 0,
      common_code_number_value_3: 0,
      is_common_code_active: true,
    },
    maker_id: 0,
    item_maker: {
      customer_id: 0,
      customer_type_id: 0,
      customer_name: "",
      customer_company_name: "",
      customer_address: "",
      customer_city: "",
      customer_phone: "",
      customer_phone2: "",
      customer_email: "",
      customer_npwp: "",
      customer_pic_name: "",
      customer_pic_phone: "",
      customer_pic_email: "",
      is_customer_active: true,
      bank_id: 0,
      customer_bank_no: "",
      customer_bank_name: "",
      currency_id: 0,
      customer_swift: "",
      created_at: "",
      updated_at: "",
    },
    purchase_unit_id: 0,
    item_purchase_unit: {
      common_code_id: 0,
      common_category_id: 0,
      common_code_name: "",
      common_code_sort: 0,
      common_code_desc: "",
      common_code_string_value_1: "",
      common_code_string_value_2: "",
      common_code_string_value_3: "",
      common_code_number_value_1: 0,
      common_code_number_value_2: 0,
      common_code_number_value_3: 0,
      is_common_code_active: true,
    },
    inventory_unit_id: 0,
    item_inventory_unit: {
      common_code_id: 0,
      common_category_id: 0,
      common_code_name: "",
      common_code_sort: 0,
      common_code_desc: "",
      common_code_string_value_1: "",
      common_code_string_value_2: "",
      common_code_string_value_3: "",
      common_code_number_value_1: 0,
      common_code_number_value_2: 0,
      common_code_number_value_3: 0,
      is_common_code_active: true,
    },
    inventory_unit: {
      common_code_id: 0,
      common_category_id: 0,
      common_code_name: "",
      common_code_sort: 0,
      common_code_desc: "",
      common_code_string_value_1: "",
      common_code_string_value_2: "",
      common_code_string_value_3: "",
      common_code_number_value_1: 0,
      common_code_number_value_2: 0,
      common_code_number_value_3: 0,
      is_common_code_active: true,
    },
    convert_unit_id: 0,
    item_convert_unit: {
      common_code_id: 0,
      common_category_id: 0,
      common_code_name: "",
      common_code_sort: 0,
      common_code_desc: "",
      common_code_string_value_1: "",
      common_code_string_value_2: "",
      common_code_string_value_3: "",
      common_code_number_value_1: 0,
      common_code_number_value_2: 0,
      common_code_number_value_3: 0,
      is_common_code_active: true,
    },
    item_convert_qty: 0,
    currency_id: 0,
    item_currency: {
      common_code_id: 0,
      common_category_id: 0,
      common_code_name: "",
      common_code_sort: 0,
      common_code_desc: "",
      common_code_string_value_1: "",
      common_code_string_value_2: "",
      common_code_string_value_3: "",
      common_code_number_value_1: 0,
      common_code_number_value_2: 0,
      common_code_number_value_3: 0,
      is_common_code_active: true,
    },
    item_price_buy: 0,
    item_price_sales: 0,
    is_item_active: true,
    item_minimum: 0,
    created_at: "",
    updated_at: "",
  });
  const defaultParams = {
    category_id: null,
    color_id: null,
    convert_unit_id: null,
    currency_id: null,
    group_id: null,
    hs_code_id: null,
    inventory_unit_id: null,
    item_code: "",
    item_convert_qty: null,
    item_description: "",
    item_minimum: null,
    item_name: "",
    item_price_buy: null,
    item_price_sales: null,
    maker_id: null,
    purchase_unit_id: null,
    sub_group_id: null,
    type_id: null,
    search: "",
    limit: 10,
    page: 1,
  };
  const payload = ref<MaterialPayload>({
    category_id: null,
    color_id: null,
    convert_unit_id: null,
    currency_id: null,
    group_id: null,
    hs_code_id: null,
    inventory_unit_id: null,
    is_item_active: true,
    item_code: "",
    item_convert_qty: 0,
    item_description: "",
    item_minimum: 0,
    item_name: "",
    item_price_buy: 0,
    item_price_sales: 0,
    maker_id: null,
    purchase_unit_id: null,
    sub_group_id: null,
    type_id: null,
    item_color: null,
  });
  const params = ref<MaterialParam>(defaultParams);

  const getAll = async (): Promise<void> => {
    loading.value = true;

    await api
      .get<Materials>(endpoint, cleanFilter(params.value))
      .then((res) => (materials.value = res))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const clear = async (): Promise<void> => {
    loading.value = true;
    params.value = defaultParams;

    await api
      .get<Materials>(endpoint)
      .then((res) => (materials.value = res))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getById = async (id: number | string): Promise<void> => {
    loading.value = true;

    await api
      .get<ApiResponse<Material>>(`${endpoint}/${id}`)
      .then((res) => {
        material.value = res.data;
        payload.value = {
          category_id: res.data.category_id,
          color_id: res.data.color_id,
          convert_unit_id: res.data.convert_unit_id,
          currency_id: res.data.currency_id,
          group_id: res.data.group_id,
          hs_code_id: res.data.hs_code_id,
          inventory_unit_id: res.data.inventory_unit_id,
          is_item_active: res.data.is_item_active,
          item_code: res.data.item_code,
          item_convert_qty: res.data.item_convert_qty,
          item_description: res.data.item_description,
          item_minimum: res.data.item_minimum,
          item_name: res.data.item_name,
          item_price_buy: res.data.item_price_buy,
          item_price_sales: res.data.item_price_sales,
          maker_id: res.data.maker_id,
          purchase_unit_id: res.data.purchase_unit_id,
          sub_group_id: res.data.sub_group_id,
          type_id: res.data.type_id,
          item_color:
            res.data?.item_color?.common_code_name || res.data?.item_color,
        };
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getMaterialsByIds = async (ids: number[]) => {
    loading.value = true;

    try {
      const results = await Promise.all(
        ids.map((id) =>
          api
            .get<ApiResponse<Material>>(`/materials/${id}`)
            .then((res) => res.data)
        )
      );

      return results; // array Material[]
    } catch (err: any) {
      toast.error(
        "Error",
        err?.message || err?.response?.data?.message || "Something went wrong"
      );
      return [];
    } finally {
      loading.value = false;
    }
  };

  const getByIdData = async (id: number | string) => {
    loading.value = true;

    const res = await api.get<ApiResponse<Material>>(`${endpoint}/${id}`);

    await nextTick();

    return res.data;
  };

  const save = async (): Promise<void> => {
    loading.value = true;

    await api
      .post<ApiResponse<null>>(endpoint, { data: payload.value })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Material created successfully"
        );
        navigateTo("/master/materials");
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const update = async (id: number | string): Promise<void> => {
    loading.value = true;

    await api
      .put<ApiResponse<null>>(`${endpoint}/${id}`, { data: payload.value })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Material updated successfully"
        );
        navigateTo("/master/materials");
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const deleteMaterial = async (id: number | string): Promise<void> => {
    loading.value = true;

    await api
      .del<ApiResponse<null>>(`${endpoint}/${id}`)
      .then((res) =>
        toast.success(
          "Success",
          res?.message || "Material deleted successfully"
        )
      )
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const downloadCsv = async () => {
    loading.value = true;

    await api
      .get<{ data: { file_path: string } }>(
        `${endpoint}/excel`,
        cleanFilter(params.value)
      )
      .then((res) => {
        toast.success("Success", "Downloading...");
        window.open(res.data.file_path, "_blank");
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const downloadTemplateCsv = async () => {
    loading.value = true;

    await api
      .get<{ data: { file_path: string } }>(
        `${endpoint}/excel-template`,
        cleanFilter(params.value)
      )
      .then((res) => {
        toast.success("Success", "Downloading...");
        window.open(res.data.file_path, "_blank");
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const uploadCsv = async (file: File) => {
    loading.value = true;

    const formData = new FormData();
    formData.append("file", file);

    const formDataObject = Object.fromEntries(formData.entries());

    await api
      .post<ApiResponse<null>>(`${endpoint}/upload-excel`, {
        data: formDataObject,
        isMultipart: true,
      })
      .then((res) =>
        toast.success(
          "Success",
          res?.message || "Material imported successfully"
        )
      )
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  return {
    endpoint,
    materials,
    material,
    payload,
    loading,
    params,
    getAll,
    getById,
    save,
    getMaterialsByIds,
    update,
    deleteMaterial,
    clear,
    getByIdData,
    downloadCsv,
    downloadTemplateCsv,
    uploadCsv,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useMaterialStore, import.meta.hot));
}
