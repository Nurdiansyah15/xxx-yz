export const useWorksheetStore = defineStore('worksheet', () => {
    const api = useApi()
    const toast = useToast()
    const loading = ref(false)
    const _endpoint = '/api/v1/worksheet'
    return {
        loading,
    }
})