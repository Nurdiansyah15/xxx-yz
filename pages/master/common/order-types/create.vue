<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register order type"
      subtitle="Fill all order type information data"
      @on-save="onSave"
    />

    <form-master-common-order-type />
  </main>
</template>

<script lang="ts" setup>
const toast = useToast()

const onSave = () => {
  console.log('save')

  toast.success('Berhasil', 'Data berhasil disimpan.')

  navigateTo('/master/common/order-types')
}
</script>
