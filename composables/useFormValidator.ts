// useFormValidator.ts
import { ref } from 'vue'

export function useFormValidator<T = any>() {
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
