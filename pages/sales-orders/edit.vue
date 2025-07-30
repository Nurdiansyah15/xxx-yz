<template>
  <main>
    <y-breadcrumb
      title="Update sales"
      subtitle="Fill all sales information data"
      @on-save="onSave"
    />

    <v-form
      ref="formRef"
      v-model="formValid"
    >
      <form-sales />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { VForm } from 'vuetify/components'
import { useSalesStore } from '~/stores/sales/sales.store'

const route = useRoute()
const id = Number(route.params?.id || 0)
const formValid = ref(false)
const formRef = ref<InstanceType<typeof VForm>>()
const salesStore = useSalesStore()
const toast = useToast()
const { payload } = storeToRefs(salesStore)

const onSave = async () => {
  if (payload.value.sales_order_details.length == 0) {
    toast.error('Error', 'Please add at least one product')
    return
  }

  if (payload.value.sales_order_details.every(d => d.so_detail_qty <= 0)) {
    toast.error('Error', 'Please add at least one quantity')
    return
  }

  await salesStore.update(id)
}

onMounted(async () => {
  formRef.value?.resetValidation()

  await salesStore.getById(id)
})
</script>
