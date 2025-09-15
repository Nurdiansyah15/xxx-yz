import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
// import type {
//   InventoryInQueryParams,
//   AllInventoryInsResponse,
//   InventoryInDetailsResponse,
//   InventoryInResponse,
//   InventoryInPayload,
//   InventoryInDetailPayload,
//   InventoryInDetailResponse,
// } from "~/types/inventories/inventory-in.type";
import type {
  AllInventoryOutsResponse,
  InventoryOutDetailPayload,
  InventoryOutDetailResponse,
  InventoryOutDetailsResponse,
  InventoryOutPayload,
  InventoryOutQueryParams,
  InventoryOutResponse,
} from "~/types/inventories/inventory-out.type";
import { useCustomerStore } from "../master/customer.store";
import { useProductStore } from "../master/product.store";
import { useSalesStore } from "../sales/sales.store";
import { useCommonCodeStore } from "../master/common-code.store";
import { useMaterialStore } from "../master/material.store";
import { useInventoryInStore } from "./inventory-in.store";
import { useMaterialRequestStore } from "./material-request.store";

export const useInventoryOutStore = defineStore("inventory-outs", () => {
  const api = useApi();
  const toast = useToast();
  const customerStore = useCustomerStore();
  const productStore = useProductStore();
  const salesStore = useSalesStore();
  const commonCodeStore = useCommonCodeStore();
  const materialStore = useMaterialStore();
  const inventoryInStore = useInventoryInStore();
  const materialRequestStore = useMaterialRequestStore();
  const endpoint = "/api/v1/inventory/inventory-outs";
  const loading = ref(false);
  const inventoryOut = ref<InventoryOutResponse>({
    inv_out_id: 0,
    io_type_id: 0,
    currency_id: 0,
    customer_id: 0,
    work_place_id: 0,
    warehouse_id: 0,
    destination_id: 0,
    document_type_id: 0,
    vat_id: 0,
    pph_id: 0,
    inv_out_no: "",
    inv_out_date: "",
    inv_out_do_date: "",
    inv_out_do_no: "",
    inv_out_invoice_date: "",
    inv_out_invoice_no: "",
    inv_out_aju_no: "",
    inv_out_doc_date: "",
    inv_out_doc_no: "",
    inv_out_remark: "",
    inv_out_total_qty: 0,
    inv_out_sub_total: 0,
    inv_out_disc_percent: 0,
    inv_out_disc_amount: 0,
    is_inv_out_use_vat: false,
    inv_out_exchange_rate: 0,
    inv_out_vat_percent: 0,
    inv_out_vat_total: 0,
    inv_out_pph_percent: 0,
    inv_out_pph_total: 0,
    inv_out_total: 0,
    inv_out_detail: [],
  });
  const allInventoryOuts = ref<NewAPIResponse<AllInventoryOutsResponse>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const inventoryOutDetails = ref<NewAPIResponse<InventoryOutDetailsResponse>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const inventoryOutPayload = ref<InventoryOutPayload>({
    inv_out_no: "",
    inv_out_date: "", // format YYYY-MM-DD
    io_type_id: null,
    currency_id: null,
    customer_id: null,
    work_place_id: null,
    warehouse_id: null,
    destination_id: null,
    document_type_id: null,
    inv_out_exchange_rate: 0,
    is_inv_out_use_vat: false,
    inv_out_do_date: null,
    inv_out_do_no: null,
    inv_out_invoice_date: null,
    inv_out_invoice_no: null,
    inv_out_aju_no: null,
    inv_out_doc_date: null,
    inv_out_doc_no: null,
    inv_out_remark: null,
    inv_out_disc_percent: 0,
    inv_out_disc_amount: 0,
    inv_out_detail: [],
  });

  const params = ref<InventoryOutQueryParams>({});

  const calculateDetailBalance = (detail: InventoryOutDetailPayload) => {
    if (detail.inv_in_detail_id) {
      return (
        detail.static_payload?.reference_qty || 0 - detail.inv_out_detail_qty
      );
    }

    return "-";
  };

  const calculateDetailTotal = (detail: InventoryOutDetailPayload) => {
    return detail.inv_out_detail_qty * detail.inv_out_detail_price;
  };

  const calculateTotalQty = computed(() => {
    return (
      inventoryOutPayload.value?.inv_out_detail?.reduce(
        (total, detail) => total + detail.inv_out_detail_qty,
        0
      ) ?? 0
    );
  });

  const calculateSubTotal = computed(() => {
    return (
      inventoryOutPayload.value?.inv_out_detail?.reduce(
        (total, detail) =>
          total + detail.inv_out_detail_qty * detail.inv_out_detail_price,
        0
      ) ?? 0
    );
  });

  const calculateDiscount = computed(() => {
    return 0;
  });

  const calculateVat = computed(() => {
    if (inventoryOutPayload.value?.is_inv_out_use_vat) {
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
      .get<NewAPIResponse<AllInventoryOutsResponse>>(
        endpoint,
        formatParams(cleanFilter(params.value))
      )
      .then((res) => {
        allInventoryOuts.value = res; //;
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
      .get<NewAPIResponse<InventoryOutDetailsResponse>>(
        endpoint + "/details",
        formatParams(cleanFilter(params.value))
      )
      .then((res) => {
        inventoryOutDetails.value = res;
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

    console.log("🚀 ~ getById ~ id:", id);

    await api
      .get<{ data: InventoryOutResponse }>(`${endpoint}/${id}`)
      .then(async (res) => {
        const inv_out_detail_update_payload: InventoryOutDetailPayload[] =
          await Promise.all(
            res.data.inv_out_detail?.map(
              async (
                d: InventoryOutDetailResponse
              ): Promise<InventoryOutDetailPayload> => {
                // default values
                let materialName = "";
                let materialCode = "";
                let materialUnit = "";
                let materialDesc = "";
                let materialHscode = "";
                let productName = "";
                let productCode = "";
                let productUnit = "";
                let customerPoNo = "";
                let customerName = "";
                let reffNumber = "";

                if (d.product_id && d.sales_order_id) {
                  // ambil product
                  const product = await productStore.getProductByIdData(
                    d.product_id
                  );
                  productName = product?.product_name || "";
                  productCode = product?.product_code || "";
                  productUnit = product?.unit?.common_code_name || "";

                  // ambil item/material
                  const item = await materialStore.getByIdData(d.item_id);
                  materialName = item?.item_name || "";
                  materialCode = item?.item_code || "";
                  materialUnit = item?.inventory_unit?.common_code_name || "";
                  materialDesc = item?.item_description || "";
                  const hscodeId = item?.hs_code_id;
                  if (hscodeId) {
                    const hscode = await commonCodeStore.getCommonCodeById(
                      hscodeId
                    );
                    materialHscode = hscode?.name || "";
                  }

                  // ambil sales order
                  const sales = await salesStore.getByIdData(d.sales_order_id);
                  customerPoNo = sales?.sales_order_customer_po_number || "";

                  // ambil customer
                  if (sales?.buyer_id) {
                    const getCustomer = await customerStore.fetchCustomerById(
                      sales.buyer_id
                    );
                    customerName = getCustomer?.name || "";
                  }
                } else {
                  // kalau tanpa product/sales order → ambil item saja
                  const item = await materialStore.getByIdData(d.item_id);
                  materialName = item?.item_name || "";
                  materialCode = item?.item_code || "";
                  materialUnit = item?.inventory_unit?.common_code_name || "";
                  materialDesc = item?.item_description || "";
                  const hscodeId = item?.hs_code_id;
                  if (hscodeId) {
                    const hscode = await commonCodeStore.getCommonCodeById(
                      hscodeId
                    );
                    materialHscode = hscode?.name || "";
                  }
                }

                if (d.inv_in_id) {
                  const invIn = await inventoryInStore.getByIdData(d.inv_in_id);
                  reffNumber = invIn?.inv_in_no || "";
                } else if (d.req_material_id) {
                  const reqMaterial = await materialRequestStore.getByIdData(
                    d.req_material_id
                  );
                  reffNumber = reqMaterial?.req_material_no || "";
                } else {
                  reffNumber = "";
                }

                return {
                  key: String(d.inv_out_detail_id),
                  inv_in_id: d.inv_in_id,
                  inv_in_detail_id: d.inv_in_detail_id,
                  req_material_id: d.req_material_id,
                  req_material_detail_id: d.req_material_detail_id,
                  sales_order_id: d.sales_order_id,
                  so_detail_id: d.so_detail_id,
                  product_id: d.product_id,
                  item_id: d.item_id,
                  document_type_id: d.document_type_id,
                  inv_out_detail_sort: d.inv_out_detail_sort,
                  inv_out_detail_qty: d.inv_out_detail_qty,
                  inv_out_detail_price: d.inv_out_detail_price,
                  inv_out_detail_aju_no: d.inv_out_detail_aju_no,
                  inv_out_detail_doc_date: d.inv_out_detail_doc_date,
                  inv_out_detail_doc_no: d.inv_out_detail_doc_no,
                  inv_out_detail_remark: d.inv_out_detail_remark,
                  static_payload: {
                    so_customer_po_no: customerPoNo,
                    so_customer_name: customerName,
                    reference_qty: d.inv_out_detail_reff_qty ?? null,
                    product_name: productName,
                    product_code: productCode,
                    product_unit: productUnit,
                    item_name: materialName,
                    item_code: materialCode,
                    item_unit: materialUnit,
                    item_description: materialDesc,
                    hs_code: materialHscode,
                    refference_no: reffNumber,
                  },
                };
              }
            ) ?? []
          );

        inventoryOutPayload.value = {
          inv_out_no: res.data.inv_out_no,
          inv_out_date: res.data.inv_out_date,
          io_type_id: res.data.io_type_id,
          currency_id: res.data.currency_id,
          customer_id: res.data.customer_id,
          work_place_id: res.data.work_place_id,
          warehouse_id: res.data.warehouse_id,
          destination_id: res.data.destination_id,
          document_type_id: res.data.document_type_id,
          inv_out_exchange_rate: res.data.inv_out_exchange_rate,
          is_inv_out_use_vat: res.data.is_inv_out_use_vat,
          inv_out_do_date: res.data.inv_out_do_date,
          inv_out_do_no: res.data.inv_out_do_no,
          inv_out_invoice_date: res.data.inv_out_invoice_date,
          inv_out_invoice_no: res.data.inv_out_invoice_no,
          inv_out_aju_no: res.data.inv_out_aju_no,
          inv_out_doc_date: res.data.inv_out_doc_date,
          inv_out_doc_no: res.data.inv_out_doc_no,
          inv_out_remark: res.data.inv_out_remark,
          inv_out_disc_percent: res.data.inv_out_disc_percent,
          inv_out_disc_amount: res.data.inv_out_disc_amount,
          inv_out_detail: inv_out_detail_update_payload,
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
      .post<ApiResponse<null>>(endpoint, {
        data: formatPayload(inventoryOutPayload.value),
      })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Purchase requisitions created successfully"
        );
        navigateTo("/inventories/outs");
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
        data: formatPayload(inventoryOutPayload.value),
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

  const formatPayload = (payload: InventoryOutPayload) => {
    payload.inv_out_date = formatDateTime(payload.inv_out_date);
    payload.inv_out_do_date = formatDateTime(payload.inv_out_do_date);
    payload.inv_out_doc_date = formatDateTime(payload.inv_out_doc_date);
    payload.inv_out_invoice_date = formatDateTime(payload.inv_out_invoice_date);

    const inv_out_detail = payload.inv_out_detail?.map((d) => ({
      ...d,
      inv_out_detail_doc_date: formatDateTime(d.inv_out_detail_doc_date),
    }));

    payload.inv_out_detail = inv_out_detail;

    return payload;
  };

  const formatParams = (params: InventoryOutQueryParams) => {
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
    inventoryOut,
    allInventoryOuts,
    inventoryOutDetails,
    inventoryOutPayload,
    params,
    getAll,
    getAllDetails,
    getById,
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
  import.meta.hot.accept(
    acceptHMRUpdate(useInventoryOutStore, import.meta.hot)
  );
}
