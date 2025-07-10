<template>
  <v-number-input
    :reverse="false"
    control-variant="default"
    :label="label"
    :hide-input="false"
    :inset="false"
    variant="outlined"
    density="compact"
    :min="min"
    :rules="rules"
    :hide-details="hideDetails"
  />
</template>

<script lang="ts" setup>
defineProps({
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
})
</script>
