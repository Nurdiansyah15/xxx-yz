<template>
  <v-text-field
    density="compact"
    :label="compLabel"
    variant="outlined"
    :hide-details="hideDetails"
    :clearable="clearable"
    :placeholder="placeholder"
    :rules="rules"
  />
</template>

<script lang="ts" setup>
export type RuleFn = (value: string) => boolean | string
const props = defineProps({
  label: {
    type: [Date, String, null, undefined] as PropType<Date | string | null | undefined>,
    default: null,
  },
  placeholder: {
    type: String as PropType<string>,
    default: null,
  },
  clearable: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  hideDetails: {
    type: [Boolean, String] as PropType<boolean | 'auto'>,
    default: 'auto',
  },
  rules: {
    type: Array as PropType<RuleFn[]>,
    default: () => [],
  },
  required: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
})

const compLabel = computed(() => {
  if (props.label == null) return undefined
  let labelStr: string
  if (props.label instanceof Date) {
    labelStr = props.label.toLocaleString()
  }
  else {
    labelStr = String(props.label)
  }
  if (props.required || (props.rules?.length || 0) > 0) {
    return `*${labelStr}`
  }
  return labelStr
})
</script>
