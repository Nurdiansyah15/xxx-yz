import type {
  AllSalesOrderDetail,
  Params,
  Payload,
  PayloadDetail,
  SalesOrder,
  SalesOrders,
  Unit,
  Widget,
} from "~/types/order/sales.types";
import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import { useProductStore } from "../master/product.store";

export const useSalesStore = defineStore("sales", () => {
  const productStore = useProductStore();
  const endpoint = "/api/v1/order/sales-orders";
  const loading = ref(false);
  const toast = useToast();
  const deletedDetailIds = ref<number[]>([]);
  const api = useApi();

  const params = ref<Params>({});
  const payload = ref<Payload>({
    brand_id: null,
    buyer_id: null,
    currency_consumption_id: null,
    currency_id: null,
    order_type_id: null,
    quo_id: null,
    sales_order_attachment: null,
    sales_order_customer_po_number: null,
    sales_order_date: null,
    sales_order_delivery_date: null,
    sales_order_exchange_rate: 0,
    sales_order_remarks: null,
    sales_order_ship_to: null,
    status_id: null,
    vat_id: null,
    work_place_id: null,
    pph_id: null,
    is_sales_order_use_vat: false,
    sales_order_details: [],
  });
  const salesOrders = ref<SalesOrders>({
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

  const allSalesOrderDetail = ref<NewAPIResponse<AllSalesOrderDetail[]>>({
    status: "",
    status_code: 200,
    message: "",
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  // const allSalesOrderDetail = ref<AllSalesOrderDetail[]>([]);

  const widget = ref<Widget>({
    total_sales_order: 0,
    total_in_progress: 0,
    total_approved: 0,
    total_on_hold: 0,
    total_cancelled: 0,
    total_price_sales_order: 0,
    total_price_in_progress: 0,
    total_price_approved: 0,
    total_price_on_hold: 0,
    total_price_cancelled: 0,
  });

  const getAll = async () => {
    loading.value = true;
    await api
      .get<SalesOrders>(endpoint, formatParams(params.value))
      .then((res) => (salesOrders.value = res))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getAllSummary = async () => {
    loading.value = true;
    await api
      .get<SalesOrders>(endpoint + "/summaries", formatParams(params.value))
      .then((res) => (salesOrders.value = res))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getAllDetail = async () => {
    loading.value = true;
    await api
      .get<NewAPIResponse<AllSalesOrderDetail[]>>(
        endpoint + "/details",
        formatParams(params.value)
      )
      .then((res) => {
        allSalesOrderDetail.value = res;
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getWidgets = async () => {
    loading.value = true;
    await api
      .get<{ data: Widget }>(endpoint + "/widgets", formatParams(params.value))
      .then((res) => (widget.value = res.data))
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
    await getAllDetail();
  };

  const clearParams = async () => {
    loading.value = true;
    params.value = {};
  };

  const resetPayload = () => {
    payload.value = {
      brand_id: null,
      buyer_id: null,
      currency_consumption_id: null,
      currency_id: null,
      order_type_id: null,
      quo_id: null,
      sales_order_attachment: null,
      sales_order_customer_po_number: null,
      sales_order_date: null,
      sales_order_delivery_date: null,
      sales_order_exchange_rate: 0,
      sales_order_remarks: null,
      sales_order_ship_to: null,
      status_id: null,
      vat_id: null,
      work_place_id: null,
      pph_id: null,
      is_sales_order_use_vat: false,
      sales_order_details: [],
    };
  };

  const getById = async (id: number) => {
    loading.value = true;
    await api
      .get<{ data: SalesOrder }>(`${endpoint}/${id}`)
      .then(async (res) => {
        const details = await Promise.all(
          res.data.sales_order_details.map(async (d) => {
            const product = await productStore.getProductByIdData(d.product_id);

            await nextTick();

            return {
              key: randomString(),
              so_detail_id: d.so_detail_id,
              plastic_type_id: d.plastic_type_id,
              product_id: d.product_id,
              so_detail_additional_price: d.so_detail_additional_price,
              so_detail_discount_amount: d.so_detail_discount_amount,
              so_detail_discount_percent: d.so_detail_discount_percent,
              so_detail_flap: d.so_detail_flap,
              so_detail_gusset: d.so_detail_gusset,
              so_detail_length: d.so_detail_length,
              so_detail_price: d.so_detail_price_basic,
              so_detail_price_basic: d.so_detail_price_basic,
              so_detail_price_print: d.so_detail_price_print,
              so_detail_price_tape: d.so_detail_price_tape,
              so_detail_print: d.so_detail_print,
              so_detail_qty: d.so_detail_qty,
              so_detail_remark: d?.so_detail_remark || null,
              so_detail_sort: d?.so_detail_sort || 1,
              so_detail_thick: d.so_detail_thick,
              so_detail_under_gusset: d.so_detail_under_gusset,
              so_detail_width: d.so_detail_width,
              unit_id: d.unit_id,
              product_plastic_type:
                product?.plastic_type?.common_code_name || null,
              product_plastic:
                product?.plastic_type?.common_code_number_value_1 ||
                d.so_detail_price_basic,
              product_unit: product?.unit?.common_code_name || "-",
              product_name: product.product_name,
              product_code: product.product_code,
              product_sheet_double: product?.product_double,
              product_seal_tape: product?.product_seal_tape,
              so_detail_buyer_style: d.so_detail_buyer_style,
              so_detail_print_price: d?.so_detail_price_print,
              so_detail_tape: !!product.product_seal_tape,
              so_detail_attachment: null,
              so_detail_attach_file_name: null,
              so_detail_plastic: d.so_detail_plastic,
              so_detail_qty_actual: d.so_detail_qty_actual,
              so_detail_unit_price: d.so_detail_unit_price,
              so_detail_margin: 1,
              product_print_info: "-",
              so_detail_print_info: d.so_detail_print_info,
            };
          })
        );

        payload.value = {
          brand_id: res.data.brand_id,
          buyer_id: res.data.buyer_id,
          currency_consumption_id: res.data.currency_consumption_id,
          currency_id: res.data.currency_id,
          order_type_id: res.data?.order_type_id || null,
          quo_id: res.data.quo_id || null,
          sales_order_attachment: null,
          sales_order_customer_po_number:
            res.data.sales_order_customer_po_number,
          sales_order_date: res.data.sales_order_date,
          sales_order_delivery_date: res.data.sales_order_delivery_date,
          sales_order_exchange_rate: res.data.sales_order_exchange_rate,
          sales_order_remarks: res.data?.sales_order_remarks || null,
          sales_order_ship_to: res.data.sales_order_ship_to,
          status_id: res.data?.status_id || null,
          vat_id: res.data?.vat_id || null,
          work_place_id: res.data.work_place_id,
          pph_id: res.data?.pph_id || null,
          is_sales_order_use_vat: res.data.is_sales_order_use_vat,
          sales_order_details: details,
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

  const getByIdData = async (id: number) => {
    loading.value = true;
    const res = await api.get<{ data: SalesOrder }>(`${endpoint}/${id}`);

    return res.data;
  };

  const save = async () => {
    loading.value = true;
    await api
      .post<ApiResponse<null>>(endpoint, { data: await mapPayload() })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Sales Order created successfully"
        );
        navigateTo("/order/sales-orders");
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const update = async (id: number) => {
    loading.value = true;
    await api
      .put<ApiResponse<null>>(`${endpoint}/${id}`, { data: await mapPayload() })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Sales Order updated successfully"
        );
        navigateTo("/order/sales-orders");
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const toBase64 = (file: File | Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        // const base64 = (reader.result as string).split(',')[1] // remove 'data:*/*;base64,'
        resolve(reader.result as string);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const mapPayload = async () => {
    return {
      quo_id: payload.value?.quo_id || null,
      bom_type_id: null,
      brand_id: payload.value.brand_id,
      buyer_id: payload.value.buyer_id,
      currency_consumption_id: payload.value.currency_consumption_id,
      currency_id: payload.value.currency_id,
      is_sales_order_use_vat: payload.value.is_sales_order_use_vat,
      order_type_id: payload.value.order_type_id,
      pph_id: payload.value.pph_id,
      sales_order_customer_po_number:
        payload.value.sales_order_customer_po_number,
      sales_order_date: formatDateTime(payload.value.sales_order_date),
      sales_order_delivery_date: formatDateTime(
        payload.value.sales_order_delivery_date
      ),
      sales_order_exchange_rate: payload.value.sales_order_exchange_rate,
      sales_order_remarks: payload.value.sales_order_remarks,
      sales_order_ship_to: payload.value.sales_order_ship_to,
      status_id: payload.value.status_id,
      work_place_id: payload.value.work_place_id,
      sales_order_details: await Promise.all(
        payload.value.sales_order_details.map(async (d) => {
          let attachmentBase64: string | null = null;
          let fileName = "";
          // let fileExt = ''

          if (d.so_detail_attachment) {
            attachmentBase64 = await toBase64(d.so_detail_attachment);
            fileName = d.so_detail_attachment.name;
            // fileExt = fileName.split('.').pop() || ''
          }

          return {
            so_detail_id: d?.so_detail_id || null,
            product_id: d.product_id,
            so_detail_additional_price: d.so_detail_additional_price,
            so_detail_buyer_style: d.so_detail_buyer_style,
            so_detail_discount_amount: d.so_detail_discount_amount,
            so_detail_discount_percent: d.so_detail_discount_percent,
            so_detail_flap: d.so_detail_flap,
            so_detail_gusset: d.so_detail_gusset,
            so_detail_length: d.so_detail_length,
            so_detail_plastic: d.so_detail_plastic,
            so_detail_price_basic: d.so_detail_price_basic,
            so_detail_price_print: d.so_detail_price_print,
            so_detail_price_tape: d.so_detail_price_tape,
            so_detail_print: d.so_detail_print,
            so_detail_qty: d.so_detail_qty,
            so_detail_qty_actual: d.so_detail_qty_actual,
            so_detail_remark: d.so_detail_remark,
            so_detail_sort: d.so_detail_sort,
            so_detail_thick: d.so_detail_thick,
            so_detail_under_gusset: d.so_detail_under_gusset,
            so_detail_unit_price: d.so_detail_unit_price,
            so_detail_width: d.so_detail_width,
            unit_id: d.unit_id,
            so_detail_attachment: attachmentBase64,
            so_detail_attach_file_name: fileName,
            so_detail_print_info: d.so_detail_print_info,
          };
        })
      ),
    };
  };

  const countConKG = (p: PayloadDetail, u: Unit) => {
    switch (u) {
      case "kg":
      case "pcs": {
        const A =
          safeNumber(p.so_detail_thick) *
          safeNumber(p.so_detail_width) *
          safeNumber(p.so_detail_plastic);
        const B =
          safeNumber(p.so_detail_length) +
          safeNumber(p.so_detail_flap) +
          safeNumber(p.so_detail_under_gusset);
        const C = p.product_sheet_double ? 2 : 1;
        const res = (A * B * C) / 10_000;

        return Number(res.toFixed(5));
      }
      case "roll": {
        const A =
          safeNumber(p.so_detail_thick) *
          safeNumber(p.so_detail_width) *
          safeNumber(p.so_detail_plastic);
        const B = safeNumber(p.so_detail_length) * 100;
        // const C = safeNumber(p.so_detail_flap) + safeNumber(p.so_detail_under_gusset)
        const D = p.product_sheet_double ? 2 : 1;
        const res = (A * B * D) / 10_000;

        return Number(res.toFixed(5));
      }
      case "meter":
      case "m": {
        const A =
          safeNumber(p.so_detail_thick) *
          safeNumber(p.so_detail_width) *
          safeNumber(p.so_detail_plastic);
        const B = safeNumber(p.so_detail_length) * 100;
        const D = p.product_sheet_double ? 2 : 1;
        const res = (A * B * D) / 10_000;

        return Number(res.toFixed(5));
      }
      case "cm": {
        const A =
          safeNumber(p.so_detail_thick) *
          safeNumber(p.so_detail_width) *
          safeNumber(p.so_detail_plastic);
        const B = safeNumber(p.so_detail_length) / 100;
        const C =
          safeNumber(p.so_detail_flap) + safeNumber(p.so_detail_under_gusset);
        const D = p.product_sheet_double ? 2 : 1;
        const res = (A * B + C * D) / 10_000;

        return Number(res.toFixed(5));
      }
      default:
        console.log("default");
        return 0;
    }
  };

  const countPriceModal = (p: PayloadDetail, u: Unit) => {
    switch (u) {
      case "pcs": {
        const D = countConKG(p, u);
        const E = D * safeNumber(p.so_detail_price_basic);
        const F =
          safeNumber(p.so_detail_width) * safeNumber(p.so_detail_price_tape);
        const G =
          safeNumber(p.so_detail_print) * safeNumber(p.so_detail_price_print);
        const H = safeNumber(p.so_detail_additional_price);
        const res = E + F + G + H;

        return Number(res.toFixed(2));
      }
      case "kg": {
        const E = 1 * safeNumber(p.so_detail_price_basic);
        const F =
          safeNumber(p.so_detail_width) * safeNumber(p.so_detail_price_tape);
        const G =
          safeNumber(p.so_detail_print) * safeNumber(p.so_detail_price_print);
        const H = safeNumber(p.so_detail_additional_price);
        const res = E + F + G + H;

        return Number(res.toFixed(2));
      }
      case "cm": {
        const A =
          safeNumber(p.so_detail_thick) *
          safeNumber(p.so_detail_width) *
          safeNumber(p.so_detail_plastic);
        const E = countConKG(p, u);
        const D = p.product_sheet_double ? 2 : 1;
        const F = (A * 100 * D) / 10_000;
        const G = safeNumber(p.so_detail_additional_price);

        const res = E * F + G;

        return Number(res.toFixed(2));
      }
      case "m":
      case "meter": {
        const B = safeNumber(p.so_detail_length) * 100;
        const E = countConKG(p, u);
        const F = (E * 100 * safeNumber(p.so_detail_price_basic)) / B;
        const G = safeNumber(p.so_detail_additional_price);

        const res = F + G;

        return Number(res.toFixed(2));
      }
      case "roll": {
        const E = countConKG(p, u);
        const F = 1 * safeNumber(p.so_detail_price_basic);
        const res = E + F;

        return Number(res.toFixed(2));
      }
      default:
        return 0;
    }
  };
  const countTotalConsumption = (p: PayloadDetail, u: Unit) => {
    // const margin = Number(p.so_detail_margin_percent) / 100
    const conKg = countConKG(p, u);
    const priceModal = countPriceModal(p, u);
    return Number(conKg * priceModal).toFixed(2);
  };

  const countSubtotal = (p: PayloadDetail, u: Unit) => {
    // const margin = Number(p.so_detail_margin_percent) / 100
    const discount = Number(p.so_detail_discount_amount);
    const unitPrice = Number(p.so_detail_unit_price);

    // console.log('countSubtotal', margin, discount, unitPrice)
    if (unitPrice == 0) {
      return Number(countPriceModal(p, u) - discount).toFixed(2);
    }

    return Number(unitPrice - discount).toFixed(2);
  };

  const countTotalPrice = (p: PayloadDetail, u: Unit) => {
    const subtotal = countSubtotal(p, u);
    const qty = Number(p.so_detail_qty_actual);
    const res = safeNumber(subtotal) * qty;

    // if (res < 0 || isNaN(res) || res == Infinity) {
    //   return 0
    // }

    return Number(res?.toFixed(2));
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

  const formatParams = (params: Params) => {
    if (params.quo_date_from) {
      params.quo_date_from = formatDate(params.quo_date_from);
    }
    if (params.quo_date_to) {
      params.quo_date_to = formatDate(params.quo_date_to);
    }

    return params;
  };

  const bulkApproval = async (ids: number[]) => {
    loading.value = true;
    try {
      const results = await Promise.allSettled(
        ids.map((id) =>
          api.patch<ApiResponse<null>>(`${endpoint}/${id}/approval`, {
            data: {},
          })
        )
      );

      const failed = results.filter((r) => r.status === "rejected");
      if (failed.length === 0) {
        toast.success("Success", "All sales order requisitions approved");
      } else {
        toast.error(
          "Partial Error",
          `${failed.length} of ${ids.length} approvals failed`
        );
      }

      getAll();
      getWidgets();
    } finally {
      loading.value = false;
    }
  };

  return {
    endpoint,
    loading,
    toast,
    api,
    payload,
    widget,
    salesOrders,
    params,
    deletedDetailIds,
    allSalesOrderDetail,
    save,
    update,
    getById,
    getAll,
    getAllDetail,
    getAllSummary,
    mapPayload,
    countConKG,
    countPriceModal,
    countSubtotal,
    countTotalPrice,
    countTotalConsumption,
    clear,
    clearParams,
    getWidgets,
    exportExcel,
    getByIdData,
    bulkApproval,
    resetPayload,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useSalesStore, import.meta.hot));
}
