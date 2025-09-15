import { defineStore } from "pinia";
import type {
  PurchaseItemNeedsGlobalNeedPerOrders,
  PurchaseItemNeedsGlobalNeeds,
  PurchaseItemNeedsResponse,
  PurchaseItemNeedsRequestParams,
  PurchaseItemNeedsMinimumStock,
} from "~/types/purchase/purchase-items-needs.types";
export const useMyPurchaseItemNeedsStore = defineStore(
  "purchase-item-needs",
  () => {
    const api = useApi();
    const toast = useToast();
    const endpoint = "/api/v1/purchase/item-needs";
    const loading = ref(false);

    const payload = ref<PurchaseItemNeedsResponse>({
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

    const params = ref<PurchaseItemNeedsRequestParams>({
      warehouseID: null,
      search: null,
    });

    const selectedMinimumStocks = ref<PurchaseItemNeedsMinimumStock[]>([]);
    const selectedGlobalNeeds = ref<PurchaseItemNeedsGlobalNeeds[]>([]);
    const selectedGlobalNeedsPerOrder = ref<
      PurchaseItemNeedsGlobalNeedPerOrders[]
    >([]);
    const selectedSourceTypeid = ref<number>(0);
    const selectedSourceType = ref<string>("");

    const setSelectedMinimumStocks = (
      items: PurchaseItemNeedsMinimumStock[],
      sourceTypeId: number,
      sourceType: string
    ) => {
      selectedMinimumStocks.value = items;
      selectedSourceTypeid.value = sourceTypeId;
      selectedSourceType.value = sourceType;
    };

    const setSelectedGlobalNeeds = (
      items: PurchaseItemNeedsGlobalNeeds[],
      sourceTypeId: number,
      sourceType: string
    ) => {
      selectedGlobalNeeds.value = items;
      selectedSourceTypeid.value = sourceTypeId;
      selectedSourceType.value = sourceType;
    };

    const setSelectedGlobalNeedsPerOrder = (
      items: PurchaseItemNeedsGlobalNeedPerOrders[],
      sourceTypeId: number,
      sourceType: string
    ) => {
      selectedGlobalNeedsPerOrder.value = items;
      selectedSourceTypeid.value = sourceTypeId;
      selectedSourceType.value = sourceType;
    };

    const clear = () => {
      payload.value = {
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
      };
      params.value = {
        warehouseID: null,
        search: null,
      };
      selectedMinimumStocks.value = [];
      selectedGlobalNeeds.value = [];
      selectedGlobalNeedsPerOrder.value = [];
      selectedSourceTypeid.value = 0;
      selectedSourceType.value = "";
    };

    const getMinimumNeeds = async (id: number | string): Promise<void> => {
      loading.value = true;
      try {
        await api
          .get<PurchaseItemNeedsResponse>(
            `${endpoint}/minimum-needs/${id}`,
            formatParams(params.value)
          )
          .then((res) => {
            payload.value = res;
          });
      } catch (err: any) {
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        );
      } finally {
        loading.value = false;
      }
    };

    const getGlobalNeeds = async (id: number | string) => {
      loading.value = true;
      try {
        await api
          .get<PurchaseItemNeedsResponse>(
            `${endpoint}/global-needs/${id}`,
            formatParams(params.value)
          )
          .then((res) => {
            payload.value = res;
            console.log(payload.value);
          });
      } catch (err: any) {
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        );
      } finally {
        loading.value = false;
      }
    };

    const getGlobalNeedPerOrders = async (id: number | string) => {
      loading.value = true;
      try {
        await api
          .get<PurchaseItemNeedsResponse>(
            `${endpoint}/global-needs-per-orders/${id}`,
            formatParams(params.value)
          )
          .then((res) => {
            payload.value = res;
          });
      } catch (err: any) {
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        );
      } finally {
        loading.value = false;
      }
    };

    const formatParams = (params: PurchaseItemNeedsRequestParams) => {
      if (params.start_date) {
        params.start_date = formatDateTime(params.start_date);
      }
      if (params.end_date) {
        params.end_date = formatDateTime(params.end_date);
      }
      if (params.date_stock) {
        params.date_stock = formatDateTime(params.date_stock);
      }

      return params;
    };

    return {
      loading,
      params,
      payload,
      clear,
      getMinimumNeeds,
      getGlobalNeeds,
      getGlobalNeedPerOrders,
      selectedMinimumStocks,
      selectedGlobalNeeds,
      selectedGlobalNeedsPerOrder,
      selectedSourceType,
      selectedSourceTypeid,
      setSelectedMinimumStocks,
      setSelectedGlobalNeeds,
      setSelectedGlobalNeedsPerOrder,
    };
  }
);

if (import.meta.hot) {
  import.meta.hot.accept(
    acceptHMRUpdate(useMyPurchaseItemNeedsStore, import.meta.hot)
  );
}
