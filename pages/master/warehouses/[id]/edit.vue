<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Edit warehouse"
      subtitle="Fill all warehouse information data"
      back-url="/master/warehouses"
      @on-save="onSave"
    />

    <v-form v-model="formValid">
      <form-master-warehouse />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { useWarehouseStore } from '~/stores/master/warehouse.store'

const route = useRoute()
const id = Number(route.params?.id || 0)
const warehouseStore = useWarehouseStore()
const formValid = ref(false)
const onSave = async () => {
  await warehouseStore.save()
}

onMounted(async () => {
  await warehouseStore.getById(id)
})
</script>
