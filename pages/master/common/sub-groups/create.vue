<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register sub group"
      subtitle="Fill all sub group information data"
      @on-save="onSave"
    />

    <form-master-common-sub-group />
  </main>
</template>

<script lang="ts" setup>
const toast = useToast()

const onSave = () => {
  console.log('save')

  toast.success('Berhasil', 'Data berhasil disimpan.')

  navigateTo('/master/common/sub-groups')
}
</script>
