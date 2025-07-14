<template>
  <v-col
    :cols="cols"
    :class="mergeClass"
  >
    <slot />
  </v-col>
</template>

<script lang="ts" setup>
const props = defineProps({
  cols: {
    type: [Number, String] as PropType<string | number>,
    default: 12,
  },
  class: {
    type: String as PropType<string>,
    default: '',
  },
})

const mergeClass = computed(() => {
  if (props.class) {
    return props.class
  }

  return 'pb-3 pr-3'
})
</script>
