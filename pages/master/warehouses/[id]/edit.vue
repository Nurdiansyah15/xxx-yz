<template>
  <main>
    <master-tab />
    <page-header
      title="Edit Warehouse"
      subtitle="Edit warehouse information data"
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
          to: '/master/warehouses',
        },
      ]"
    />
    <form-master-warehouse
      ref="formRef"
      :model-value="formData"
    />
  </main>
</template>

<script lang="ts" setup>
import { useWarehouseStore } from '@/stores/master/warehouse.store'
import type { WarehousePayload } from '@/types/master/warehouse.types'

const formRef = ref()
const route = useRoute()
const id = Number(route.params.id)
const formData = ref<Partial<WarehousePayload>>({})
const warehouseStore = useWarehouseStore()

onMounted(async () => {
  const data = await warehouseStore.fetchWarehouseById(id)
  formData.value = data
})

const onUpdate = async () => {
  const payload = formRef.value.getFormData()
  await warehouseStore.updateWarehouse(id, payload)
}
</script>
