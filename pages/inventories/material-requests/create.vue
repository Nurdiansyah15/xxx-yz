<template>
  <main>
    <y-breadcrumb
      title="Register request material"
      subtitle="Fill all request material information data"
      @on-save="onSave"
    />

    <form-inventory-material-request />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
