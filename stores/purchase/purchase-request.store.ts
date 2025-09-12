import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import type {
  PurchaseRequestParams,
  PurchaseRequestAll,
  PurchaseRequestDetail,
  PurchaseRequestPayload,
  PurchaseRequestWidget,
  PurchaseRequestAllDetail,
  PurchaseRequestData,
} from "~/types/purchase/purchase-request.types";

export const usePurchaseRequestStore = defineStore("purchase-request", () => {
  const api = useApi();
  const toast = useToast();
  const endpoint = "/api/v1/purchase/requests";
  const loading = ref(false);
  const purchaseRequestAll = ref<NewAPIResponse<PurchaseRequestAll>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const purchaseRequestAllDetail = ref<
    NewAPIResponse<PurchaseRequestAllDetail>
  >({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const payload = ref<PurchaseRequestPayload>({
    work_place_id: 0,
    staff_id: 0,
    req_due_date: "",
    req_date: "",
    req_to: null,
    req_remarks: null,
    request_details: [],
  });

  const params = ref<PurchaseRequestParams>({});
  const widget = ref<PurchaseRequestWidget>({
    total_request: 0,
    total_in_progress: 0,
    total_approved: 0,
    total_on_hold: 0,
    total_cancelled: 0,
    total_waiting: 0,
    total_expired: 0,
    total_price_request: 0,
    total_price_in_progress: 0,
    total_price_approved: 0,
    total_price_on_hold: 0,
    total_price_cancelled: 0,
  });

  const getAll = async () => {
    loading.value = true;
    await api
      .get<NewAPIResponse<PurchaseRequestAll>>(
        endpoint,
        formatParams(params.value)
      )
      .then((res) => (purchaseRequestAll.value = res))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getAllDetails = async () => {
    loading.value = true;
    await api
      .get<NewAPIResponse<PurchaseRequestAllDetail>>(
        `${endpoint}/details`,
        formatParams(params.value)
      )
      .then((res) => (purchaseRequestAllDetail.value = res))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getWidget = async () => {
    loading.value = true;
    await api
      .get<{ data: PurchaseRequestWidget }>(
        `${endpoint}/widgets`,
        cleanFilter(params.value)
      )
      .then((res) => (widget.value = res.data))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getById = async (id: number | string) => {
    loading.value = true;
    await api
      .get<{ data: PurchaseRequestData }>(`${endpoint}/${id}`)
      .then((res) => {
        payload.value = {
          req_date: res.data.req_date,
          req_remarks: res.data.req_remarks,
          req_to: res.data.req_to,
          staff_id: res.data.staff_id,
          work_place_id: res.data.work_place_id,
          req_due_date: res.data.req_due_date,
          request_details: res.data.request_details.map((d) => {
            return {
              product_id: d.so_product_id,
              item_id: d.item_id,
              req_detail_note: d.req_detail_note,
              req_detail_qty: d.req_detail_qty,
              req_detail_qty_reff: d.req_detail_qty_reff,
              so_id: d.so_id,
              so_detail_id: d.so_detail_id,
              source_type_id: d.source_type_id,
              material_name: d?.item_name,
              material_code: d?.item_code,
              material_unit: d?.item_unit,
              customer_po_no: d.so_customer_po_no,
              source_type: d.source_type,
              reff_no: d.so_number,
              req_id: d.req_id,
            };
          }),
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

  const getByIdData = async (
    id: number | string
  ): Promise<PurchaseRequestData> => {
    loading.value = true;
    try {
      const response = await api.get<{ data: PurchaseRequestData }>(
        `${endpoint}/${id}`
      );
      const res = response.data;

      await nextTick();

      return {
        req_id: Number(id),
        work_place_id: res.work_place_id,
        staff_id: res.staff_id,
        status_id: res.status_id,
        approval_id: res.approval_id ?? null,
        req_no: res.req_no,
        req_date: res.req_date,
        req_due_date: res.req_due_date,
        req_to: res.req_to,
        req_remarks: res.req_remarks,
        request_details: res.request_details.map((d) => ({
          req_detail_id: d.req_detail_id,
          req_id: d.req_id,
          source_type_id: d.source_type_id,
          source_type: d.source_type,
          so_id: d.so_id,
          so_customer_po_no: d.so_customer_po_no,
          so_number: d.so_number,
          so_detail_id: d.so_detail_id,
          so_product_id: d.so_product_id,
          so_product_name: d.so_product_name,
          so_product_code: d.so_product_code,
          so_product_unit: d.so_product_unit,
          item_id: d.item_id,
          item_name: d.item_name,
          item_code: d.item_code,
          item_description: d.item_description,
          item_unit: d.item_unit,
          req_detail_qty_reff: d.req_detail_qty_reff,
          req_detail_qty: d.req_detail_qty,
          req_detail_note: d.req_detail_note,
        })),
      };
    } catch (err: any) {
      toast.error(
        "Error",
        err?.message || err?.response?.data?.message || "Something went wrong"
      );
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const save = async () => {
    loading.value = true;
    await api
      .post<ApiResponse<null>>(endpoint, { data: mapPayload() })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Purchase requisitions created successfully"
        );
        navigateTo("/purchases/requisitions");
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const update = async (id: number | string) => {
    loading.value = true;
    await api
      .put<ApiResponse<null>>(`${endpoint}/${id}`, { data: mapPayload() })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Purchase requisitions updated successfully"
        );
        navigateTo("/purchases/requisitions");
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const clearPayload = () => {
    payload.value = {
      work_place_id: 0,
      staff_id: 0,
      req_due_date: "",
      req_date: "",
      req_to: null,
      req_remarks: null,
      request_details: [],
    };
  };

  const clear = async () => {
    clearPayload();
    params.value = {};
    await getAll();
    await getAllDetails();
  };

  const formatParams = (params: PurchaseRequestParams) => {
    if (params.date_from) {
      params.date_from = formatDate(params.date_from);
    }
    if (params.date_to) {
      params.date_to = formatDate(params.date_to);
    }

    return params;
  };

  const mapPayload = () => {
    payload.value.req_date = formatDateTime(payload.value.req_date);
    payload.value.req_due_date = formatDateTime(payload.value.req_due_date);
    return payload.value;
  };

  const exportExcel = async (type: "all" | "summaries" | "detail" = "all") => {
    loading.value = true;

    let url = "";
    switch (type) {
      case "all":
        url = `${endpoint}/excel`;
        break;
      case "summaries":
        url = `${endpoint}/summaries/excel`;
        break;
      case "detail":
        url = `${endpoint}/details/excel`;
        break;
      default:
        url = `${endpoint}/excel`;
        break;
    }

    await api
      .get<ExportExcelResponse>(url, cleanFilter(params.value))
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

  return {
    loading,
    payload,
    purchaseRequestAll,
    purchaseRequestAllDetail,
    widget,
    params,
    save,
    getAll,
    update,
    getById,
    getAllDetails,
    clear,
    getWidget,
    getByIdData,
    exportExcel,
    clearPayload,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(
    acceptHMRUpdate(usePurchaseRequestStore, import.meta.hot)
  );
}
