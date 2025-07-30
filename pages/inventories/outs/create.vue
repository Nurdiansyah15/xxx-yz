<template>
  <main>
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
          to: '/inventories/outs',
        },
      ]"
    />
    <!-- <y-breadcrumb
      title="Register inventory out"
      subtitle="Fill all inventory out information data"
      @on-save="onSave" /> -->

    <form-inventory-out />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
