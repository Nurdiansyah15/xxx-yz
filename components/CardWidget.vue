<template>
  <!-- :class="[`grid-cols-${cols}`]" -->
  <div
    class="flex gap-2 w-full"
  >
    <div
      v-for="(d, i) in data"
      :key="i"
      class="flex w-full justify-start items-center text-start bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded gap-2 shadow-sm hover:bg-zinc-200 dark:hover:bg-zinc-700"
    >
      <!-- hover:bg-zinc-200 dark:hover:bg-zinc-500 -->
      <div
        class="p-3 rounded-lg"
        :class="{
          'bg-zinc-300 dark:bg-zinc-700': !d?.color,
          [`${d?.color}`]: !!d?.color,
        }"
      >
        <v-icon class="text-zinc-50">
          {{ d.icon }}
        </v-icon>
      </div>
      <div>
        <p class="text-sm text-zinc-700 dark:text-zinc-100">
          {{ d.header }}
        </p>
        <p class="text-sm text-zinc-700 dark:text-zinc-100 font-semibold mt-[-2px]">
          {{ d.title }}
        </p>
        <p class="text-xs font-thin text-zinc-700 dark:text-zinc-100 mt-[-2px]">
          {{ d.subtitle }}
        </p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { CardWidget } from '~/types/ui/card-widget.types'

defineProps({
  cols: {
    type: Number,
    default: 5,
  },
  data: {
    type: Array as PropType<CardWidget[]>,
    default: () => [],
  },
})
</script>
