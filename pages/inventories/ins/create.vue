<template>
  <main>
    <!-- <y-breadcrumb
      title="Register inventory in"
      subtitle="Fill all inventory in information data"
      @on-save="onSave"
    /> -->
    <page-header
      title="Register inventory in"
      subtitle="Fill all inventory in information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          disabled: !formValid,
          type: 'submit',
        },
        {
          label: 'Cancel',
          color: 'grey',
          icon: 'mdi-plus',
          to: '/inventories/ins',
        },
      ]"
    />
    <v-form
      ref="formRef"
      v-model="formValid"
    >
      <form-inventory-in />
    </v-form>
  </main>
</template>

<script setup lang="ts">
import { VForm } from 'vuetify/components'

const formValid = ref(false)
const formRef = ref<InstanceType<typeof VForm>>()
</script>
