<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register I/O type"
      subtitle="Fill all I/O type information data"
      @on-save="onSave"
    />

    <form-master-common-io-type />
  </main>
</template>

<script lang="ts" setup>
const toast = useToast()

const onSave = () => {
  console.log('save')

  toast.success('Berhasil', 'Data berhasil disimpan.')

  navigateTo('/master/common/io-types')
}
</script>
