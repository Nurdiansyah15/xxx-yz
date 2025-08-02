export const useWorksheetStore = defineStore('worksheet', () => {
  // constcle
  const loading = ref(false)
  const _endpoint = '/api/v1/worksheet'
  return {
    loading,
  }
})
