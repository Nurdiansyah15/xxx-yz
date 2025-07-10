<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register PPH"
      subtitle="Fill all PPH information data"
      @on-save="onSave"
    />

    <form-master-common-pph />
  </main>
</template>

<script lang="ts" setup>
const toast = useToast()

const onSave = () => {
  console.log('save')

  toast.success('Berhasil', 'Data berhasil disimpan.')

  navigateTo('/master/common/pph')
}
</script>
