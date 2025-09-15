import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import type {
  InventoryInQueryParams,
  AllInventoryInsResponse,
  InventoryInDetailsResponse,
  InventoryInResponse,
  InventoryInPayload,
  InventoryInDetailPayload,
  InventoryInDetailResponse,
} from "~/types/inventories/inventory-in.type";

export const useInventoryInStore = defineStore("inventory-ins", () => {
  const api = useApi();
  const toast = useToast();
  const endpoint = "/api/v1/inventory/inventory-ins";
  const loading = ref(false);
  const inventoryIn = ref<InventoryInResponse>({
    currency_id: 0,
    destination_id: 0,
    inv_in_date: "",
    inv_in_detail: [],
    inv_in_disc_amount: 0,
    inv_in_disc_percent: 0,
    inv_in_exchange_rate: 0,
    inv_in_id: 0,
    inv_in_no: "",
    io_type_id: 0,
    inv_in_pph_percent: 0,
    inv_in_pph_total: 0,
    inv_in_sub_total: 0,
    inv_in_total: 0,
    inv_in_total_qty: 0,
    inv_in_vat_percent: 0,
    inv_in_vat_total: 0,
    is_inv_in_use_vat: false,
    status_id: 0,
    supplier_id: 0,
    warehouse_id: 0,
    work_place_id: 0,
    inv_in_do_date: "",
    inv_in_do_no: "",
    inv_in_invoice_date: "",
    document_type_id: 0,
    inv_in_aju_no: "",
    inv_in_doc_date: "",
    inv_in_doc_no: "",
    inv_in_invoice_no: "",
    inv_in_remark: "",
    pph_id: 0,
  });
  const allInventoryIns = ref<NewAPIResponse<AllInventoryInsResponse>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const inventoryInDetails = ref<NewAPIResponse<InventoryInDetailsResponse>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const inventoryInPayload = ref<InventoryInPayload>({
    currency_id: 0,
    destination_id: 0,
    inv_in_date: "",
    inv_in_detail: [],
    inv_in_disc_amount: 0,
    inv_in_disc_percent: 0,
    inv_in_exchange_rate: 0,
    io_type_id: 0,
    is_inv_in_use_vat: false,
    status_id: 0,
    supplier_id: 0,
    warehouse_id: 0,
    work_place_id: 0,
    inv_in_no: "",
  });
  const params = ref<InventoryInQueryParams>({});

  const calculateDetailBalance = (detail: InventoryInDetailPayload) => {
    if (detail.po_detail_id) {
      return (
        detail.static_payload?.po_detail_qty || 0 - detail.inv_in_detail_qty
      );
    }

    return "-";
  };

  const calculateDetailTotal = (detail: InventoryInDetailPayload) => {
    return detail.inv_in_detail_qty * detail.inv_in_detail_price;
  };

  const calculateTotalQty = computed(() => {
    return (
      inventoryInPayload.value?.inv_in_detail?.reduce(
        (total, detail) => total + detail.inv_in_detail_qty,
        0
      ) ?? 0
    );
  });

  const calculateSubTotal = computed(() => {
    return (
      inventoryInPayload.value?.inv_in_detail?.reduce(
        (total, detail) =>
          total + detail.inv_in_detail_qty * detail.inv_in_detail_price,
        0
      ) ?? 0
    );
  });

  const calculateDiscount = computed(() => {
    return 0;
  });

  const calculateVat = computed(() => {
    if (inventoryInPayload.value?.is_inv_in_use_vat) {
      return (calculateSubTotal.value - calculateDiscount.value) * 0.11;
    }
    return 0;
  });

  const calculateTotal = computed(() => {
    return (
      calculateSubTotal.value - calculateDiscount.value + calculateVat.value
    );
  });

  const getAll = async () => {
    loading.value = true;
    await api
      .get<NewAPIResponse<AllInventoryInsResponse>>(
        endpoint,
        formatParams(cleanFilter(params.value))
      )
      .then((res) => {
        allInventoryIns.value = res; //;
      })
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
      .get<NewAPIResponse<InventoryInDetailsResponse>>(
        endpoint + "/details",
        formatParams(cleanFilter(params.value))
      )
      .then((res) => {
        inventoryInDetails.value = res;
      })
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

    console.log("🚀 ~ file: inventory-in.store.ts:100 ~ getById ~ id:", id);

    await api
      .get<{ data: InventoryInResponse }>(`${endpoint}/${id}`)
      .then((res) => {
        const inv_in_detail_update_payload: InventoryInDetailPayload[] =
          res.data.inv_in_detail?.map(
            (d: InventoryInDetailResponse): InventoryInDetailPayload => ({
              key: randomString(),
              product_id: d.product_id,
              purchase_order_id: d.purchase_order_id,
              sales_order_id: d.sales_order_id,
              so_detail_id: d.so_detail_id,
              item_id: d.item_id,
              inv_in_detail_id: d.inv_in_detail_id,
              inv_in_detail_qty: d.inv_in_detail_qty,
              inv_in_detail_package: d.inv_in_detail_package,
              inv_in_detail_price: d.inv_in_detail_price,
              inv_in_detail_sort: d.inv_in_detail_sort,
              inv_in_detail_weight: d.inv_in_detail_weight,
              document_type_id: d.document_type_id,
              inv_in_detail_aju_no: d.inv_in_detail_aju_no,
              inv_in_detail_doc_date: d.inv_in_detail_doc_date,
              inv_in_detail_doc_no: d.inv_in_detail_doc_no,
              inv_in_detail_remark: d.inv_in_detail_remark,
              po_detail_id: d.po_detail_id,
              static_payload: {
                po_number: d.po_number,
                so_customer_po_no: d.so_customer_po_number,
                po_detail_qty: d.po_detail_qty,
                product_code: d.product_code,
                product_name: d.product_name,
                product_unit: d.product_unit,
                item_code: d.item_code,
                item_description: d.item_description,
                item_name: d.item_name,
                item_unit: d.item_unit,
              },
            })
          ) ?? [];

        inventoryInPayload.value = {
          currency_id: res.data.currency_id,
          destination_id: res.data.destination_id,
          inv_in_date: res.data.inv_in_date,
          inv_in_disc_amount: res.data.inv_in_disc_amount,
          inv_in_disc_percent: res.data.inv_in_disc_percent,
          inv_in_exchange_rate: res.data.inv_in_exchange_rate,
          io_type_id: res.data.io_type_id,
          is_inv_in_use_vat: res.data.is_inv_in_use_vat,
          status_id: res.data.status_id,
          supplier_id: res.data.supplier_id,
          warehouse_id: res.data.warehouse_id,
          work_place_id: res.data.work_place_id,
          document_type_id: res.data.document_type_id,
          inv_in_aju_no: res.data.inv_in_aju_no,
          inv_in_do_date: res.data.inv_in_do_date,
          inv_in_do_no: res.data.inv_in_do_no,
          inv_in_doc_date: res.data.inv_in_doc_date,
          inv_in_doc_no: res.data.inv_in_doc_no,
          inv_in_invoice_date: res.data.inv_in_invoice_date,
          inv_in_invoice_no: res.data.inv_in_invoice_no,
          inv_in_remark: res.data.inv_in_remark,
          pph_id: res.data.pph_id,
          inv_in_detail: inv_in_detail_update_payload,
          inv_in_no: res.data.inv_in_no,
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
    const res = await api.get<{ data: InventoryInResponse }>(
      `${endpoint}/${id}`
    );

    return res.data;
  };

  const save = async () => {
    loading.value = true;
    await api
      .post<ApiResponse<null>>(endpoint, {
        data: formatPayload(inventoryInPayload.value),
      })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Purchase requisitions created successfully"
        );
        navigateTo("/inventories/ins");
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
      .put<ApiResponse<null>>(`${endpoint}/${id}`, {
        data: formatPayload(inventoryInPayload.value),
      })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Purchase requisitions updated successfully"
        );
        navigateTo("/inventories/ins");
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
    params.value = {};
    await getAll();
    await getAllDetails();
  };

  const formatPayload = (payload: InventoryInPayload) => {
    payload.inv_in_date = formatDateTime(payload.inv_in_date);
    payload.inv_in_do_date = formatDateTime(payload.inv_in_do_date);
    payload.inv_in_doc_date = formatDateTime(payload.inv_in_doc_date);
    payload.inv_in_invoice_date = formatDateTime(payload.inv_in_invoice_date);

    const inv_in_detail = payload.inv_in_detail?.map((d) => ({
      ...d,
      inv_in_detail_doc_date: formatDateTime(d.inv_in_detail_doc_date),
    }));

    payload.inv_in_detail = inv_in_detail;

    return payload;
  };

  const formatParams = (params: InventoryInQueryParams) => {
    if (params.date_from) {
      params.date_from = formatDate(params.date_from);
    }
    if (params.date_to) {
      params.date_to = formatDate(params.date_to);
    }
    return params;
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
    inventoryIn,
    allInventoryIns,
    inventoryInDetails,
    inventoryInPayload,
    params,
    getAll,
    getAllDetails,
    getById,
    getByIdData,
    save,
    update,
    clear,
    exportExcel,
    calculateDetailBalance,
    calculateDetailTotal,
    calculateTotal,
    calculateDiscount,
    calculateSubTotal,
    calculateTotalQty,
    calculateVat,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useInventoryInStore, import.meta.hot));
}
