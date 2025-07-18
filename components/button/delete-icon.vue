<template>
  <div>
    <v-btn
      size="sm"
      icon
      @click="dialog = true"
    >
      <v-icon color="red">
        mdi-delete-outline
      </v-icon>
    </v-btn>

    <v-dialog
      v-model="dialog"
      max-width="420"
      transition="dialog-bottom-transition"
    >
      <v-card class="rounded-2xl overflow-hidden shadow-xl">
        <!-- Header -->
        <div class="flex items-center space-x-3 bg-amber-100 px-6 py-4">
          <v-icon
            color="amber"
            size="28"
          >
            mdi-alert
          </v-icon>
          <span class="text-lg font-semibold">{{ title }}</span>
        </div>

        <!-- Body -->
        <div class="px-6 py-4">
          <p class="text-sm text-gray-700">
            {{ description }}
          </p>
        </div>

        <!-- Actions -->
        <v-card-actions class="px-6 pb-4 pt-2 flex justify-end space-x-2">
          <v-btn
            variant="text"
            class="text-gray-600"
            @click="dialog = false"
          >
            Cancel
          </v-btn>
          <v-btn
            color="red"
            @click="onConfirm"
          >
            Delete
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  title?: string
  description?: string
}>()

const emit = defineEmits(['confirm-delete'])

const dialog = ref(false)

function onConfirm() {
  emit('confirm-delete')
  dialog.value = false
}
</script>
