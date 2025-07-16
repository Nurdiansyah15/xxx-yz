interface FormRef {
  validate: () => boolean | Promise<boolean>
  reset: () => void
  resetValidation: () => void
}

export function useFormValidator<T extends FormRef = FormRef>() {
  const formRef = ref<T | null>(null)

  const validate = async () => {
    const isValid = await formRef.value?.validate()
    return !!isValid
  }

  const reset = () => {
    formRef.value?.reset()
    formRef.value?.resetValidation()
  }

  return {
    formRef,
    validate,
    reset,
  }
}
