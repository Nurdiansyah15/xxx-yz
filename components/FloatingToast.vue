<template>
  <div class="rounded-md overflow-hidden shadow-lg w-[320px]">
    <div class="flex flex-col shadow-lg">
      <div class="px-3 py-1 bg-green-300 rounded-t">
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
            <p class="text-sm text-zinc-700 mt-1">{{ title }}</p>
          </div>
          <div class="flex justify-end gap-2 text-zinc-500 items-center">
            <p class="text-xs font-thin mt-[2px]">Just now</p>
            <button @click="close">
              <v-icon size="small">mdi-close</v-icon>
            </button>
          </div>
        </div>
      </div>
      <div class="px-3 py-2 bg-green-600 rounded-b">
        <p class="text-sm text-white">{{ message }}</p>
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
}>()

const emit = defineEmits(['close'])

function close() {
  emit('close', props.id)
}

onMounted(() => {
  setTimeout(close, props.duration ?? 3000)
})
</script>
