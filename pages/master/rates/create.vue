  import { useExchangeRateStore } from '../../../stores/master/exchange-rate.store';
<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Register exchange rate"
      subtitle="Fill all exchange rate information data"
      @on-save="onSave"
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
