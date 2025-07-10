<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register VAT"
      subtitle="Fill all VAT information data"
      @on-save="onSave"
    />

    <form-master-common-vat />
  </main>
</template>

<script lang="ts" setup>
const toast = useToast()

const onSave = () => {
  console.log('save')

  toast.success('Berhasil', 'Data berhasil disimpan.')

  navigateTo('/master/common/vats')
}
</script>
