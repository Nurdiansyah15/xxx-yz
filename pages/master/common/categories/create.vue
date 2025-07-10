<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register category"
      subtitle="Fill all category information data"
      @on-save="onSave"
    />

    <form-master-common-category />
  </main>
</template>

<script lang="ts" setup>
const toast = useToast()

const onSave = () => {
  console.log('save')

  toast.success('Berhasil', 'Data berhasil disimpan.')

  navigateTo('/master/common/categories')
}
</script>
