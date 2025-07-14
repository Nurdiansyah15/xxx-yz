<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Edit Customer"
      subtitle="Update customer information"
      @on-save="onSave"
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
import { onMounted, ref } from "vue"
import { useRoute, useRouter } from "vue-router"
import { useCustomerStore } from "~/stores/master/customer.store"
import type { CustomerPayload } from "~/types"

const route = useRoute()
const router = useRouter()
const formRef = ref()
const customerStore = useCustomerStore()

const customerId = Number(route.params.id)
const customerData = ref<Partial<CustomerPayload>>({})

onMounted(async () => {
  try {
    customerData.value = await customerStore.fetchCustomerById(customerId)
  } catch (error) {
    console.error("Failed to load customer", error)
  }
})

const onSave = async () => {
  const formData = formRef.value.getFormData()

  try {
    await customerStore.updateCustomer(customerId, formData)
    router.push("/master/customers") // atau route list customer
  } catch (error) {
    console.error("Update customer failed:", error)
  }
}
</script>
