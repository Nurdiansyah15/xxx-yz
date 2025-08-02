<template>
  <main>
    <!-- <y-breadcrumb
      title="Register purchase requisition"
      subtitle="Fill all purchase requisition information data"
      @on-save="onSave" /> -->
    <page-header
      title="Register purchase requisition"
      subtitle="Fill all purchase requisition information data"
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
          to: '/purchases/requisitions',
        },
      ]"
    />
    <form-purchase-requisition />
  </main>
</template>

<script lang="ts" setup>
// const onSave = () => {
//   console.log('save')
// }
</script>
