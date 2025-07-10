<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register term payment"
      subtitle="Fill all term payment information data"
      @on-save="onSave"
    />

    <form-master-common-term-payment />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
