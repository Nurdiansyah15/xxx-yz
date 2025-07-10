<template>
  <main>
    <master-tab />

    <common-tab />

    <y-breadcrumb
      title="Register workplace"
      subtitle="Fill all workplace information data"
      @on-save="onSave"
    />

    <form-master-common-workplace />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
