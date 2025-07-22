<template>
  <main>
    <master-tab />

    <page-header
      title="Edit Customer"
      subtitle="Fill all customer information data"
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
          to: '/master/customers',
        },
      ]"
    />

    <v-row>
      <v-col cols="12">
        <form-master-customer
          ref="formRef"
          :model-value="customerData"
        />
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useCustomerStore } from '~/stores/master/customer.store'
import type { Customer } from '~/types'

const route = useRoute()
const formRef = ref()
const customerStore = useCustomerStore()

const customerId = Number(route.params.id)
const customerData = ref<Partial<Customer>>({})

onMounted(async () => {
  try {
    customerData.value = await customerStore.fetchCustomerById(customerId)
  }
  catch (error) {
    console.error('Failed to load customer', error)
  }
})

const onSave = async () => {
  const formData = formRef.value.getFormData()

  try {
    await customerStore.updateCustomer(customerId, formData)
    navigateTo('/master/customers')
  }
  catch (error) {
    console.error('Update customer failed:', error)
  }
}
</script>
