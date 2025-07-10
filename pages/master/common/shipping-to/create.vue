<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register shipping to"
      subtitle="Fill all shipping to information data"
      @on-save="onSave"
    />

    <form-master-common-shipping-to />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
