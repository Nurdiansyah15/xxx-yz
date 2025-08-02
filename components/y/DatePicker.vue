<template>
  <v-date-input
    prepend-icon=""
    clearable
    density="compact"
    :label="compLabel"
    variant="outlined"
    :rules="rules"
    hide-details="auto"
    append-inner-icon="mdi-calendar-outline"
  />
</template>

<script setup lang="ts">
import type { RuleFn } from './Input.vue'

const props = defineProps({
  label: {
    type: String as PropType<string>,
    default: null,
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
