import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import type {
  AllPackingDetailsResponse,
  AllPackingResponse,
  PackingDetailPayload,
  PackingDetailResponse,
  PackingPayload,
  PackingQueryParams,
  PackingResponse,
} from "~/types/delivery/packing.type";

export const usePackingStore = defineStore("packing", () => {
  const api = useApi();
  const toast = useToast();
  const loading = ref(false);
  const endpoint = "/api/v1/delivery/packings";
  const packing = ref<PackingResponse>({
    packing_id: 0,
    wip_id: null,
    status_id: 0,
    warehouse_id: 0,
    currency_id: 0,
    vat_id: null,
    pph_id: null,
    is_packing_use_vat: false,
    packing_exchange_rate: 0,
    packing_number: "",
    packing_date: "",
    packing_total_qty: 0,
    packing_discount: 0,
    packing_vat_percent: 0,
    packing_vat_total: 0,
    packing_pph_percent: 0,
    packing_pph_total: 0,
    packing_sub_total_price: 0,
    packing_total_price: 0,
    packing_details: [],
  });
  const allPacking = ref<NewAPIResponse<AllPackingResponse>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const allPackingDetail = ref<NewAPIResponse<AllPackingDetailsResponse>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });

  const packingPayload = ref<PackingPayload>({
    wip_id: null,
    warehouse_id: 0,
    currency_id: 0,
    pph_id: null,
    is_packing_use_vat: false,
    packing_exchange_rate: 0,
    packing_date: "", // bisa diisi default new Date().toISOString().split("T")[0] kalau mau hari ini
    packing_details: [],
  });
  const packingParams = ref<PackingQueryParams>({});

  const calculateDetailBalance = (detail: PackingDetailPayload) => {
    if (detail.wip_detail_id) {
      return (
        detail.static_payload?.so_detail_qty || 0 - detail.packing_detail_qty
      );
    }

    return "-";
  };

  const calculateDetailTotal = (detail: PackingDetailPayload) => {
    return detail.packing_detail_qty * detail.packing_detail_price;
  };

  const calculateTotalQty = computed(() => {
    return (
      packingPayload.value?.packing_details?.reduce(
        (total, detail) => total + detail.packing_detail_qty,
        0
      ) ?? 0
    );
  });

  const calculateSubTotal = computed(() => {
    return (
      packingPayload.value?.packing_details?.reduce(
        (total, detail) =>
          total + detail.packing_detail_qty * detail.packing_detail_price,
        0
      ) ?? 0
    );
  });

  const calculateDiscount = computed(() => {
    return 0;
  });

  const calculateVat = computed(() => {
    if (packingPayload.value?.is_packing_use_vat) {
      return (calculateSubTotal.value - calculateDiscount.value) * 0.11;
    }
    return 0;
  });

  const calculateTotal = computed(() => {
    return (
      calculateSubTotal.value - calculateDiscount.value + calculateVat.value
    );
  });
  const getAllPacking = async () => {
    loading.value = true;
    packingParams.value = formatParams(packingParams.value);
    await api
      .get<NewAPIResponse<AllPackingResponse>>(
        endpoint,
        cleanFilter(packingParams.value)
      )
      .then((res) => {
        allPacking.value = res; //;
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };
  const getAllPackingDetails = async () => {
    loading.value = true;
    packingParams.value = formatParams(packingParams.value);

    await api
      .get<NewAPIResponse<AllPackingDetailsResponse>>(
        endpoint + "/details",
        cleanFilter(packingParams.value)
      )
      .then((res) => {
        allPackingDetail.value = res;
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };
  const getPackingById = async (id: number | string) => {
    loading.value = true;

    console.log("🚀 ~ getById Packing ~ id:", id);

    await api
      .get<{ data: PackingResponse }>(`${endpoint}/${id}`)
      .then((res) => {
        const packing_detail_update_payload: PackingDetailPayload[] =
          res.data.packing_details?.map(
            (d: PackingDetailResponse): PackingDetailPayload => ({
              wip_detail_id: d.wip_detail_id,
              product_id: d.product_id,
              packing_detail_qty: d.packing_detail_qty,
              packing_detail_price: d.packing_detail_price,
              packing_detail_remarks: d.packing_detail_remarks,
              static_payload: {
                product_code: d.product_code,
                product_name: d.product_name,
                unit_name: d.product_unit ?? "",
                so_detail_print_info: d.so_detail_print_info, // isi kalau ada dari BE
                plastic_type_name: d.so_detail_plastic_type_name, // isi kalau ada dari BE
                so_detail_thick: d.so_detail_thick,
                so_detail_width: d.so_detail_width,
                so_detail_gusset: d.so_detail_gusset,
                so_detail_length: d.so_detail_length,
                so_detail_flap: d.so_detail_flap,
                so_detail_under_gusset: d.so_detail_under_gusset,
                so_detail_seal_tape: d.so_detail_seal_tape,
                so_detail_print: d.so_detail_print,
                so_detail_qty: d.so_detail_qty,
                so_detail_buyer_style: d.so_detail_buyer_style,
                hs_code: d.product_hs_code,
                so_customer_po_number: res.data.so_customer_po_number,
                reff_number: res.data.wip_number,
              },
            })
          ) ?? [];

        packingPayload.value = {
          wip_id: res.data.wip_id,
          warehouse_id: res.data.warehouse_id,
          currency_id: res.data.currency_id,
          pph_id: res.data.pph_id,
          is_packing_use_vat: res.data.is_packing_use_vat,
          packing_exchange_rate: res.data.packing_exchange_rate,
          packing_date: res.data.packing_date,
          packing_details: packing_detail_update_payload,
          packing_number: res.data.packing_number,
          customer_id: res.data.so_customer_id ?? undefined,
          brand_id: res.data.so_brand_id ?? undefined,
          work_place_id: res.data.so_work_place_id ?? undefined,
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

  const getPackingByIdData = async (id: number) => {
    loading.value = true;
    const res = await api.get<{ data: PackingResponse }>(`${endpoint}/${id}`);
    return res.data;
  };
  const savePacking = async () => {
    loading.value = true;
    packingPayload.value = formatPayload(packingPayload.value);
    await api
      .post<ApiResponse<null>>(endpoint, {
        data: packingPayload.value,
      })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Wip process created successfully"
        );
        navigateTo("/delivery");
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const updatePacking = async (id: number | string) => {
    loading.value = true;
    await api
      .put<ApiResponse<null>>(`${endpoint}/${id}`, {
        data: formatPayload(packingPayload.value),
      })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Purchase requisitions updated successfully"
        );
        navigateTo("/delivery");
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
    packingParams.value = {};

    await getAllPacking();
    await getAllPackingDetails();
  };
  const formatPayload = (payload: PackingPayload) => {
    payload.packing_date = formatDateTime(payload.packing_date);
    return payload;
  };
  const formatParams = (params: PackingQueryParams) => {
    params.delivery_date_from = formatDate(params.delivery_date_from);
    params.delivery_date_to = formatDate(params.delivery_date_to);
    return params;
  };

  const exportExcel = async (type: "all" | "detail" = "all") => {
    loading.value = true;

    let url = "";
    switch (type) {
      case "all":
        url = `${endpoint}/excel`;
        break;
      case "detail":
        url = `${endpoint}/details/excel`;
        break;
      default:
        url = `${endpoint}/excel`;
        break;
    }

    await api
      .get<ExportExcelResponse>(url, formatParams(packingParams.value))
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
    packing,
    allPacking,
    allPackingDetail,
    packingPayload,
    getAllPackingDetails,
    getAllPacking,
    getPackingById,
    getPackingByIdData,
    savePacking,
    updatePacking,
    packingParams,
    clear,
    loading,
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
  import.meta.hot.accept(acceptHMRUpdate(usePackingStore, import.meta.hot));
}
