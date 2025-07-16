<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Register Customer"
      subtitle="Fill all customer information data"
      @on-save="onSave"
    />

    <v-row>
      <v-col cols="12">
        <form-master-customer ref="formRef" />
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useCustomerStore } from '~/stores/master/customer.store'

const formRef = ref()
const customerStore = useCustomerStore()

const onSave = async () => {
  const formData = formRef.value.getFormData()

  try {
    await customerStore.createCustomer(formData)
    navigateTo('/master/customers')
  }
  catch (error) {
    console.error('Create customer failed:', error)
  }
}
</script>
