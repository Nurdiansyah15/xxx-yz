<template>
  <v-autocomplete
    density="compact"
    :hide-details="hideDetails"
    variant="outlined"
    :label="compLabel"
    :placeholder="placeholder"
    :items="items"
    :rules="rules"
  />
</template>

<script lang="ts" setup>
const props = defineProps({
  label: {
    type: String as PropType<string>,
    default: null,
  },
  placeholder: {
    type: String as PropType<string>,
    default: null,
  },
  items: {
    type: Array as PropType<Record<string, unknown>[] | string[] | number[]>,
    default: () => [],
  },
  hideDetails: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  required: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
  rules: {
    type: Array as PropType<string[]>,
    default: () => [],
  },
})

const compLabel = computed(() => {
  if (props.required || (props.rules?.length || 0) > 0) {
    return `*${props.label}`
  }

  return props.label
})
</script>
