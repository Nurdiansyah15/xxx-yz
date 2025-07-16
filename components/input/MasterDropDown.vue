<template>
  <v-autocomplete
    v-model="model"
    :label="label"
    :placeholder="placeholder"
    :items="items"
    :item-title="itemTitle"
    :item-value="itemValue"
    :clearable="clearable"
    :hide-details="hideDetails"
    :loading="loading"
    :density="'compact'"
    :variant="'outlined'"
    :rules="rules"
  />
</template>

<script lang="ts" setup>
import type { PropType } from 'vue'
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number, Object, null] as PropType<any>,
    default: null,
  },
  items: {
    type: Array as PropType<any[]>,
    default: () => [],
  },
  itemTitle: {
    type: String,
    default: 'name',
  },
  itemValue: {
    type: String,
    default: 'id',
  },
  loading: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: '',
  },
  placeholder: {
    type: String,
    default: '',
  },
  clearable: {
    type: Boolean,
    default: true,
  },
  hideDetails: {
    type: Boolean,
    default: true,
  },
  rules: {
    type: Array as PropType<any[]>,
    default: () => [],
  },
})

const emit = defineEmits(['update:modelValue'])

const model = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})
</script>
