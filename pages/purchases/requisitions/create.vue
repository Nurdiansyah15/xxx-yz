<template>
  <main>
    <y-breadcrumb
      title="Register purchase requisition"
      subtitle="Fill all purchase requisition information data"
      @on-save="onSave"
    />

    <form-purchase-requisition />
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
