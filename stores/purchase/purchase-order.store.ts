import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import type {
  PurchaseOrderParams,
  PurchaseOrderAll,
  PurchaseOrderDetail,
  PurchaseOrderPayload,
  PurchaseOrderWidget,
  PurchaseOrderAllDetail,
  PurchaseOrder,
  PurchaseOrderDetailPayload,
} from "~/types/purchase/purchase-order.types";
import { usePurchaseRequestStore } from "./purchase-request.store";
import { useMaterialStore } from "../master/material.store";
import { useProductStore } from "../master/product.store";
import { useSalesStore } from "../sales/sales.store";

export const usePurchaseOrderStore = defineStore("purchase-order", () => {
  const api = useApi();
  const toast = useToast();
  const endpoint = "/api/v1/purchase/purchase-orders";
  const loading = ref(false);
  const purchaseRequestStore = usePurchaseRequestStore();
  const materialStore = useMaterialStore();
  const productStore = useProductStore();
  const salesStore = useSalesStore();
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
    console.log(id);

    try {
      // Ambil data PurchaseOrder dari API
      const res = await api.get<{ data: PurchaseOrder }>(`${endpoint}/${id}`);
      const data = res.data;

      // Ambil semua req_id unik dari detail PO
      const purchaseReqId = Array.from(
        new Set(
          data.purchase_order_details
            .map((d) => d.req_id)
            .filter((id): id is number => id !== null)
        )
      );

      // Ambil data Purchase Request berdasarkan req_id
      const purchaseRequests = await Promise.all(
        purchaseReqId.map((reqId) =>
          purchaseRequestStore.getByIdData(reqId).then((reqRes) => ({
            req_id: reqId,
            reff_no: reqRes.req_no,
            request_details: reqRes.request_details || [],
          }))
        )
      );

      // Map purchase_order_details dengan fetch product/item
      const purchaseOrderDetails = await Promise.all(
        data.purchase_order_details.map(async (d) => {
          const matchedReq = purchaseRequests.find(
            (req) => req.req_id === d.req_id
          );

          const matchedReqDetail = matchedReq?.request_details.find(
            (rd) => rd.req_detail_id === d.req_detail_id
          );

          // Ambil req_detail_qty_reff jika ada
          const reqDetailQtyReff = matchedReqDetail?.req_detail_qty ?? 0;

          let materialName = "";
          let materialCode = "";
          let materialUnit = "";
          let productName = "";
          let productCode = "";
          let productUnit = "";
          let customerPoNo = "";

          if (d.product_id) {
            const product = await productStore.getProductByIdData(d.product_id);
            productName = product?.product_name || "";
            productCode = product?.product_code || "";
            productUnit = product?.unit?.common_code_name || "";

            const sales = await salesStore.getByIdData(d.sales_order_id);
            customerPoNo = sales?.sales_order_customer_po_number || "";

            const item = await materialStore.getByIdData(d.item_id);
            materialName = item?.item_name || "";
            materialCode = item?.item_code || "";
            materialUnit = item?.inventory_unit?.common_code_name || "";
          } else {
            const item = await materialStore.getByIdData(d.item_id);
            materialName = item?.item_name || "";
            materialCode = item?.item_code || "";
            materialUnit = item?.inventory_unit?.common_code_name || "";
          }

          return {
            key: randomString(),
            so_id: d.sales_order_id ?? null,
            so_detail_id: d.so_detail_id ?? null,
            item_id: d.item_id,
            po_detail_price: d.po_detail_price,
            po_detail_qty: d.po_detail_qty,
            po_detail_remark: d.po_detail_remark ?? null, // Tidak ada di API → default null
            po_detail_req_detail_qty: reqDetailQtyReff, // Tidak ada di API → default 0
            product_name: productName ?? null, // Sesuai tipe
            product_code: productCode ?? null, // Sesuai tipe
            product_unit: productUnit ?? null, // Sesuai tipe
            product_id: d.product_id ?? null,
            product_unit_id: null, // Tidak ada di API → default null
            req_detail_id: d.req_detail_id ?? null,
            req_detail_sort: null, // Tidak ada di API → default null
            req_id: d.req_id ?? null,
            customer_po_no: customerPoNo ?? null, // Tidak ada di API → default null
            material_name: materialName ?? null,
            material_code: materialCode ?? null,
            material_unit: materialUnit ?? null,
            ref_no: matchedReq?.reff_no ?? null,
            po_detail_id: d.po_detail_id, // opsional
          } as PurchaseOrderDetailPayload;
        })
      );

      // Set payload utama
      payload.value = {
        currency_id: data.currency_id ?? null,
        is_purchase_order_use_vat: data.is_purchase_order_use_vat ?? false,
        payment_term_id: data.payment_term_id ?? null,
        pph_id: data.pph_id ?? null,
        purchase_order_date: data.purchase_order_date ?? null,
        purchase_order_delivery_date: data.purchase_order_delivery_date ?? null,
        purchase_order_exchange_rate: data.purchase_order_exchange_rate ?? 0,
        purchase_order_remarks: data.purchase_order_remarks ?? null,
        shipping_id: data.shipping_id ?? null,
        status_id: data.status_id ?? null,
        supplier_id: data.supplier_id ?? null,
        type_id: data.type_id ?? null,
        vat_id: data.vat_id ?? null,
        work_place_id: data.work_place_id ?? null,
        purchase_order_exchange_rate_id: null,
        purchase_order_no: data.purchase_order_no ?? null,
        purchase_order_details: purchaseOrderDetails,
      } as PurchaseOrderPayload;
    } catch (err: any) {
      toast.error(
        "Error",
        err?.message || err?.response?.data?.message || "Something went wrong"
      );
    } finally {
      loading.value = false;
    }
  };

  const getByIdData = async (id: number | string) => {
    loading.value = true;

    const res = (await api.get<{ data: PurchaseOrder }>(`${endpoint}/${id}`))
      .data;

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
    console.log("payload", mapPayload());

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
