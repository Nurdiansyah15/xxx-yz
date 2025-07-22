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
          to: '/master/rates',
        },
      ]"
    />

    <form-master-exchange-rate
      ref="formRef"
      :model-value="formData"
    />
  </main>
</template>

<script lang="ts" setup>
import { useExchangeRateStore } from '@/stores/master/exchange-rate.store'
import type { ExchangeRatePayload } from '@/types' // ganti sesuai path

const route = useRoute()
const exchangeRateStore = useExchangeRateStore()
const formRef = ref()
const formData = ref<Partial<ExchangeRatePayload>>({})
const id = Number(route.params.id)

onMounted(async () => {
  const data = await exchangeRateStore.getExchangeRateById(id)
  formData.value = {
    ...data,
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date,
  }
})

const onUpdate = async () => {
  const payload = formRef.value.getFormData()
  await exchangeRateStore.updateExchangeRate(id, payload)
}

const onCancel = () => {
  console.log('cancel')
}
</script>
