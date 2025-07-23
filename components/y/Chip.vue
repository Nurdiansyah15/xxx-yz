<template>
  <v-chip
    density="compact"
    size="small"
    :color="isActive ? 'green' : 'red'"
    dark
    small
  >
    {{ textComp }}
  </v-chip>
</template>

<script lang="ts" setup>
const props = defineProps({
  isActive: {
    type: Boolean,
    default: false,
  },
  text: {
    type: [Array],
    default: () => [],
  },
})

const textComp = computed(() => {
  if (props.text.length > 0) {
    return props.isActive ? props.text[0] : props.text[1]
  }

  return props.isActive ? 'Active' : 'Inactive'
})
</script>
