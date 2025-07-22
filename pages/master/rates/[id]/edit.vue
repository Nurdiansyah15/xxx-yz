<template>
  <main>
    <master-tab />

    <page-header
      title="Edit Exchange Rate"
      subtitle="Edit exchange rate information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onUpdate,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'update' },
        },
        {
          label: 'Cancel',
          icon: 'mdi-arrow-left',
          color: 'grey',
          click: onCancel,
          to: '/master/rates',
        },
      ]"
    />
    <form-master-exchange-rate
      ref="formRef"
      :model-value="exchangeRate"
    />
  </main>
</template>

<script lang="ts" setup>
import { useExchangeRateStore } from '@/stores/master/exchange-rate.store';
import type { ExchangeRate } from '@/types/master/exchange-rate.types'; // ganti sesuai path

const route = useRoute()
const exchangeRateStore = useExchangeRateStore()
const formRef = ref()
const exchangeRate = ref<Partial<ExchangeRate>>({})
const id = Number(route.params.id)

onMounted(async () => {
  const data = await exchangeRateStore.fetchExchangeRateById(id)
  exchangeRate.value = data
})

const onUpdate = async () => {
  const payload = formRef.value.getFormData()
  await exchangeRateStore.updateExchangeRate(id, payload)
  navigateTo('/master/rates')
}

const onCancel = () => {
  navigateTo('/master/rates')
}
</script>
