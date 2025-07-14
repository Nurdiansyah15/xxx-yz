<template>
  <main>
    <y-breadcrumb
      title="Register sales"
      subtitle="Fill all sales information data"
      @on-save="onSave"
    />

    <form-sales />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
