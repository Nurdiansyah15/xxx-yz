<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register currency"
      subtitle="Fill all currency information data"
      @on-save="onSave"
    />

    <form-master-common-currency />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
