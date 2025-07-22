<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Edit material"
      subtitle="Fill all material information data"
      back-url="/master/materials"
      @on-save=" materialStore.update(id)"
    />

    <form-master-material />
  </main>
</template>

<script lang="ts" setup>
import { useMaterialStore } from '~/stores/master/material.store'

const route = useRoute()
const id = Number(route.params?.id || 0)
const materialStore = useMaterialStore()

onMounted(async () => {
  await materialStore.getById(id)
})
</script>
