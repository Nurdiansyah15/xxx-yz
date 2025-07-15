<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Register warehouse"
      subtitle="Fill all warehouse information data"
      @on-save="onSave"
    />

    <form-master-warehouse ref="formRef" />
  </main>
</template>

<script lang="ts" setup>
import { useWarehouseStore } from "~/stores/master/warehouse.store";

const warehouseStore = useWarehouseStore()
const formRef = ref()

const onSave = async () => {
  const payload = formRef.value.getFormData()
  // console.log('submit payload', payload)
  await warehouseStore.createWarehouse(payload)
  // toast.success('Berhasil', 'Data berhasil disimpan.')
  navigateTo('/master/warehouses')
}
</script>


