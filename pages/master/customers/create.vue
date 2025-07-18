<template>
  <main>
    <master-tab />

      <page-header
      title="Register Customer"
      subtitle="Fill all customer information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          roles: ['super_admin'],
          loading: customerStore.loading,
          permission: {module: 'master', action: 'create'},
        },
        {
          label: 'Cancel',
          icon: 'mdi-arrow-left',
          color: 'grey',
          to: '/master/customers',
        },
      ]" />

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
  const isValid = await formRef.value?.validate?.()

  if (!isValid) return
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
