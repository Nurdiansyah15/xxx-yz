import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import type {
  AllQuotationDetail,
  AllQuotationSummary,
  Params,
  Payload,
  PayloadDetail,
  Quotation,
  Quotations,
  Widget,
} from "~/types/sales/quotation.types";
import { useProductStore } from "../master/product.store";
import type { Unit } from "~/types/sales/sales.types";

export const useQuotationStore = defineStore("quotations", () => {
  const productStore = useProductStore();
  const endpoint = "/api/v1/order/quotations";
  const loading = ref(false);
  const toast = useToast();
  const api = useApi();
  const quotations = ref<Quotations>({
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
  const payload = ref<Payload>({
    quo_no: null,
    brand_id: null,
    buyer_id: null,
    currency_id: null,
    quo_buyer_style: null,
    quo_date: null,
    quo_expired: null,
    quo_markup_percent: 1,
    quo_exchange_rate: null,
    quo_remarks: null,
    vat_id: null,
    quo_use_vat: false,
    status_id: null,
    quotation_details: [],
  });
  const widget = ref<Widget>({
    data: {
      total_quotation: 0,
      total_price_quotation: 0,
      total_in_progress: 0,
      total_price_in_progress: 0,
      total_approved: 0,
      total_price_approved: 0,
      total_on_hold: 0,
      total_price_on_hold: 0,
      total_cancelled: 0,
      total_price_cancelled: 0,
    },
  });
  const allQuotationDetail = ref<NewAPIResponse<AllQuotationDetail[]>>({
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
  const params = ref<Params>({
    brand_id: null,
    buyer_id: null,
    currency_id: null,
    limit: 10,
    page: 1,
    start_date: null,
    end_date: null,
    expired_from: null,
    expired_to: null,
    quo_no: null,
    search: null,
    sort_by: null,
    sort_type: null,
    vat_id: null,
    date_type: null,
  });
  const paramsDetail = ref<Params>({
    brand_id: null,
    buyer_id: null,
    currency_id: null,
    limit: 10,
    page: 1,
    start_date: null,
    end_date: null,
    expired_from: null,
    expired_to: null,
    quo_no: null,
    search: null,
    sort_by: null,
    sort_type: null,
    vat_id: null,
    date_type: null,
  });
  const allQuotationSummary = ref<NewAPIResponse<AllQuotationSummary[]>>({
    status: "success",
    message: "success",
    status_code: 200,
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });

  const getAll = async () => {
    loading.value = true;
    params.value.quo_no =
      (params.value.quo_no?.length || 0) >= 3 ? params.value.quo_no : null;

    const payload = {
      ...params.value,
      start_date: formatDateTime(params.value.start_date),
      end_date: formatDateTime(params.value.end_date),
    };

    await api
      .get<Quotations>(endpoint, cleanFilter(params.value))
      .then((res) => (quotations.value = res))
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
    params.value.quo_no =
      (params.value.quo_no?.length || 0) >= 3 ? params.value.quo_no : null;

    await api
      .get<Widget>(endpoint + "/widgets")
      .then((res) => (widget.value = res))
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
    paramsDetail.value.quo_no =
      (paramsDetail.value.quo_no?.length || 0) >= 3
        ? paramsDetail.value.quo_no
        : null;
    // console.log('getAllDetail', {clean: cleanFilter(params.value), params: params.value})

    await api
      .get<NewAPIResponse<AllQuotationDetail[]>>(
        endpoint + "/details",
        cleanFilter(paramsDetail.value)
      )
      .then((res) => (allQuotationDetail.value = res))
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
    params.value.quo_no =
      (params.value.quo_no?.length || 0) >= 3 ? params.value.quo_no : null;

    await api
      .get<NewAPIResponse<AllQuotationSummary[]>>(
        endpoint + "/details",
        cleanFilter(params.value)
      )
      .then((res) => (allQuotationSummary.value = res))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getById = async (id: number) => {
    loading.value = true;
    await api
      .get<ApiResponse<Quotation>>(`${endpoint}/${id}`)
      .then(async (res) => {
        const details = await Promise.all(
          res.data?.quotation_details?.map(async (d) => {
            const product = await productStore.getProductByIdData(d.product_id);

            await nextTick();

            return {
              key: randomString(),
              quo_detail_id: d.quo_detail_id,
              product_id: d.product_id,
              quo_detail_additional_price: d.quo_detail_additional_price,
              quo_detail_buyer_style: d.quo_detail_buyer_style,
              quo_detail_discount_amount: d.quo_detail_discount_amount,
              quo_detail_discount_percent: d.quo_detail_discount_percent,
              quo_detail_flap: d.quo_detail_flap,
              quo_detail_gusset: d.quo_detail_gusset,
              quo_detail_length: d.quo_detail_length,
              quo_detail_margin_percent: d.quo_detail_margin_percent,
              quo_detail_price: d.quo_detail_price_basic,
              quo_detail_price_basic: d.quo_detail_price_basic,
              quo_detail_price_print: d.quo_detail_price_print,
              quo_detail_price_unit: d.quo_detail_unit_price,
              quo_detail_price_tape: d.quo_detail_price_tape,
              quo_detail_print: d.quo_detail_print,
              quo_detail_qty: d.quo_detail_qty,
              quo_detail_remark: d.quo_detail_remark,
              quo_detail_sort: d.quo_detail_sort,
              quo_detail_thick: d.quo_detail_thick,
              quo_detail_under_gusset: d.quo_detail_under_gusset,
              quo_detail_width: d.quo_detail_width,
              product_name: product.product_name || null,
              product_code: product.product_code || null,
              product_unit: product?.unit?.common_code_name,
              product_plastic_type: product?.plastic_type?.common_code_name,
              quo_detail_plastic:
                product?.product_plastic ||
                product?.plastic_type?.common_code_number_value_1 ||
                0,
              quo_detail_price_modal: d.quo_detail_price_con_modal,
              product_seal_tape: product.product_seal_tape || false,
              product_sheet_double: product?.product_double || false,
              // quo_detail_plastic_mass: d.quo_detail_plastic_mass,
              quo_detail_unit_price: d.quo_detail_unit_price,
              unit_id: d.unit_id,
              quo_detail_print_info: d.quo_detail_print_info,
            };
          }) ?? []
        );

        payload.value = {
          brand_id: res.data.brand_id,
          buyer_id: res.data.buyer_id,
          currency_id: res.data.currency_id,
          quo_buyer_style: res.data.quo_buyer_style,
          quo_date: res.data.quo_date,
          quo_no: res.data.quo_no,
          quo_exchange_rate: res.data.quo_exchange_rate,
          quo_expired: res.data.quo_expired || null,
          quo_remarks: res.data.quo_remarks || null,
          quo_use_vat: false,
          vat_id: res.data.vat_id,
          quo_markup_percent: res.data.quo_markup_percent,
          quo_status: res.data?.quo_status || "IN PROGRESS",
          status_id: res.data?.status_id,
          quotation_details: details,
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

  const save = async () => {
    loading.value = true;
    await api
      .post<ApiResponse<null>>(endpoint, { data: formatPayload() })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Quotation created successfully"
        );
        navigateTo("/order/quotations");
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
      .put<ApiResponse<null>>(`${endpoint}/${id}`, { data: formatPayload() })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Quotation updated successfully"
        );
        navigateTo("/order/quotations");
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
    loading.value = true;
    params.value = {
      brand_id: null,
      buyer_id: null,
      currency_id: null,
      limit: 10,
      page: 1,
      start_date: null,
      end_date: null,
      expired_from: null,
      expired_to: null,
      quo_no: null,
      search: null,
      sort_by: null,
      sort_type: null,
      vat_id: null,
      date_type: null,
    };
    await api
      .get<Quotations>(endpoint)
      .then((res) => (quotations.value = res))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const formatPayload = () => {
    payload.value.quo_buyer_style =
      payload.value.quotation_details[0].quo_detail_buyer_style;
    payload.value.quo_date = formatDateTime(payload.value.quo_date);
    payload.value.quo_expired = formatDateTime(payload.value.quo_expired);

    // delete object key in payload.value.quotation_details
    payload.value.quotation_details = payload.value.quotation_details.map(
      (d: PayloadDetail) => {
        // const { key, product_code, product_name, product_plastic_type, product_seal_tape, product_unit, ...rest } = d
        d.quo_detail_print = d.quo_detail_print
          ? d.quo_detail_print
          : d.quo_detail_price_print;

        return d;
      }
    );

    return payload.value;
  };

  const countConKG = (p: PayloadDetail, unit: Unit) => {
    switch (unit) {
      case "kg":
      case "pcs": {
        const A =
          safeNumber(p.quo_detail_thick) *
          safeNumber(p.quo_detail_width) *
          safeNumber(p.quo_detail_plastic);
        const B =
          safeNumber(p.quo_detail_length) +
          safeNumber(p.quo_detail_flap) +
          safeNumber(p.quo_detail_under_gusset);
        const C = p.product_sheet_double ? 2 : 1;
        const res = (A * B * C) / 10_000;

        return Number(res.toFixed(5));
      }
      case "roll": {
        const A =
          safeNumber(p.quo_detail_thick) *
          safeNumber(p.quo_detail_width) *
          safeNumber(p.quo_detail_plastic);
        const B = safeNumber(p.quo_detail_length) * 100;
        // const C = safeNumber(p.quo_detail_flap) + safeNumber(p.quo_detail_under_gusset)
        const D = p.product_sheet_double ? 2 : 1;
        const res = (A * B * D) / 10_000;

        return Number(res.toFixed(5));
      }
      case "meter":
      case "m": {
        const A =
          safeNumber(p.quo_detail_thick) *
          safeNumber(p.quo_detail_width) *
          safeNumber(p.quo_detail_plastic);
        const B = safeNumber(p.quo_detail_length) * 100;
        const D = p.product_sheet_double ? 2 : 1;
        const res = (A * B * D) / 10_000;

        return Number(res.toFixed(5));
      }
      case "cm": {
        const A =
          safeNumber(p.quo_detail_thick) *
          safeNumber(p.quo_detail_width) *
          safeNumber(p.quo_detail_plastic);
        const B = safeNumber(p.quo_detail_length) / 100;
        const C =
          safeNumber(p.quo_detail_flap) + safeNumber(p.quo_detail_under_gusset);
        const D = p.product_sheet_double ? 2 : 1;
        const res = (A * B + C * D) / 10_000;

        return Number(res.toFixed(5));
      }
      default:
        console.log("default");
        return 0;
    }
  };

  const countPriceModal = (p: PayloadDetail, unit: Unit) => {
    switch (unit) {
      case "pcs": {
        const D = countConKG(p, unit);
        const E = D * safeNumber(p.quo_detail_price_basic);
        const F =
          safeNumber(p.quo_detail_width) * safeNumber(p.quo_detail_price_tape);
        const G =
          safeNumber(p.quo_detail_print) * safeNumber(p.quo_detail_price_print);
        const H = safeNumber(p.quo_detail_additional_price);
        const res = E + F + G + H;

        return Number(res.toFixed(2));
      }
      case "kg": {
        const E = 1 * safeNumber(p.quo_detail_price_basic);
        const F =
          safeNumber(p.quo_detail_width) * safeNumber(p.quo_detail_price_tape);
        const G =
          safeNumber(p.quo_detail_print) * safeNumber(p.quo_detail_price_print);
        const H = safeNumber(p.quo_detail_additional_price);
        const res = E + F + G + H;

        return Number(res.toFixed(2));
      }
      case "cm": {
        const A =
          safeNumber(p.quo_detail_thick) *
          safeNumber(p.quo_detail_width) *
          safeNumber(p.quo_detail_plastic);
        const E = countConKG(p, unit);
        const D = p.product_sheet_double ? 2 : 1;
        const F = (A * 100 * D) / 10_000;
        const G = safeNumber(p.quo_detail_additional_price);

        const res = E * F + G;

        return Number(res.toFixed(2));
      }
      case "m":
      case "meter": {
        const B = safeNumber(p.quo_detail_length) * 100;
        const E = countConKG(p, unit);
        const F = (E * 100 * safeNumber(p.quo_detail_price_basic)) / B;
        const G = safeNumber(p.quo_detail_additional_price);

        const res = F + G;

        return Number(res.toFixed(2));
      }
      case "roll": {
        const E = countConKG(p, unit);
        const F = 1 * safeNumber(p.quo_detail_price_basic);
        const res = E + F;

        return Number(res.toFixed(2));
      }
      default:
        return 0;
    }
  };

  const countSubtotal = (p: PayloadDetail, unit: Unit) => {
    const margin = Number(p.quo_detail_margin_percent) / 100;
    const discount = Number(p.quo_detail_discount_amount);
    const unitPrice = Number(p.quo_detail_unit_price);

    if (unitPrice == 0) {
      return Number(countPriceModal(p, unit) * (1 + margin) - discount).toFixed(
        2
      );
    }

    return Number(unitPrice - discount).toFixed(2);
  };

  const countTotalPrice = (p: PayloadDetail, unit: Unit) => {
    const subtotal = countSubtotal(p, unit);
    const qty = safeNumber(p.quo_detail_qty);
    const res = safeNumber(subtotal) * safeNumber(qty);

    return Number(res.toFixed(2));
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
    endpoint,
    loading,
    toast,
    api,
    quotations,
    payload,
    getAll,
    getById,
    save,
    update,
    params,
    clear,
    countConKG,
    countPriceModal,
    countSubtotal,
    countTotalPrice,
    widget,
    getWidget,
    getAllDetails,
    allQuotationDetail,
    getAllSummary,
    allQuotationSummary,
    paramsDetail,
    exportExcel,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useQuotationStore, import.meta.hot));
}
