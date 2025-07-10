<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register unit"
      subtitle="Fill all unit information data"
      @on-save="onSave"
    />

    <form-master-common-unit />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
