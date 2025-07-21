<template>
  <main>
    <master-tab />

    <page-header
      title="Create Material"
      subtitle="Fill all material information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          roles: ['super_admin'],
          permission: {module: 'master', action: 'create'},
        },
        {
          label: 'Cancel',
          icon: 'mdi-arrow-left',
          color: 'grey',
          to: '/master/materials',
        },
      ]" />

    <form-master-material />
  </main>
</template>

<script lang="ts" setup>
const toast = useToast()
const onSave = () => {
  console.log('save')
  toast.success('Berhasil', 'Data berhasil disimpan.')
  navigateTo('/master/materials')
}
</script>
