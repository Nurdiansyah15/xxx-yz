<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register bank"
      subtitle="Fill all bank information data"
      back-url="/master/common"
      @on-save="onSave"
    />

    <form-bank />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
