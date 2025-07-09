<template>
  <main>
    <y-master-tab />

    <y-breadcrumb
      title="Register warehouse"
      subtitle="Fill all warehouse information data"
      @on-save="onSave"
    />

    <form-warehouse />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
