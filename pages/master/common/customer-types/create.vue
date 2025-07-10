<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register customer type"
      subtitle="Fill all customer type information data"
      @on-save="onSave"
    />

    <form-master-common-customer-type />
  </main>
</template>

<script lang="ts" setup>
const toast = useToast()

const onSave = () => {
  console.log('save')

  toast.success('Berhasil', 'Data berhasil disimpan.')

  navigateTo('/master/common/customer-types')
}
</script>
