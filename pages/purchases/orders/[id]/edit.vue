<template>
  <main>
    <page-header
      title="Update purchase order"
      subtitle="Fill all purchase order information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: save,
          disabled: !formValid,
        },
        {
          label: 'Cancel',
          color: 'grey',
          icon: 'mdi-plus',
          to: '/purchases/orders',
        },
      ]"
    />

    <v-form
      ref="formRef"
      v-model="formValid"
    >
      <form-purchase-order />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { VForm } from 'vuetify/components'
import { usePurchaseOrderStore } from '~/stores/purchase/purchase-order.store'

useHead({ title: 'Update purchase order' })

const route = useRoute()
const id = Number(route.params?.id || 0)
const formRef = ref<InstanceType<typeof VForm>>()
const toast = useToast()
const formValid = ref(false)
const purchaseStore = usePurchaseOrderStore()
const { payload } = storeToRefs(purchaseStore)

const save = async () => {
  const result = await formRef.value?.validate()

  if (result?.valid) {
    const detailLength = payload.value.purchase_order_details.length
    const hasQty = payload.value.purchase_order_details.every(d => d.po_detail_qty > 0)

    if (detailLength == 0) {
      toast.error('Validation', 'Please add at least one product')
      return
    }

    if (!hasQty) {
      toast.error('Validation', 'Please add at least one quantity')
      return
    }

    await purchaseStore.update(id)
  }
  else {
    toast.error('Validation', 'Please input all required fields')
  }
}

onMounted(async () => {
  formRef.value?.resetValidation()
  formRef.value?.reset()
  payload.value.purchase_order_details = []

  await purchaseStore.getById(id)
})
</script>
