import type { WIPProcess } from "~/types/work-in-progress.types"

export const useWorkInProgressStore = defineStore('work-in-progress', () => {
    const api = useApi()
    const toast = useToast()
    const loading = ref(false)
    const _endpoint = '/api/v1/work-in-progress'
    const wipProcessList = reactive<WIPProcess[]>([])
    const addWIPProcess = async () => {
        wipProcessList.push({
            date: '',
            qty: 0
        })
    }
    const removeWIPProcess = (index: number) => {
        wipProcessList.splice(index, 1)

    }
    return {
        loading,
        wipProcessList, 
        addWIPProcess,
        removeWIPProcess
    }
})    