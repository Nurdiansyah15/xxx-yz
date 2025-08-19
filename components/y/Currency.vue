<template>
  <v-text-field
    ref="inputRef"
    v-model="formattedValue"
    :label="compLabel"
    :hide-input="false"
    :inset="false"
    variant="outlined"
    density="compact"
    :rules="rules"
    :hide-details="hideDetails"
    :size="size"
    :clearable="clearable"
    :placeholder="compPlaceholder"
    @click:clear="setValue(null)"
  />
</template>

<script setup lang="ts">
import { useCurrencyInput, CurrencyDisplay } from 'vue-currency-input'

const props = defineProps({
  modelValue: {
    type: [Number, null] as PropType<number | null>,
    default: 0,
  },
  label: {
    type: String as PropType<string>,
    default: undefined,
  },
  placeholder: {
    type: String as PropType<string>,
    default: undefined,
  },
  clearable: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  hideDetails: {
    type: [Boolean, String, undefined] as PropType<boolean | 'auto' | undefined>,
    default: true,
  },
  required: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
  rules: {
    type: Array as PropType<(string | ((v: unknown) => string | boolean))[]>,
    default: () => [],
  },
  size: {
    type: String as PropType<string>,
    default: undefined,
  },
  precision: {
    type: Number as PropType<number>,
    default: 2,
  },
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
  (e: 'change', value: number | null): void
}>()

const { inputRef, formattedValue, numberValue, setValue } = useCurrencyInput({
  currency: 'EUR',
  hideCurrencySymbolOnFocus: false,
  hideGroupingSeparatorOnFocus: false,
  precision: props.precision,
  valueRange: { min: 0 },
  currencyDisplay: CurrencyDisplay.hidden,
})

watch(
  () => props.modelValue,
  (value) => {
    setValue(value)
  },
  { immediate: true },
)

watch(numberValue, (val) => {
  if (val !== props.modelValue) {
    emit('update:modelValue', val ?? 0)
  }
})

const compLabel = computed(() => {
  if (!props.label && !props.placeholder) return undefined

  if (props.required || (props.rules?.length || 0) > 0) {
    return props.label ? `*${props.label}` : undefined
  }

  return props.label
})

const compPlaceholder = computed(() => {
  if (!props.placeholder && !props.placeholder) return undefined

  if (props.required || (props.rules?.length || 0) > 0) {
    return props.placeholder ? `*${props.placeholder}` : undefined
  }

  return props.placeholder
})
</script>

<style>
.v-input__details, .v-messages, .v-messages__message {
  @apply !p-0  !my-[-4px];
}
</style>
