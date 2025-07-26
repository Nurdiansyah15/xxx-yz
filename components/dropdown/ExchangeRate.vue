<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { onMounted, ref, watch } from 'vue';
import { useExchangeRateStore } from '~/stores/master/exchange-rate.store';

const props = defineProps<{
  modelValue: string | number | any | null
  rules?: any[]
  returnObject?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | null): void
}>()

    const exchangeRateStore = useExchangeRateStore()
const { exchangeRates, loading } = storeToRefs(exchangeRateStore)

const search = ref('')
const timeout = ref<ReturnType<typeof setTimeout> | null>(null)

onMounted(async () => {
  if (!exchangeRates.value.length) {
    await exchangeRateStore.fetchExchangeRates()
  }
})

const updateValue = (val: string | number | any | null) => {
  if (props.returnObject) {
    emit('update:modelValue', val)
  }
  else {
    const value = typeof val === 'object' && val !== null ? val.id : val
    emit('update:modelValue', value)
  }
}

const onSearch = (val: string) => {
  search.value = val
}

// Watch search and debounce API call
watch(search, (val) => {
  if (timeout.value) clearTimeout(timeout.value)

  timeout.value = setTimeout(() => {
    exchangeRateStore.filter.search = val
    exchangeRateStore.fetchExchangeRates()
  }, 300)
})
</script>

<template>
  <input-master-drop-down
    :model-value="modelValue"
    :items="exchangeRates"
    item-title="displayName"
    item-value="id"
    label="Exchange Rate"
    :return-object="returnObject"
    placeholder="Select Role"
    :rules="rules"
    :loading="loading"
    @update:model-value="updateValue"
    @search="onSearch"
  />
</template>
