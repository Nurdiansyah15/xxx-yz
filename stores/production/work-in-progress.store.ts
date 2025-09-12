import type { ApiResponse, ExportExcelResponse, NewAPIResponse } from "~/types";
import type {
  AllWipProcessesResponse,
  AllWipResponse,
  WipDetailsResponse,
  WipProcessDto,
  WipQueryParams,
  WipResponse,
  WipDetailResponse,
} from "~/types/work-in-progress.types";

export const useWorkInProgressStore = defineStore("work-in-progress", () => {
  const api = useApi();
  const toast = useToast();
  const loading = ref(false);
  const endpoint = "/api/v1/production/wips";
  const wip = ref<WipResponse>({
    wip_id: 0,
    sales_order_id: 0,
    so_brand_id: 0,
    so_customer_id: 0,
    so_delivery_date: "",
    so_order_date: "",
    so_order_type_id: 0,
    so_work_place_id: 0,
    status_id: 0,
    worksheet_id: 0,
    wip_number: "",
    worksheet_date: "",
    so_customer_po_number: "",
    worksheet_schedule_from: "",
    worksheet_schedule_to: "",
    wip_details: [],
  });
  const allWips = ref<NewAPIResponse<AllWipResponse>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const wipDetail = ref<NewAPIResponse<WipDetailsResponse>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const wipProcesses = ref<NewAPIResponse<AllWipProcessesResponse>>({
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  const payloadWipProcess = ref<WipProcessDto>({
    wip_process_id: 0,
    wip_id: 0,
    wip_detail_id: 0,
    // so_detail_id: 0,
    process_type_id: 0,
    wip_process_date: "",
    wip_qty: 0,
  });
  const wipParams = ref<WipQueryParams>({});
  const getAllWip = async () => {
    loading.value = true;
    wipParams.value = formatParams(wipParams.value);
    await api
      .get<NewAPIResponse<AllWipResponse>>(
        endpoint,
        cleanFilter(wipParams.value)
      )
      .then((res) => {
        allWips.value = res; //;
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
    wipParams.value = formatParams(wipParams.value);

    await api
      .get<NewAPIResponse<WipDetailsResponse>>(
        endpoint + "/details",
        cleanFilter(wipParams.value)
      )
      .then((res) => {
        wipDetail.value = res;
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };
  const getAllWipProcesses = async (id: number) => {
    loading.value = true;
    await api
      .get<NewAPIResponse<AllWipProcessesResponse>>(
        `${endpoint}/${id}/processes`,
        cleanFilter(wipParams.value)
      )
      .then((res) => {
        wipProcesses.value = res;
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };
  const getWipById = async (id: number) => {
    loading.value = true;
    await api
      .get<{ data: WipResponse }>(`${endpoint}/${id}`)
      .then((res) => (wip.value = res.data))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getWipByIdData = async (id: number) => {
    loading.value = true;
    const res = await api.get<{ data: WipResponse }>(`${endpoint}/${id}`);
    return res.data;
  };

  const getWipProcessesByWipId = async (id: number) => {
    loading.value = true;
    await api
      .get<NewAPIResponse<AllWipProcessesResponse>>(
        `${endpoint}/${id}/processes`,
        cleanFilter(wipParams.value)
      )
      .then((res) => {
        wipProcesses.value = {
          ...res,
          data: res.data.map((item: any) => ({ ...item, is_edit: false })),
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

  const saveWipProcess = async (payload: WipProcessDto) => {
    const formatted = formatPayload(payload);

    // langsung return promise dari API
    return api.post<ApiResponse<null>>(
      `${endpoint}/${formatted.wip_id}/processes`,
      { data: formatted }
    );
  };

  // const saveWipProcess = async (payload: WipProcessDto) => {
  //   loading.value = true;
  //   payload = formatPayload(payload);
  //   await api
  //     .post<ApiResponse<null>>(`${endpoint}/${payload.wip_id}/processes`, {
  //       data: payload,
  //     })
  //     .then((res) => {
  //       toast.success(
  //         "Success",
  //         res?.message || "Wip process created successfully"
  //       );

  //       getWipById(payload.wip_id);

  //     })
  //     .catch((err) =>
  //       toast.error(
  //         "Error",
  //         err?.message || err?.response?.data?.message || "Something went wrong"
  //       )
  //     )
  //     .finally(() => (loading.value = false));
  // };

  const updateWipProcess = async (id: number, payload: WipProcessDto) => {
    const formatted = formatPayload(payload);
    // langsung return promise dari API
    return api.put<ApiResponse<null>>(
      `${endpoint}/${formatted.wip_id}/processes/${id}`,
      { data: formatted }
    );
  };

  // const updateWipProcess = async (id: number, payload: WipProcessDto) => {
  //   loading.value = true;
  //   payload = formatPayload(payload);
  //   await api
  //     .put<ApiResponse<null>>(`${endpoint}/${payload.wip_id}/processes/${id}`, {
  //       data: payload,
  //     })
  //     .then((res) => {
  //       toast.success(
  //         "Success",
  //         res?.message || "Purchase requisitions created successfully"
  //       );

  //       getWipById(payload.wip_id);
  //     })
  //     .catch((err) =>
  //       toast.error(
  //         "Error",
  //         err?.message || err?.response?.data?.message || "Something went wrong"
  //       )
  //     )
  //     .finally(() => (loading.value = false));
  // };

  const deleteWipProcess = async (wipID: number, id: number) => {
    loading.value = true;
    await api
      .del<ApiResponse<null>>(`${endpoint}/${wipID}/processes/${id}`)
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Wip process deleted successfully"
        );

        // refresh data dari API
        getWipById(wipID);

        // hapus dari array tanpa index
        wipProcesses.value.data = wipProcesses.value.data.filter(
          (item: any) => item.wip_process_id !== id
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

  const clear = async () => {
    wipParams.value = {};

    await getAllWip();
    await getAllDetails();
  };
  const formatPayload = (payload: WipProcessDto) => {
    payload.wip_process_date = formatDateTime(payload.wip_process_date);
    return payload;
  };
  const formatParams = (params: WipQueryParams) => {
    params.date_from = formatDate(params.date_from);
    params.date_to = formatDate(params.date_to);
    return params;
  };

  return {
    wip,
    allWips,
    wipDetail,
    wipProcesses,
    payloadWipProcess,
    getAllDetails,
    getAllWip,
    getWipProcessesByWipId,
    getWipById,
    saveWipProcess,
    updateWipProcess,
    getWipByIdData,
    wipParams,
    clear,
    deleteWipProcess,
    loading,
    getAllWipProcesses,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(
    acceptHMRUpdate(useWorkInProgressStore, import.meta.hot)
  );
}
