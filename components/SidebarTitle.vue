<template>
  <v-list-item class="mt-4 mb-2 select-none" :ripple="false">
    <template #prepend>
    </template>
    <v-list-item-title v-show="expanded" class="sidebar-title !text-xs font-semibold uppercase text-gray-500">
      {{ title }}
    </v-list-item-title>
  </v-list-item>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    required: true,
  },
 expanded: {
    type: Boolean,
    default: false,
  },
})
</script>


<style scoped>
.sidebar-title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  display: block;
}
</style>
