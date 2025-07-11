<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Register product"
      subtitle="Fill all product information data"
      @on-save="onSave"
    />

    <form-master-product />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
