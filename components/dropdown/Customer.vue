<script setup lang="ts">
import { useCustomerStore } from '@/stores/master/customer.store'
import { storeToRefs } from 'pinia'
import { onMounted, ref, watch } from 'vue'
import type { RuleFn } from '../y/Input.vue'

const props = defineProps<{
  modelValue: string | number | undefined | null
  rules?: RuleFn[]
  returnObject?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | null): void
}>()

const customerStore = useCustomerStore()
const { customers, loading } = storeToRefs(customerStore)

const search = ref('')
const timeout = ref<ReturnType<typeof setTimeout> | null>(null)

onMounted(async () => {
  if (!customers.value.length) {
    await customerStore.getCustomers()
  }
})

const updateValue = (val: string | number | undefined | null) => {
  const value = typeof val === 'object' && val !== null
    ? (props.returnObject ? val : val.id)
    : val
  emit('update:modelValue', value)
}

const onSearch = (val: string) => {
  search.value = val
}

watch(search, (val) => {
  if (timeout.value) clearTimeout(timeout.value)

  timeout.value = setTimeout(() => {
    customerStore.filter.search = val
    customerStore.getCustomers()
  }, 300)
})
</script>

<template>
  <input-master-drop-down
    :model-value="modelValue"
    :items="customers"
    item-title="name"
    item-value="id"
    label="Customer"
    placeholder="Select Customer"
    :rules="rules"
    :loading="loading"
    @update:model-value="updateValue"
    @search="onSearch"
  />
</template>
