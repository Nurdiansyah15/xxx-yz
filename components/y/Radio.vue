<template>
  <div class="flex flex-col gap-0 justify-start">
    <v-radio-group
      v-model="localValue"
      inline
      density="compact"
      size="small"
      hide-details
      class="mt-[-3px]"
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
    <p class="text-xs text-zinc-500 font-thin dark:text-zinc-400">
      {{ label || 'Active or Inactive' }}
    </p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  label: {
    type: String as PropType<string>,
    default: null,
  },
  modelValue: {
    type: [Boolean, null, undefined] as PropType<boolean | null | undefined>,
    default: false,
  },
})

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
