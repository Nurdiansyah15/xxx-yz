<template>
  <div class="w-full sm:max-w-xl mx-auto rounded-md overflow-hidden shadow-lg">
    <div class="flex flex-col shadow-lg">
      <div
        class="px-3 py-1 rounded-t"
        :class="{
          'bg-green-300 dark:bg-green-300': type === 'success',
          'bg-red-300 dark:bg-red-300': type === 'error',
          'bg-blue-300 dark:bg-blue-300': type === 'info',
          'bg-yellow-300 dark:bg-yellow-300': type === 'warning',
        }"
      >
        <div class="flex justify-between">
          <div class="flex justify-start gap-2 items-center">
            <v-img
              aspect-ratio="1/1"
              cover
              width="20"
              height="20"
              class="rounded"
              src="https://cdn.vuetifyjs.com/images/parallax/material.jpg"
            />
            <!-- <p>
              <v-icon size="16" color="grey-darken-2">mdi-information-outline</v-icon>
            </p> -->
            <p class="text-base text-zinc-600 mt-1 font-semibold">
              {{ title }}
            </p>
          </div>
          <div class="flex justify-end gap-2 text-zinc-500 items-center">
            <p class="text-xs font-thin mt-[2px]">
              Just now
            </p>
            <button @click="close">
              <v-icon size="small">
                mdi-close
              </v-icon>
            </button>
          </div>
        </div>
      </div>
      <div
        class="px-3 py-2 rounded-b"
        :class="{
          'bg-green-600 dark:bg-green-500': type === 'success',
          'bg-red-600 dark:bg-red-500': type === 'error',
          'bg-blue-600 dark:bg-blue-500': type === 'info',
          'bg-yellow-700 dark:bg-yellow-600': type === 'warning',
        }"
      >
        <p
          v-if="variant === 'text'"
          class="text-base text-white"
        >
          {{ message }}
        </p>
        <!-- eslint-disable vue/no-v-html -->
        <div
          v-else
          class="text-base text-white"
          v-html="message"
        />
        <!-- eslint-enable -->
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  id: number
  title: string
  message: string
  type?: 'success' | 'error' | 'info' | 'warning'
  duration?: number
  variant?: 'text' | 'html'
}>()

const emit = defineEmits(['close'])

const variant = computed(() => props.variant ?? 'text')

const close = () => {
  emit('close', props.id)
}

onMounted(() => {
  setTimeout(close, props.duration ?? 3000)
})
</script>
