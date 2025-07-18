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
type RuleFn = (value: string) => boolean | string
const props = defineProps({
  label: {
    type: String as PropType<string>,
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
    type: Boolean as PropType<boolean>,
    default: false,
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
  if (props.required || (props.rules?.length || 0) > 0) {
    return `*${props.label}`
  }

  return props.label
})
</script>
