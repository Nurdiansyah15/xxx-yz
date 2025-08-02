<template>
  <main>
    <!-- <y-breadcrumb
      title="Register purchase order"
      subtitle="Fill all purchase order information data"
      @on-save="onSave" /> -->
    <page-header
      title="Register purchase order"
      subtitle="Fill all purchase order information data"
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
          to: '/purchases/orders',
        },
      ]"
    />

    <form-purchase-order />
  </main>
</template>

<script lang="ts" setup>
// const onSave = () => {
//   console.log('save')
// }
</script>
