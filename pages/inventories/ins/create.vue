<template>
  <main>
    <y-breadcrumb
      title="Register inventory in"
      subtitle="Fill all inventory in information data"
      @on-save="onSave"
    />

    <form-inventory-in />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
