export interface Toast {
  id: number
  title: string
  message: string
  type?: 'success' | 'error' | 'info' | 'warning'
  duration?: number
  variant?: 'text' | 'html'
}

export const useToastStore = defineStore('toast', () => {
  const toasts = ref<Toast[]>([])
  let nextId = 1

  const show = (toast: Omit<Toast, 'id'>) => {
    const id = nextId++

    const toastData: Toast = {
      id,
      ...toast,
      variant: toast.variant ?? 'text',
    }

    toasts.value.push(toastData)

    setTimeout(() => {
      remove(id)
    }, toast.duration ?? 3000)
  }

  const remove = (id: number) => {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }

  return {
    toasts,
    show,
    remove,
  }
})
