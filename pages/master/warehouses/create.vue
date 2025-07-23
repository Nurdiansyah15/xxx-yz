<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Register warehouse"
      subtitle="Fill all warehouse information data"
      @on-save="onSave"
    />

    <v-form v-model="formValid">
      <form-master-warehouse />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { useWarehouseStore } from '~/stores/master/warehouse.store'

const warehouseStore = useWarehouseStore()
const formValid = ref(false)
const { payload } = storeToRefs(warehouseStore)
const onSave = async () => {
  await warehouseStore.save()
}

onMounted(() => {
  payload.value = {
    warehouse_name: null,
    work_place_id: null,
    is_warehouse_active: true,
    is_warehouse_exim_report: true,
  }
})
</script>
