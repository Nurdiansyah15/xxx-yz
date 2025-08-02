<template>
  <div class="border rounded-sm flex items-center gap-4 bg-white  shadow-sm px-4 py-3">
    <div :class="['w-12 h-12 rounded-md flex items-center justify-center text-white', color]">
      <v-icon scale="1.2">
        {{ icon }}
      </v-icon>
    </div>
    <div class="">
      <div class="text-xs text-gray-500 font-medium">
        {{ title }}
      </div>
      <div class="text-lg font-semibold">
        {{ value }}
      </div>
      <div class="text-[10px] text-gray-400 ">
        {{ subtext }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  icon: string
  title: string
  value: string
  subtext?: string
  color?: string
}>()
</script>
