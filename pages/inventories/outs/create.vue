<template>
  <main>
    <y-breadcrumb
      title="Register inventory out"
      subtitle="Fill all inventory out information data"
      @on-save="onSave"
    />

    <form-inventory-out />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
