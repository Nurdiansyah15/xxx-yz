<template>
  <div>
    <div
      v-if="variant === 'default'"
      class="py-1 rounded px-2 items-center h-full"
    >
      <div class="flex justify-between gap-2 h-full items-center">
        <p class="font-semibold text-sm mb-1 text-zinc-700 dark:text-zinc-300">
          {{ title }}
        </p>
        <p class="font-semibold w-40 text-end">
          {{ value }}
        </p>
      </div>
    </div>
    <div
      v-if="variant === 'primary'"
      class="bg-primary text-zinc-100 py-1 rounded px-2 items-center h-full mb-2"
    >
      <div class="flex justify-between gap-2 h-full items-center">
        <p class="font-semibold text-sm mb-1 text-zinc-100 dark:text-zinc-200">
          {{ title }}
        </p>
        <p class="font-semibold w-40 text-end">
          {{ value }}
        </p>
      </div>
    </div>
    <hr class="dark:border-zinc-700">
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
