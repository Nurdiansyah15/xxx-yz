<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Register warehouse"
      subtitle="Fill all warehouse information data"
      @on-save="onSave"
    />

    <form-master-warehouse />
  </main>
</template>

<script lang="ts" setup>
const toast = useToast()

const onSave = () => {
  console.log('save')
  toast.success('Berhasil', 'Data berhasil disimpan.')
  navigateTo('/master/warehouses')
}
</script>
