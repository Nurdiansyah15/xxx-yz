<template>
  <main>
    <!-- <y-breadcrumb
      title="Register inventory in"
      subtitle="Fill all inventory in information data"
      @on-save="onSave"
    /> -->
    <page-header
      title="Register inventory in"
      subtitle="Fill all inventory in information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'green-lighten-2',
        },
        {
          label: 'Cancel',
          color: 'grey',
          icon: 'mdi-plus',
          to: '/inventories/ins',
        },
      ]"
    />
    <form-inventory-in />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
