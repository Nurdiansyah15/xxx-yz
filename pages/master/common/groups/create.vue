<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register group"
      subtitle="Fill all group information data"
      @on-save="onSave"
    />

    <form-master-common-group />
  </main>
</template>

<script lang="ts" setup>
const toast = useToast()

const onSave = () => {
  console.log('save')

  toast.success('Berhasil', 'Data berhasil disimpan.')

  navigateTo('/master/common/groups')
}
</script>
