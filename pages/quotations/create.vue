<template>
  <main>
    <y-breadcrumb
      title="Register quotation"
      subtitle="Fill all quotation information data"
      @on-save="onSave"
    />

    <form-quotation />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
