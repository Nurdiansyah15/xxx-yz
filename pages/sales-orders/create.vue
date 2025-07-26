<template>
  <main>
    <y-breadcrumb
      title="Register sales"
      subtitle="Fill all sales information data"
      @on-save="onSave"
    />

    <v-form
      ref="formRef"
      v-model="formValid"
    >
      <form-sales />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { VForm } from 'vuetify/components'

const formValid = ref(false)
const formRef = ref<InstanceType<typeof VForm>>()

const onSave = () => {
  console.log('save')
}
</script>
