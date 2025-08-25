import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import type {
  MaterialRequestAll,
  MaterialRequestDetail,
  MaterialRequestParams,
  MaterialRequestPayload,
  MaterialRequestWidget,
} from "~/types/inventories/material-request.type";
import { toMaterialRequestPayload } from "~/utils/mappers/material-request.mapper";
import { useAuthStore } from "../auth/auth.store";

export const useMaterialRequestStore = defineStore("material-request", () => {
  const api = useApi();
  const toast = useToast();
  const endpoint = "/api/v1/inventory/requests";
  const loading = ref(false);
  const auth = useAuthStore()
  const { user } = storeToRefs(auth)
  const materialRequestAll = ref<NewAPIResponse<MaterialRequestAll>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const payload = ref<MaterialRequestPayload>({
    approval_id: null,
    req_material_date: null,
    req_material_due_date: null,
    req_material_no: null,
    req_material_remark: null,
    req_material_staff: null,
    req_material_to: null,
    status_id: null,
    work_place_id: null,
    req_material_detail: [],
  });
  const params = ref<MaterialRequestParams>({
    date_form: null,
    date_to: null,
    date_type: null,
    limit: 10,
    page: 1,
    search: null,
    req_material_id: null,
    req_material_no: null,
    req_material_staff: null,
    req_material_to: null,
    status_id: null,
    work_place_id: null,
  });
  const widget = ref<MaterialRequestWidget>({
    total_request: 0,
    total_in_progress: 0,
    total_approved: 0,
    total_on_hold: 0,
    total_cancelled: 0,
    total_price_request: 0,
    total_price_in_progress: 0,
    total_price_approved: 0,
    total_price_on_hold: 0,
    total_price_cancelled: 0,
  });

  const getAll = async () => {
    loading.value = true;
    await api
      .get<NewAPIResponse<MaterialRequestAll>>(
        endpoint,
        cleanFilter(params.value)
      )
      .then((res) => (materialRequestAll.value = res))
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
      .get<NewAPIResponse<MaterialRequestAll>>(
        endpoint,
        cleanFilter(params.value)
      )
      .then((res) => (materialRequestAll.value = res))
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
      .get<{ data: MaterialRequestWidget }>(
        `${endpoint}/widgets`,
        cleanFilter(params.value)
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
      .get<{ data: MaterialRequestDetail }>(`${endpoint}/${id}`)
      .then((_res) => {
        // payload.value = {
        //   req_date: res.data.req_date,
        //   req_remarks: res.data.req_remarks,
        //   req_to: res.data.req_to,
        //   staff_id: res.data.staff_id,
        //   work_place_id: res.data.work_place_id,
        //   req_due_date: res.data.req_due_date,
        //   req_no: res.data.req_no,
        //   status_id: res.data.status_id,
        //   source_type_id: res.data.request_details[0].source_type_id,
        //   req_customer_po_no: res.data.req_customer_po_number,
        //   request_details: res.data.request_details.map((d) => {
        //     return {
        //       key: randomString(),
        //       req_detail_id: d.req_detail_id,
        //       item_id: d.item_id,
        //       req_detail_note: d.req_detail_note,
        //       req_detail_qty: d.req_detail_qty,
        //       req_detail_qty_reff: d.req_detail_qty_reff,
        //       sales_order_id: d.sales_order_id,
        //       so_detail_id: d.so_detail_id,
        //       source_type_id: d.source_type_id,
        //       unit_id: d.unit_id,
        //       material_name: d?.item?.item_name,
        //       material_code: d?.item?.item_code,
        //       material_unit: d?.unit?.common_code_name,
        //       customer_po_no: res.data.req_customer_po_number,
        //     }
        //   }),
        // }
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
    const _res = await api.get<{ data: MaterialRequestDetail }>(
      `${endpoint}/${id}`
    );

    await nextTicck();

    return {
      // req_id: id,
      // req_date: res.data.req_date,
      // req_remarks: res.data.req_remarks,
      // req_to: res.data.req_to,
      // staff_id: res.data.staff_id,
      // work_place_id: res.data.work_place_id,
      // req_due_date: res.data.req_due_date,
      // req_no: res.data.req_no,
      // status_id: res.data.status_id,
      // source_type_id: res.data.request_details[0].source_type_id,
      // req_customer_po_no: res.data.req_customer_po_number,
      // request_details: res.data.request_details.map((d) => {
      //   return {
      //     key: randomString(),
      //     req_detail_id: d.req_detail_id,
      //     item_id: d.item_id,
      //     req_detail_note: d.req_detail_note,
      //     req_detail_qty: d.req_detail_qty,
      //     req_detail_qty_reff: d.req_detail_qty_reff,
      //     sales_order_id: d.sales_order_id,
      //     so_detail_id: d.so_detail_id,
      //     source_type_id: d.source_type_id,
      //     unit_id: d.unit_id,
      //     material_name: d?.item?.item_name,
      //     material_code: d?.item?.item_code,
      //     material_unit: d?.unit?.common_code_name,
      //     customer_po_no: res.data.req_customer_po_number,
      //   }
      // }),
    };
  };

  const save = async () => {
    loading.value = true;
    console.log(JSON.stringify(mapPayload(), null, 2));

    await api
      .post<ApiResponse<null>>(endpoint, { data: mapPayload() })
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
      .post<ApiResponse<null>>(`${endpoint}/${id}`, { data: mapPayload() })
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

  const clear = async () => {
    params.value = {
      date_form: null,
      date_to: null,
      date_type: null,
      limit: 10,
      page: 1,
      search: null,
      req_material_id: null,
      req_material_no: null,
      req_material_staff: null,
      req_material_to: null,
      status_id: null,
      work_place_id: null,
    };

    await getAll();
  };

  const mapPayload = () => {
    payload.value.req_material_date = formatDate(
      payload.value.req_material_date
    );
    payload.value.req_material_due_date = formatDate(
      payload.value.req_material_due_date
    );
    payload.value.req_material_staff = String(payload.value.req_material_staff);

    payload.value.req_material_detail.forEach((d, _i) => {
      d.req_material_detail_balance =
        d.req_material_detail_con_qty - d.req_material_detail_qty;

      if (d.req_material_detail_qty === 0) {
        d.req_material_detail_qty = d.req_material_detail_con_qty;
      }

      // if (d.req_material_detail_balance <= 0) {
      //   delete d.req_material_detail_balance
      // }

      // if (!d.req_material_id) {
      //   delete d.req_material_id
      // }
    });

      const finalPayload = {
        ...payload.value,
        approval_id: user.value?.user_id, // set userId sebagai approval_id
      };
    return finalPayload;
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
      .get<ExportExcelResponse>(url)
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
    widget,
    params,
    save,
    getAll,
    update,
    getById,
    getAllDetails,
    clear,
    getWidget,
    getByIdData,
    exportExcel,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(
    acceptHMRUpdate(useMaterialRequestStore, import.meta.hot)
  );
}
