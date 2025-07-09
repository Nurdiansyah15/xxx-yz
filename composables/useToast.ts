export function useToast() {
  const store = useToastStore()

  const show = (
    title: string,
    message: string,
    type: 'success' | 'error' | 'info' | 'warning',
    variant: 'text' | 'html' = 'text',
    duration = 3000,
  ) => {
    store.show({ title, message, type, variant, duration })
  }

  const success = (title: string, message: string, variant: 'text' | 'html' = 'text', duration = 3000) =>
    show(title, message, 'success', variant, duration)

  const error = (title: string, message: string, variant: 'text' | 'html' = 'text', duration = 3000) =>
    show(title, message, 'error', variant, duration)

  const info = (title: string, message: string, variant: 'text' | 'html' = 'text', duration = 3000) =>
    show(title, message, 'info', variant, duration)

  const warning = (title: string, message: string, variant: 'text' | 'html' = 'text', duration = 3000) =>
    show(title, message, 'warning', variant, duration)

  return {
    show: store.show,
    remove: store.remove,
    success,
    error,
    info,
    warning,
  }
}
