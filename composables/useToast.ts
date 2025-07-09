export function useToast() {
  const store = useToastStore()

  const success = (title: string, message: string, duration = 3000) => {
    store.show({ title, message, type: 'success', duration })
  }

  const error = (title: string, message: string, duration = 3000) => {
    store.show({ title, message, type: 'error', duration })
  }

  const info = (title: string, message: string, duration = 3000) => {
    store.show({ title, message, type: 'info', duration })
  }

  const warning = (title: string, message: string, duration = 3000) => {
    store.show({ title, message, type: 'warning', duration })
  }

  return {
    show: store.show,
    remove: store.remove,
    success,
    error,
    info,
    warning,
  }
}
