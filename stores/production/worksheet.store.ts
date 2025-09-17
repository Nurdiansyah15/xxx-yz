import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import { useCustomerStore } from "../master/customer.store";
import type {
  AllWorksheetsResponse,
  UpdateWorksheetDetailDto,
  UpdateWorksheetDto,
  WorksheetDetailResponse,
  WorksheetQueryParams,
  WorksheetResponse,
} from "~/types/production/worksheet.types";
import type { SalesOrder, SalesOrderDetail } from "~/types/order/sales.types";
import { useSalesStore } from "../order/sales.store";
import { useProductStore } from "../master/product.store";
import { useCommonCodeStore } from "../master/common-code.store";

export const useWorksheetStore = defineStore("worksheet-store", () => {
  const api = useApi();
  const toast = useToast();
  const endpoint = "/api/v1/production/worksheets";
  const loading = ref(false);
  const allWorksheets = ref<NewAPIResponse<AllWorksheetsResponse>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const payload = ref<UpdateWorksheetDto>({
    sales_order_id: 0,
    work_place_id: 0,
    status_id: 0,
    sales_order: {
      buyer: { customer_name: "" },
      brand: { customer_name: "" },
    } as SalesOrder,
    worksheet_details: [],
  });
  const params = ref<WorksheetQueryParams>({});

  const getAll = async () => {
    loading.value = true;
    await api
      .get<NewAPIResponse<AllWorksheetsResponse>>(
        endpoint,
        formatParams(cleanFilter(params.value))
      )
      .then((res) => {
        allWorksheets.value = res; //;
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
    try {
      const res = await api.get<{ data: WorksheetResponse }>(
        `${endpoint}/${id}`
      );

      const salesStore = useSalesStore();
      const customerStore = useCustomerStore();
      const productStore = useProductStore();
      const commonCodeStore = useCommonCodeStore();

      const salesOrder = await salesStore.getByIdData(res.data.sales_order_id);

      if (salesOrder?.buyer_id) {
        const buyer = await customerStore.fetchCustomerById(
          salesOrder.buyer_id
        );
        salesOrder.buyer = { customer_name: buyer?.name ?? "" };
      }

      if (salesOrder?.brand_id) {
        const brand = await customerStore.fetchCustomerById(
          salesOrder.brand_id
        );
        salesOrder.brand = { customer_name: brand?.name ?? "" };
      }

      const detail: UpdateWorksheetDetailDto[] = await Promise.all(
        res.data.worksheet_details.map(async (d: WorksheetDetailResponse) => {
          const so_detail = salesOrder.sales_order_details.find(
            (sod) => sod.so_detail_id === d.so_detail_id
          );

          let product = {
            product_id: 0,
            product_code: "",
            product_name: "",
            product_unit: "",
          };

          if (
            so_detail?.product_id &&
            so_detail.product_id > 0 &&
            so_detail?.unit_id &&
            so_detail.unit_id > 0
          ) {
            const p = await productStore.getProductByIdData(
              so_detail.product_id
            );
            const u = await commonCodeStore.getCommonCodeById(
              so_detail.unit_id
            );
            if (p) {
              product = {
                product_id: p.product_id ?? 0,
                product_code: p.product_code ?? "",
                product_name: p.product_name ?? "",
                product_unit: u?.name ?? "",
              };
            }
          }

          return {
            so_detail: so_detail ?? null,
            so_detail_id: d.so_detail_id,
            worksheet_id: d.worksheet_id,
            worksheet_detail_id: d.worksheet_detail_id,
            product,
          };
        })
      );

      payload.value = {
        sales_order_id: res.data.sales_order_id,
        work_place_id: res.data.work_place_id,
        status_id: res.data.status_id,
        worksheet_number: res.data.worksheet_number,
        worksheet_date: res.data.worksheet_date,
        worksheet_machine_number: res.data.worksheet_machine_number,
        worksheet_remarks: res.data.worksheet_remarks,
        worksheet_schedule_from: res.data.worksheet_schedule_from,
        worksheet_schedule_to: res.data.worksheet_schedule_to,
        worksheet_shift: res.data.worksheet_shift,
        sales_order: salesOrder,
        worksheet_details: detail,
      };
    } catch (err: any) {
      toast.error(
        "Error",
        err?.message || err?.response?.data?.message || "Something went wrong"
      );
    } finally {
      loading.value = false;
    }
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

  // const save = async () => {
  //   loading.value = true;
  //   await api
  //     .post<ApiResponse<null>>(endpoint, { data: formatPayload(payload.value) })
  //     .then((res) => {
  //       toast.success(
  //         "Success",
  //         res?.message || "Purchase requisitions created successfully"
  //       );
  //       navigateTo("/production/worksheet");
  //     })
  //     .catch((err) =>
  //       toast.error(
  //         "Error",
  //         err?.message || err?.response?.data?.message || "Something went wrong"
  //       )
  //     )
  //     .finally(() => (loading.value = false));
  // };

  const update = async (id: number | string) => {
    loading.value = true;
    await api
      .put<ApiResponse<null>>(`${endpoint}/${id}`, {
        data: formatPayload(payload.value),
      })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Work sheet updated successfully"
        );
        // navigateTo("/production/worksheet");
        getById(id);
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  // const bulkApproval = async (ids: number[]) => {
  //   loading.value = true;
  //   try {
  //     const results = await Promise.allSettled(
  //       ids.map((id) =>
  //         api.patch<ApiResponse<null>>(`${endpoint}/${id}/approval`, {
  //           data: {},
  //         })
  //       )
  //     );

  //     const failed = results.filter((r) => r.status === "rejected");
  //     if (failed.length === 0) {
  //       toast.success("Success", "All purchase requisitions approved");
  //     } else {
  //       toast.error(
  //         "Partial Error",
  //         `${failed.length} of ${ids.length} approvals failed`
  //       );
  //     }

  //     getAll();
  //     getAllDetails();
  //     getWidget();
  //   } finally {
  //     loading.value = false;
  //   }
  // };

  const updateSchedule = async (id: number | string) => {
    loading.value = true;
    await api
      .patch<ApiResponse<null>>(`${endpoint}/${id}/schedule`, {
        data: formatPayload(payload.value),
      })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Work sheet schedule updated successfully"
        );
        getById(id);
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
  };

  const clearUpdatePayload = (id: number) => {
    payload.value = {
      sales_order_id: 0,
      work_place_id: 0,
      status_id: 0,
      sales_order: {
        buyer: { customer_name: "" },
        brand: { customer_name: "" },
      } as SalesOrder,
      worksheet_details: [],
    };

    getById(id);
  };

  const formatPayload = (payload: UpdateWorksheetDto) => {
    if (payload.worksheet_schedule_from)
      payload.worksheet_schedule_from = formatDateTime(
        payload.worksheet_schedule_from
      );
    if (payload.worksheet_schedule_to)
      payload.worksheet_schedule_to = formatDateTime(
        payload.worksheet_schedule_to
      );
    return payload;
  };

  const formatParams = (params: WorksheetQueryParams) => {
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
    allWorksheets,
    payload,
    params,
    getAll,
    getById,
    update,
    clear,
    clearUpdatePayload,
    exportExcel,
    loading,
    updateSchedule,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useWorksheetStore, import.meta.hot));
}
