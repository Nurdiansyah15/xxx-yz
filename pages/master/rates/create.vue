<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Register exchange rate"
      subtitle="Fill all exchange rate information data"
      @on-save="onSave"
    />

    <form-master-exchange-rate />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
