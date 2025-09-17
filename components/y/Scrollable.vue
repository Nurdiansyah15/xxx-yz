<template>
  <div
    class="w-full overflow-y-auto"
    :class="mergeClass"
    :style="{ maxHeight: maxHeight }"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

const props = defineProps({
  maxHeight: {
    type: String,
    default: '520px', // default sama seperti max-h-[520px]
  },
  class: {
    type: String,
    default: 'pt-3', // default padding top
  },
})

const mergeClass = computed(() => {
  if (props.class) {
    return props.class
  }
  return 'pt-3'
})
</script>
