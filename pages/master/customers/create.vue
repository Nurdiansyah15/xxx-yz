<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Register Customer"
      subtitle="Fill all customer information data"
      @on-save="onSave"
    />

    <v-row>
      <v-col cols="12">
        <form-master-customer />
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
const onSave = () => {
  console.log('save')
}
</script>
