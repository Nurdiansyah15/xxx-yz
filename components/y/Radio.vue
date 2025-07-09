<template>
  <div>
    <v-radio-group
      v-model="localValue"
      inline
      density="compact"
      hide-details
    >
      <v-radio
        label="Yes"
        :value="true"
        class="mr-2"
        color="blue-darken-3"
      />
      <v-radio
        label="No"
        :value="false"
        color="blue-darken-3"
      />
    </v-radio-group>
    <p class="text-xs text-zinc-500 font-thin">
      {{ label || 'You can choose whether to use it or not.' }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  modelValue: boolean | null
  label: string | null
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean | null): void
}>()

const localValue = ref<boolean | null>(props.modelValue)

// Sync props to localValue if parent changes
watch(() => props.modelValue, (newVal) => {
  localValue.value = newVal
})

// Emit to parent when localValue changes
watch(localValue, (val) => {
  emit('update:modelValue', val)
})
</script>

<style scoped>
.v-label v-label--clickable {
  @apply !text-zinc-600 !text-sm !font-thin;
}
</style>
