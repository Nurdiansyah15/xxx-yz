<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register HS code"
      subtitle="Fill all HS code information data"
      @on-save="onSave"
    />

    <form-master-common-hs-code />
  </main>
</template>

<script lang="ts" setup>
const toast = useToast()

const onSave = () => {
  console.log('save')

  toast.success('Berhasil', 'Data berhasil disimpan.')

  navigateTo('/master/common/hs-codes')
}
</script>
