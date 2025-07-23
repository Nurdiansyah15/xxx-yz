export function useValidationRules() {
  const required = (label: string) => (v: unknown) =>
    !!v || `${label} is required`

  const minLength = (min: number, label = 'Field') => (v: string) =>
    (v?.length ?? 0) >= min || `${label} must be at least ${min} characters`

  const maxLength = (max: number, label = 'Field') => (v: string) =>
    (v?.length ?? 0) <= max || `${label} must be at most ${max} characters`

  const validEmail = (v: string) =>
    /.+@.+\..+/.test(v) || 'Invalid email format'

  const numeric = (label = 'Field') => (v: string | number) =>
    /^\d+$/.test(String(v)) || `${label} must be numeric`

  const match = (compare: string, label = 'Confirmation') => (v: string) =>
    v === compare || `${label} does not match`

  const isBoolean = (label = 'Field') => (v: unknown) =>
    typeof v === 'boolean' || `${label} must be true or false`

  const isChecked = (label = 'Field') => (v: boolean) =>
    v === true || `${label} must be checked`

  const isUrl = (v: string) =>
    /^(http|https):\/\/[^ "]+$/.test(v) || 'Invalid URL format'

  const minNumber = (min: number, label = 'Field') => (v: unknown) => {
    const num = Number(v)
    return num >= min || `${label} must be at least ${min}`
  }

  return {
    required,
    minLength,
    maxLength,
    validEmail,
    numeric,
    match,
    isBoolean,
    isChecked,
    isUrl,
    minNumber,
  }
}
