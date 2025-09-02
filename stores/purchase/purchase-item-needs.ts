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
      limit: 10,
      page: 1,
    });

    const defaultParams = ref<PurchaseItemNeedsRequestParams>({
      warehouseID: null,
      date: null,
      item_code: null,
      item_id: null,
      item_name: null,
      limit: 10,
      page: 1,
      search: "",
      sort_type: null,
      date_type: null,
      end_date: null,
      start_date: null,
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

    const clearSelectedMinimumStocks = () => {
      selectedMinimumStocks.value = [];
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
      params.value = { ...defaultParams.value };
    };

    const getMinimumNeeds = async (id: number | string): Promise<void> => {
      loading.value = true;
      try {
        await api
          .get<PurchaseItemNeedsResponse>(
            `${endpoint}/minimum-needs/${id}`,
            params.value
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
            params.value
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

    const getGlobalNeedPerOrders = async (id: number | string) => {
      loading.value = true;
      try {
        await api
          .get<PurchaseItemNeedsResponse>(
            `${endpoint}/global-needs-per-orders/${id}`,
            params.value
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
      clearSelectedMinimumStocks,
    };
  }
);

if (import.meta.hot) {
  import.meta.hot.accept(
    acceptHMRUpdate(useMyPurchaseItemNeedsStore, import.meta.hot)
  );
}
