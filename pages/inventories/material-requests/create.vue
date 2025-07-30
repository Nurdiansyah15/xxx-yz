<template>
  <main>
    <!-- <y-breadcrumb
      title="Register request material"
      subtitle="Fill all request material information data"
      @on-save="onSave" /> -->
    <page-header
      title="Register request material"
      subtitle="Fill all request material information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'green-lighten-2',
          click: onSave,
        },
        {
          label: 'Cancel',
          color: 'grey',
          icon: 'mdi-plus',
          to: '/inventories/material-requests',
        },
      ]"
    />
    <form-inventory-material-request />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
