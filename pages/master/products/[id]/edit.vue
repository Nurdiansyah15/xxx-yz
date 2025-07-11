<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Edit product"
      subtitle="Edit product information data"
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
