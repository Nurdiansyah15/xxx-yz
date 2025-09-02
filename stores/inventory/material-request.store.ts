import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import type {
  AllReqMaterialsResponse,
  ReqMaterialDetailsResponse,
  ReqMaterialQueryParams,
  RequestMaterialPayload,
  RequestMaterialPayloadDetail,
  ReqMaterialWidgetResponse,
  ReqMaterialResponse,
  ReqMaterialDetailResponse,
} from "~/types/inventories/material-request.type";
// import type { PayloadDetail } from "~/types/sales/quotation.types";
import { useSalesStore } from "../sales/sales.store";
import { useMaterialStore } from "../master/material.store";
import { useCustomerStore } from "../master/customer.store";

export const useMaterialRequestStore = defineStore("material-request", () => {
  const api = useApi();
  const toast = useToast();
  const endpoint = "/api/v1/inventory/requests";
  const loading = ref(false);
  const materialRequestAll = ref<NewAPIResponse<AllReqMaterialsResponse>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const materialRequestDetail = ref<NewAPIResponse<ReqMaterialDetailsResponse>>(
    {
      data: [],
      meta: {
        current_page: 1,
        per_page: 10,
        total: 0,
        total_pages: 0,
      },
    }
  );
  const payload = ref<RequestMaterialPayload>({
    work_place_id: 0,
    req_material_date: "",
    req_material_due_date: "",
    req_material_detail: [],
    staff_id: null,
    req_material_remark: null,
    req_material_to: null,
    additional_info: {},
  });
  const params = ref<ReqMaterialQueryParams>({});
  const widget = ref<ReqMaterialWidgetResponse>({
    total_approved: 0,
    total_req_material: 0,
    total_waiting: 0,
  });

  const getAll = async () => {
    loading.value = true;
    await api
      .get<NewAPIResponse<AllReqMaterialsResponse>>(
        endpoint,
        formatParams(cleanFilter(params.value))
      )
      .then((res) => {
        materialRequestAll.value = res; //;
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
      .get<NewAPIResponse<ReqMaterialDetailsResponse>>(
        endpoint + "/details",
        formatParams(cleanFilter(params.value))
      )
      .then((res) => {
        materialRequestDetail.value = res;
      })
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
      .get<{ data: ReqMaterialWidgetResponse }>(
        `${endpoint}/widgets`,
        formatParams(cleanFilter(params.value))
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
      .get<{ data: ReqMaterialResponse }>(`${endpoint}/${id}`)
      .then(async (res) => {
        const req_material_detail_payload: RequestMaterialPayloadDetail[] =
          await Promise.all(
            res.data.req_material_details?.map(
              async (
                d: ReqMaterialDetailResponse
              ): Promise<RequestMaterialPayloadDetail> => {
                const salesStore = useSalesStore();
                const materialStore = useMaterialStore();
                const customerStore = useCustomerStore();
                const item = await materialStore.getByIdData(d.item_id);
                const salesOrder =
                  d.sales_order_id != null && d.sales_order_id > 0
                    ? await salesStore.getByIdData(d.sales_order_id)
                    : null;

                if (salesOrder?.buyer_id) {
                  const buyer = await customerStore.fetchCustomerById(
                    salesOrder.buyer_id
                  );
                  salesOrder.buyer = {
                    customer_name: buyer?.name ?? "",
                  };
                }

                return {
                  key: randomString(),
                  item_id: d.item_id,
                  product_id: d.product_id,
                  sales_order_id: d.sales_order_id,
                  so_detail_id: d.so_detail_id,
                  req_material_detail_id: d.req_material_detail_id,
                  req_material_detail_con_qty: d.req_material_detail_con_qty,
                  req_material_detail_qty: d.req_material_detail_qty,
                  req_material_detail_sort: d.req_material_detail_sort,
                  req_material_detail_remarks: d.req_material_detail_remarks,
                  additional_info: {
                    item_code: item.item_code,
                    item_name: item.item_name,
                    item_unit: item.inventory_unit?.common_code_name,
                    so_customer_name: salesOrder?.buyer.customer_name ?? "",
                    so_customer_po_no:
                      salesOrder?.sales_order_customer_po_number ?? "",
                    so_number: salesOrder?.sales_order_number ?? "",
                    balance: d.req_material_detail_balance,
                  },
                };
              }
            ) ?? []
          );

        payload.value = {
          req_material_date: res.data.req_material_date,
          req_material_detail: req_material_detail_payload,
          req_material_due_date: res.data.req_material_due_date,
          work_place_id: res.data.work_place_id,
          req_material_remark: res.data.req_material_remark,
          req_material_to: res.data.req_material_to,
          staff_id: res.data.staff_id,
          additional_info: {
            req_material_no: res.data.req_material_no,
          },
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

  // const getByIdData = async (id: number | string) => {
  //   loading.value = true;
  //   const res = await api.get<{ data: MaterialRequestDetail }>(
  //     `${endpoint}/${id}`
  //   );

  //   await nextTick();

  //   return {
  //     // req_id: id,
  //     // req_date: res.data.req_date,
  //     // req_remarks: res.data.req_remarks,
  //     // req_to: res.data.req_to,
  //     // staff_id: res.data.staff_id,
  //     // work_place_id: res.data.work_place_id,
  //     // req_due_date: res.data.req_due_date,
  //     // req_no: res.data.req_no,
  //     // status_id: res.data.status_id,
  //     // source_type_id: res.data.request_details[0].source_type_id,
  //     // req_customer_po_no: res.data.req_customer_po_number,
  //     // request_details: res.data.request_details.map((d) => {
  //     //   return {
  //     //     key: randomString(),
  //     //     req_detail_id: d.req_detail_id,
  //     //     item_id: d.item_id,
  //     //     req_detail_note: d.req_detail_note,
  //     //     req_detail_qty: d.req_detail_qty,
  //     //     req_detail_qty_reff: d.req_detail_qty_reff,
  //     //     sales_order_id: d.sales_order_id,
  //     //     so_detail_id: d.so_detail_id,
  //     //     source_type_id: d.source_type_id,
  //     //     unit_id: d.unit_id,
  //     //     material_name: d?.item?.item_name,
  //     //     material_code: d?.item?.item_code,
  //     //     material_unit: d?.unit?.common_code_name,
  //     //     customer_po_no: res.data.req_customer_po_number,
  //     //   }
  //     // }),
  //   };
  // };

  const save = async () => {
    loading.value = true;
    await api
      .post<ApiResponse<null>>(endpoint, { data: formatPayload(payload.value) })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Purchase requisitions created successfully"
        );
        navigateTo("/inventories/material-requests");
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
        data: formatPayload(payload.value),
      })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Purchase requisitions updated successfully"
        );
        navigateTo("/inventories/material-requests");
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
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
        toast.success("Success", "All purchase requisitions approved");
      } else {
        toast.error(
          "Partial Error",
          `${failed.length} of ${ids.length} approvals failed`
        );
      }

      getAll();
      getAllDetails();
      getWidget();
    } finally {
      loading.value = false;
    }
  };

  const clear = async () => {
    params.value = {
      date_from: null,
      date_to: null,
      date_type: null,
      limit: 10,
      page: 1,
      search: null,
      req_material_id: null,
      req_material_no: null,
      staff_id: null,
      req_material_to: null,
      status_id: null,
      work_place_id: null,
    };

    await getAll();
  };

  const formatPayload = (payload: RequestMaterialPayload) => {
    payload.req_material_date = formatDateTime(payload.req_material_date);
    payload.req_material_due_date = formatDateTime(
      payload.req_material_due_date
    );
    return payload;
  };

  const formatParams = (params: ReqMaterialQueryParams) => {
    if (params.date_from) {
      params.date_from = formatDateTime(params.date_from);
    }
    if (params.date_to) {
      params.date_to = formatDateTime(params.date_to);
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
    payload,
    materialRequestAll,
    materialRequestDetail,
    widget,
    params,
    save,
    getAll,
    update,
    getById,
    getAllDetails,
    bulkApproval,
    clear,
    getWidget,
    // getByIdData,
    exportExcel,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(
    acceptHMRUpdate(useMaterialRequestStore, import.meta.hot)
  );
}
