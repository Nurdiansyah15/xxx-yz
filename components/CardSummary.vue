<template>
  <div>
    <div
      v-if="variant === 'default'"
      class="bg-zinc-100 dark:bg-zinc-700 py-1 rounded px-2 items-center h-full"
    >
      <div class="flex justify-between gap-2 h-full items-center">
        <p class="font-semibold text-sm mb-1 text-zinc-700 dark:text-zinc-300">
          {{ title }}
        </p>
        <p class="font-semibold">
          {{ value }}
        </p>
      </div>
    </div>
    <div
      v-if="variant === 'primary'"
      class="bg-blue-600 dark:bg-blue-500 text-zinc-100 py-1 rounded px-2 items-center h-full"
    >
      <div class="flex justify-between gap-2 h-full items-center">
        <p class="font-semibold text-sm mb-1 text-zinc-100 dark:text-zinc-200">
          {{ title }}
        </p>
        <p class="font-semibold">
          {{ value }}
        </p>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps({
  title: {
    type: [String, Number] as PropType<string>,
    required: true,
  },
  value: {
    type: [String, Number] as PropType<string | number>,
    required: true,
  },
  variant: {
    type: String as PropType<'default' | 'primary'>,
    default: 'default',
  },
})
</script>
