<template>
  <v-number-input
    :reverse="false"
    control-variant="default"
    :label="compLabel"
    :hide-input="false"
    :inset="false"
    variant="outlined"
    density="compact"
    :min="min"
    :rules="rules"
    :hide-details="hideDetails"
    :size="size"
  />
</template>

<script lang="ts" setup>
const props = defineProps({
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
    type: Boolean as PropType<boolean>,
    default: true,
  },
  required: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
  min: {
    type: Number as PropType<number>,
    default: 1,
  },
  rules: {
    type: Array as PropType<string[]>,
    default: undefined,
  },
  size: {
    type: String as PropType<string>,
    default: undefined,
  },
})

const compLabel = computed(() => {
  if (!props.label && !props.placeholder) return ''

  if (props.required || (props.rules?.length || 0) > 0) {
    return `*${props.label}`
  }

  return props.label
})
</script>
