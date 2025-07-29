import type { WorkSheet } from "~/types/work-sheet.types";

export const useWorksheetStore = defineStore("worksheet", () => {
  const api = useApi();
  const toast = useToast();
  const loading = ref(false);
  const workSheets = ref<WorkSheet[]>([]);

  const _endpoint = "/api/v1/worksheet";

  const createWorksheet = async (
    payload: Record<string, any>,
  ): Promise<void> => {
    loading.value = true;
    const api = useApi();
    const toast = useToast();
    try {
      await api.post(_endpoint, {data: payload});
      toast.success("Berhasil", "Worksheet berhasil dibuat.");
    } catch (err: any) {
      toast.error("Gagal", err.message || "Tidak bisa membuat worksheet.");
      throw err;
    } finally {
      loading.value = false;
    }
  };
  const getWorksheets = async () => {
    loading.value = true;
    try {
      const res = await api.get<ApiResponse<WorkSheet[]>>(_endpoint);
      workSheets.value = res.data;
    } catch (e) {
      console.log(e);
      Array.from({length: 10}).forEach((_, i) => {
        workSheets.value.push({
          id: i + 1,
          deliveryDate: new Date().toISOString(),
          orderDate: new Date().toISOString(),
          customerPONo: `PO-${i + 1000}`,
          customerName: `Customer ${i + 1}`,
          qtyOrders: Math.floor(Math.random() * 100) + 1,
        });
      });
    }
  };
  return {
    loading,
    createWorksheet,
    workSheets,
    getWorksheets,
  };
});
