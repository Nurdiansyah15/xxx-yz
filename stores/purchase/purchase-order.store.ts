import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import type {
  PurchaseOrderParams,
  PurchaseOrderAll,
  PurchaseOrderDetail,
  PurchaseOrderPayload,
  PurchaseOrderWidget,
  PurchaseOrderAllDetail,
} from "~/types/purchase/purchase-order.types";
import { usePurchaseRequestStore } from "./purchase-request.store";

export const usePurchaseOrderStore = defineStore("purchase-order", () => {
  const api = useApi();
  const toast = useToast();
  const endpoint = "/api/v1/purchase/purchase-orders";
  const loading = ref(false);
  const purchaseRequestStore = usePurchaseRequestStore();
  const purchaseOrderAll = ref<NewAPIResponse<PurchaseOrderAll>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const purchaseOrderAllDetail = ref<NewAPIResponse<PurchaseOrderAllDetail>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const payload = ref<PurchaseOrderPayload>({
    currency_id: null,
    is_purchase_order_use_vat: false,
    payment_term_id: null,
    pph_id: null,
    purchase_order_date: null,
    purchase_order_delivery_date: null,
    purchase_order_exchange_rate: 0,
    purchase_order_remarks: null,
    shipping_id: null,
    status_id: null,
    supplier_id: null,
    type_id: null,
    work_place_id: null,
    purchase_order_exchange_rate_id: null,
    purchase_order_no: null,
    purchase_order_details: [],
  });
  const params = ref<PurchaseOrderParams>({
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
  const widget = ref<PurchaseOrderWidget>({
    total_purchase_order: 0,
    total_process: 0,
    total_finished: 0,
    total_partial: 0,
    total_canceled: 0,
    total_price_purchase_order: 0,
    total_price_process: 0,
    total_price_finished: 0,
    total_price_partial: 0,
    total_price_canceled: 0,
  });

  const getAll = async () => {
    loading.value = true;
    await api
      .get<NewAPIResponse<PurchaseOrderAll>>(
        endpoint,
        cleanFilter(params.value)
      )
      .then((res) => {
        purchaseOrderAll.value = res;
        purchaseOrderAll.value.data = purchaseOrderAll.value.data.filter(
          (item) => item !== null
        );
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
      .get<NewAPIResponse<PurchaseOrderAllDetail>>(
        `${endpoint}/details`,
        cleanFilter(params.value)
      )
      .then((res) => (purchaseOrderAllDetail.value = res))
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
      .get<{ data: PurchaseOrderWidget }>(`${endpoint}/widgets`)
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
      .get<{ data: PurchaseOrderDetail }>(`${endpoint}/${id}`)
      .then((res) => {
        const purchaseReqId = Array.from(
          new Set(
            res.data.purchase_order_details
              .map((d) => d.req_id)
              .filter((id): id is number => id !== null)
          )
        );

        return Promise.all(
          purchaseReqId.map((reqId) =>
            purchaseRequestStore.getByIdData(reqId).then((reqRes) => ({
              req_id: reqId,
              reff_no: reqRes.req_no,
              customer_po_no: reqRes.req_customer_po_no,
            }))
          )
        ).then((purchaseRequests) => {
          payload.value = {
            currency_id: res.data.currency_id,
            is_purchase_order_use_vat: res.data.is_purchase_order_use_vat,
            payment_term_id: res.data.payment_term_id,
            pph_id: res.data.pph_id,
            purchase_order_date: res.data.purchase_order_date,
            purchase_order_delivery_date: res.data.purchase_order_delivery_date,
            purchase_order_exchange_rate: res.data.purchase_order_exchange_rate,
            purchase_order_remarks: res.data.purchase_order_remarks,
            shipping_id: res.data.shipping_id,
            status_id: res.data.status_id,
            supplier_id: res.data.supplier_id,
            type_id: res.data.type_id,
            vat_id: res.data.vat_id,
            work_place_id: res.data.work_place_id,
            purchase_order_exchange_rate_id: null,
            purchase_order_no: res.data.purchase_order_no,
            purchase_order_details: res.data.purchase_order_details.map((d) => {
              const matchedReq = purchaseRequests.find(
                (req) => req.req_id === d.req_id
              );
              return {
                key: randomString(),
                so_id: d.so_id,
                item_id: d.item_id,
                po_detail_price: d.po_detail_price,
                po_detail_qty: d.po_detail_qty,
                po_detail_remark: d.po_detail_remark,
                po_detail_req_detail_qty: d.po_detail_req_detail_qty,
                product_id: d?.product_id || null,
                product_unit_id: d?.product_unit_id || null,
                req_detail_id: d.req_detail_id,
                req_detail_sort: d.req_detail_sort,
                req_id: d.req_id,
                unit_id: d.unit_id,
                customer_po_no: matchedReq?.customer_po_no || null,
                material_name: d.item.item_name,
                material_code: d.item.item_code,
                material_unit: d.item?.inventory_unit?.common_code_name,
                po_detail_discount: 0,
                po_detail_discount_percent: 0,
                po_detail_discount_nominal: 0,
                ref_no: matchedReq?.reff_no || null,
              };
            }),
          };
        });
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

    const res = (
      await api.get<{ data: PurchaseOrderDetail }>(`${endpoint}/${id}`)
    ).data;

    return res;
  };

  const save = async () => {
    loading.value = true;
    console.log("payload", mapPayload());

    await api
      .post<ApiResponse<null>>(endpoint, { data: mapPayload() })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Purchase order created successfully"
        );
        navigateTo("/purchases/orders");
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
          res?.message || "Purchase order updated successfully"
        );
        navigateTo("/purchases/orders");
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
    await getAllDetails();
  };

  const mapPayload = () => {
    payload.value.purchase_order_date = formatDateTime(
      payload.value.purchase_order_date
    );
    payload.value.purchase_order_delivery_date = formatDateTime(
      payload.value.purchase_order_delivery_date
    );

    // delete key po_detail_req_detail_qty if 0, only po_detail_qty will deleted, not entire object key
    // delete key po_detail_req_detail_qty if 0, only po_detail_qty will deleted, not entire object key
    payload.value.purchase_order_details =
      payload.value.purchase_order_details.map((d) => {
        if (d.po_detail_req_detail_qty === 0 && !d.req_detail_id) {
          // delete (d as Partial<typeof d>).po_detail_req_detail_qty
          d.po_detail_req_detail_qty = d.po_detail_qty;
        }

        return d;
      });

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
    purchaseOrderAll,
    purchaseOrderAllDetail,
    widget,
    params,
    save,
    getAll,
    update,
    getById,
    getAllDetails,
    clear,
    getWidget,
    exportExcel,
    getByIdData,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(
    acceptHMRUpdate(usePurchaseOrderStore, import.meta.hot)
  );
}
