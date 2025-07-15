<template>
  <main>
    <y-breadcrumb
      title="Register purchase order"
      subtitle="Fill all purchase order information data"
      @on-save="onSave"
    />

    <form-purchase-order />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
