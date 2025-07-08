<template>
  <v-text-field
    density="compact"
    :label="label"
    variant="outlined"
    :hide-details="hideDetails"
    :clearable="clearable"
    :placeholder="placeholder"
    :rules="rules"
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
  rules: {
    type: Array as PropType<Array<string>>,
    default: undefined,
  },
})
</script>
