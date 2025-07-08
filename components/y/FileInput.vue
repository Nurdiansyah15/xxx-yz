<template>
  <v-file-input
    :clearable="clearable"
    :label="label"
    :placeholder="placeholder"
    variant="outlined"
    :accept="accept"
    show-size
    density="compact"
    :hide-details="hideDetails"
    chips
  />
</template>

<script lang="ts" setup>
defineProps({
  label: {
    type: String as PropType<string>,
    default: null,
  },
  accept: {
    type: String as PropType<string>,
    default: 'image/png, image/jpeg, image/bmp',
  },
  hideDetails: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  clearable: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  placeholder: {
    type: String as PropType<string>,
    default: null,
  },
})
</script>
