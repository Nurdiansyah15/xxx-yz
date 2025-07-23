  import { useExchangeRateStore } from '../../../stores/master/exchange-rate.store';
<template>
  <main>
    <master-tab />

    <page-header
      title="Register Exchange Rate"
      subtitle="Fill all exchange rate information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
        },
        {
          label: 'Cancel',
          icon: 'mdi-arrow-left',
          color: 'grey',
          to: '/master/rates',
        },
      ]"
    />

    <form-master-exchange-rate ref="formRef" />
  </main>
</template>

<script lang="ts" setup>
import { useExchangeRateStore } from '../../../stores/master/exchange-rate.store'

const exchangeRateStore = useExchangeRateStore()
const formRef = ref()

const onSave = () => {
  const formData = formRef.value.getFormData()

  exchangeRateStore.createExchangeRate(formData)
}

// const onCancel = () => {
//   console.log('cancel')
// }
</script>
