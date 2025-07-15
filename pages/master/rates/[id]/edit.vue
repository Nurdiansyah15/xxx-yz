<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Edit exchange rate"
      subtitle="Update the exchange rate information"
      @on-save="onUpdate"
      @on-cancel="onCancel"
    />

    <form-master-exchange-rate
      ref="formRef"
      :model-value="formData"
    />
  </main>
</template>

<script lang="ts" setup>
import { useExchangeRateStore } from '@/stores/master/exchange-rate.store';
import type { ExchangeRatePayload } from '@/types'; // ganti sesuai path
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute()
const exchangeRateStore = useExchangeRateStore()
const formRef = ref()
const formData = ref<Partial<ExchangeRatePayload>>({})
const id = Number(route.params.id)

onMounted(async () => {
  const data = await exchangeRateStore.getExchangeRateById(id)
  formData.value = data
})

const onUpdate = async () => {
  const payload = formRef.value.getFormData()
  await exchangeRateStore.updateExchangeRate(id, payload)
}

const onCancel = () => {
  console.log('cancel')
}
</script>
