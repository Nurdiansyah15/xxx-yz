<template>
  <v-col
    :cols="cols"
    class="pb-3 pr-3"
  >
    <slot />
  </v-col>
</template>

<script lang="ts" setup>
defineProps({
  cols: {
    type: [Number, String] as PropType<string | number>,
    default: 12,
  },
})
</script>
