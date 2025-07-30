<template>
  <v-autocomplete
    v-bind="attrs"
    :items="items"
    :rules="computedRules"
    :label="computedLabel"
    :placeholder="computedPlaceholder"
    :clearable="clearable"
    :hide-details="hideDetailsComputed"
    density="compact"
    variant="outlined"
  />
</template>

<script lang="ts" setup>
import { computed, useAttrs } from 'vue'

type RuleFn = (v: unknown) => boolean | string

const props = defineProps({
  modelValue: {
    type: [String, Number, Object, null] as PropType<unknown>,
    default: null,
  },
  label: String,
  placeholder: String,
  items: {
    type: Array as PropType<(string | number | Record<string, unknown>)[]>,
    default: () => [],
  },
  required: {
    type: Boolean,
    default: false,
  },
  rules: {
    type: Array as PropType<(string | RuleFn)[]>,
    default: () => [],
  },
  clearable: {
    type: Boolean,
    default: true,
  },
  hideDetails: {
    type: [Boolean, String] as PropType<boolean | 'auto'>,
    default: 'auto',
  },
})

const attrs = useAttrs()

const requiredRule: RuleFn = (v: unknown) => !!v || `${props.label || 'This field'} is required`

const computedRules = computed(() => {
  return props.required ? [requiredRule, ...props.rules] : props.rules
})

const computedLabel = computed(() => {
  return props.required && props.label ? `*${props.label}` : props.label
})

const computedPlaceholder = computed(() => {
  return props.required && props.placeholder ? `*${props.placeholder}` : props.placeholder
})

const hideDetailsComputed = computed(() => {
  if (typeof props.hideDetails === 'boolean') return props.hideDetails
  return props.hideDetails ?? 'auto'
})
</script>
