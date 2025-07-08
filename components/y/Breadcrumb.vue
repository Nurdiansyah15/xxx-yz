<template>
  <div class="flex justify-between mt-3">
    <div>
      <h5 class="text-base">
        {{ title }}
      </h5>
      <p class="text-sm text-zinc-500">
        {{ subtitle }}.
      </p>
    </div>

    <div class="flex gap-2">
      <slot name="prepend-button" />

      <v-btn
        color="green-darken-2"
        prepend-icon="mdi-content-save"
        elevation="0"
        @click="handleSaveClick"
      >
        Save
      </v-btn>

      <v-btn
        color="grey-darken-1"
        prepend-icon="mdi-refresh"
        elevation="0"
        @click="handleCancelClick"
      >
        Cancel
      </v-btn>

      <slot name="append-button" />
    </div>
  </div>
</template>

<script setup lang="ts">
const emit = defineEmits<{
  (e: 'onSave' | 'onCancel'): void
}>()

defineProps({
  title: {
    type: String as PropType<string>,
    default: '',
  },
  subtitle: {
    type: String as PropType<string>,
    default: '',
  },
})

function handleSaveClick(e: MouseEvent) {
  e.stopPropagation()

  console.log('Save clicked')

  emit('onSave')
}

function handleCancelClick(e: MouseEvent) {
  e.stopPropagation()

  console.log('Cancel clicked')

  emit('onCancel')
}
</script>
