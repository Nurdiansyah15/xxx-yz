import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import type {
  PurchaseRequestParams,
  PurchaseRequestAll,
  PurchaseRequestDetail,
  PurchaseRequestPayload,
  PurchaseRequestWidget,
  PurchaseRequestAllDetail,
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
    req_date: null,
    req_remarks: null,
    req_to: null,
    request_details: [],
    staff_id: null,
    work_place_id: null,
    req_due_date: null,
    req_no: null,
    status_id: null,
    source_type_id: null,
    req_customer_po_no: null,
  });
  const params = ref<PurchaseRequestParams>({
    work_place_id: null,
    req_date_to: null,
    req_date_from: null,
    search: null,
    req_no: null,
    current_page: 1,
    req_to: null,
    staff_id: null,
    status_id: null,
    per_page: 10,
  });
  const widget = ref<PurchaseRequestWidget>({
    total_request: 0,
    total_in_progress: 0,
    total_approved: 0,
    total_on_hold: 0,
    total_cancelled: 0,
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
        cleanFilter(params.value)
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
        cleanFilter(params.value)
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
      .get<{ data: PurchaseRequestDetail }>(`${endpoint}/${id}`)
      .then((res) => {
        payload.value = {
          req_date: res.data.req_date,
          req_remarks: res.data.req_remarks,
          req_to: res.data.req_to,
          staff_id: res.data.staff_id,
          work_place_id: res.data.work_place_id,
          req_due_date: res.data.req_due_date,
          req_no: res.data.req_no,
          status_id: res.data.status_id,
          source_type_id: res.data.request_details[0].source_type_id,
          req_customer_po_no: res.data.req_customer_po_number,
          request_details: res.data.request_details.map((d) => {
            return {
              key: randomString(),
              req_detail_id: d.req_detail_id,
              item_id: d.item_id,
              req_detail_note: d.req_detail_note,
              req_detail_qty: d.req_detail_qty,
              req_detail_qty_reff: d.req_detail_qty_reff,
              sales_order_id: d.sales_order_id,
              so_detail_id: d.so_detail_id,
              source_type_id: d.source_type_id,
              unit_id: d.unit_id,
              material_name: d?.item?.item_name,
              material_code: d?.item?.item_code,
              material_unit: d?.unit?.common_code_name,
              customer_po_no: res.data.req_customer_po_number,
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

  const getByIdData = async (id: number | string) => {
    loading.value = true;
    const res = await api.get<{ data: PurchaseRequestDetail }>(
      `${endpoint}/${id}`
    );

    await nextTick();

    return {
      req_id: id,
      req_date: res.data.req_date,
      req_remarks: res.data.req_remarks,
      req_to: res.data.req_to,
      staff_id: res.data.staff_id,
      work_place_id: res.data.work_place_id,
      req_due_date: res.data.req_due_date,
      req_no: res.data.req_no,
      status_id: res.data.status_id,
      source_type_id: res.data.request_details[0].source_type_id,
      req_customer_po_no: res.data.req_customer_po_number,
      request_details: res.data.request_details.map((d) => {
        return {
          key: randomString(),
          req_detail_id: d.req_detail_id,
          item_id: d.item_id,
          req_detail_note: d.req_detail_note,
          req_detail_qty: d.req_detail_qty,
          req_detail_qty_reff: d.req_detail_qty_reff,
          sales_order_id: d.sales_order_id,
          so_detail_id: d.so_detail_id,
          source_type_id: d.source_type_id,
          unit_id: d.unit_id,
          material_name: d?.item?.item_name,
          material_code: d?.item?.item_code,
          material_unit: d?.unit?.common_code_name,
          customer_po_no: res.data.req_customer_po_number,
        };
      }),
    };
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
      .post<ApiResponse<null>>(`${endpoint}/${id}`, { data: mapPayload() })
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

  const clear = async () => {
    params.value = {
      work_place_id: null,
      req_date_to: null,
      req_date_from: null,
      search: null,
      req_no: null,
      current_page: 1,
      per_page: 10,
      req_to: null,
      staff_id: null,
      status_id: null,
    };

    await getAll();
  };

  const mapPayload = () => {
    payload.value.req_date = formatDate(payload.value.req_date);
    payload.value.req_due_date = formatDate(payload.value.req_due_date);
    console.log("payload", toRaw(payload.value));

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
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(
    acceptHMRUpdate(usePurchaseRequestStore, import.meta.hot)
  );
}
