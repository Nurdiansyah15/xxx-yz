<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register division"
      subtitle="Fill all division information data"
      @on-save="onSave"
    />

    <form-master-common-division />
  </main>
</template>

<script lang="ts" setup>
const toast = useToast()
const onSave = () => {
  console.log('save')
  toast.success('Berhasil', 'Data berhasil disimpan.')
  navigateTo('/master/common/divisions')
}
</script>
