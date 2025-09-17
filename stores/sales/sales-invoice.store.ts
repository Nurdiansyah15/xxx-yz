import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import type {
  AllSalesInvoiceDetailResponse,
  AllSalesInvoiceResponse,
  SalesInvoiceDetailPayload,
  SalesInvoicePayload,
  SalesInvoiceQueryParams,
  SalesInvoiceResponse,
} from "~/types/sales/invoice.type";

export const useSalesInvoiceStore = defineStore("sales-invoice", () => {
  const api = useApi();
  const toast = useToast();
  const loading = ref(false);
  const endpoint = "/api/v1/invoice/sales-invoices";
  const salesInvoice = ref<SalesInvoiceResponse>({
    sales_invoice_id: 0,
    status_id: 0,
    sales_order_id: 0,
    packing_id: null,
    currency_id: 0,
    vat_id: null,
    pph_id: null,
    payment_term_id: null,
    is_sales_invoice_use_vat: false,
    sales_invoice_exchange_rate: 0,
    sales_invoice_number: "",
    sales_invoice_date: "",
    sales_invoice_ship_to: null,
    sales_invoice_total_qty: 0,
    sales_invoice_discount: 0,
    sales_invoice_vat_percent: 0,
    sales_invoice_vat_total: 0,
    sales_invoice_pph_percent: 0,
    sales_invoice_pph_total: 0,
    sales_invoice_sub_total_price: 0,
    sales_invoice_total_price: 0,
    sales_invoice_details: [],
  });
  const allSalesInvoice = ref<NewAPIResponse<AllSalesInvoiceResponse>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const allSalesInvoiceDetail = ref<
    NewAPIResponse<AllSalesInvoiceDetailResponse>
  >({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });

  const salesInvoicePayload = ref<SalesInvoicePayload>({
    sales_order_id: 0,
    packing_id: null,
    currency_id: 0,
    pph_id: null,
    payment_term_id: null,
    is_sales_invoice_use_vat: false,
    sales_invoice_exchange_rate: 0,
    sales_invoice_date: "",
    sales_invoice_ship_to: null,
    sales_invoice_details: [],
  });
  const salesInvoiceParams = ref<SalesInvoiceQueryParams>({});

  const calculateDetailBalance = (detail: SalesInvoiceDetailPayload) => {
    if (detail.packing_detail_id) {
      return (
        detail.static_payload?.packing_detail_qty ||
        0 - detail.sales_invoice_detail_qty
      );
    }

    return "-";
  };

  const calculateDetailTotal = (detail: SalesInvoiceDetailPayload) => {
    return detail.sales_invoice_detail_qty * detail.sales_invoice_detail_price;
  };

  const calculateTotalQty = computed(() => {
    return (
      salesInvoicePayload.value?.sales_invoice_details?.reduce(
        (total, detail) => total + detail.sales_invoice_detail_qty,
        0
      ) ?? 0
    );
  });

  const calculateSubTotal = computed(() => {
    return (
      salesInvoicePayload.value?.sales_invoice_details?.reduce(
        (total, detail) =>
          total +
          detail.sales_invoice_detail_qty * detail.sales_invoice_detail_price,
        0
      ) ?? 0
    );
  });

  const calculateDiscount = computed(() => {
    return 0;
  });

  const calculateVat = computed(() => {
    if (salesInvoicePayload.value?.is_sales_invoice_use_vat) {
      return (calculateSubTotal.value - calculateDiscount.value) * 0.11;
    }
    return 0;
  });

  const calculateTotal = computed(() => {
    return (
      calculateSubTotal.value - calculateDiscount.value + calculateVat.value
    );
  });
  const getAllSalesInvoice = async () => {
    loading.value = true;
    salesInvoiceParams.value = formatParams(salesInvoiceParams.value);
    await api
      .get<NewAPIResponse<AllSalesInvoiceResponse>>(
        endpoint,
        cleanFilter(salesInvoiceParams.value)
      )
      .then((res) => {
        allSalesInvoice.value = res; //;
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };
  const getAllSalesInvoiceDetails = async () => {
    loading.value = true;
    salesInvoiceParams.value = formatParams(salesInvoiceParams.value);

    await api
      .get<NewAPIResponse<AllSalesInvoiceDetailResponse>>(
        endpoint + "/details",
        cleanFilter(salesInvoiceParams.value)
      )
      .then((res) => {
        allSalesInvoiceDetail.value = res;
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };
  const getSalesInvoiceById = async (id: number | string) => {
    loading.value = true;

    console.log("🚀 ~ getById SalesInvoice ~ id:", id);

    await api
      .get<{ data: SalesInvoiceResponse }>(`${endpoint}/${id}`)
      .then((res) => {
        const invoice_detail_update_payload: SalesInvoiceDetailPayload[] =
          res.data.invoice_details?.map(
            (d: SalesInvoiceDetailResponse): SalesInvoiceDetailPayload => ({
              wip_detail_id: d.wip_detail_id,
              product_id: d.product_id,
              invoice_detail_qty: d.invoice_detail_qty,
              invoice_detail_price: d.invoice_detail_price,
              invoice_detail_remarks: d.invoice_detail_remarks,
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

        salesInvoicePayload.value = {
          wip_id: res.data.wip_id,
          warehouse_id: res.data.warehouse_id,
          currency_id: res.data.currency_id,
          pph_id: res.data.pph_id,
          is_invoice_use_vat: res.data.is_invoice_use_vat,
          invoice_exchange_rate: res.data.invoice_exchange_rate,
          invoice_date: res.data.invoice_date,
          invoice_details: invoice_detail_update_payload,
          invoice_number: res.data.invoice_number,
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

  const saveSalesInvoice = async () => {
    loading.value = true;
    salesInvoicePayload.value = formatPayload(salesInvoicePayload.value);
    await api
      .post<ApiResponse<null>>(endpoint, {
        data: salesInvoicePayload.value,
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

  const updateSalesInvoice = async (id: number | string) => {
    loading.value = true;
    await api
      .put<ApiResponse<null>>(`${endpoint}/${id}`, {
        data: formatPayload(salesInvoicePayload.value),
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
    salesInvoiceParams.value = {};

    await getAllSalesInvoice();
    await getAllSalesInvoiceDetails();
  };
  const formatPayload = (payload: SalesInvoicePayload) => {
    payload.sales_invoice_date = formatDateTime(payload.sales_invoice_date);
    return payload;
  };
  const formatParams = (params: SalesInvoiceQueryParams) => {
    params.date_from = formatDate(params.date_from);
    params.date_to = formatDate(params.date_to);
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
      .get<ExportExcelResponse>(url, formatParams(salesInvoiceParams.value))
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
    salesInvoice,
    allSalesInvoice,
    allSalesInvoiceDetail,
    salesInvoicePayload,
    getAllSalesInvoiceDetails,
    getAllSalesInvoice,
    getSalesInvoiceById,
    saveSalesInvoice,
    updateSalesInvoice,
    salesInvoiceParams,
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
  import.meta.hot.accept(
    acceptHMRUpdate(useSalesInvoiceStore, import.meta.hot)
  );
}
