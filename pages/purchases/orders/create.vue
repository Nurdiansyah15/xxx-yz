<template>
  <main>
    <!-- <y-breadcrumb
      title="Register purchase order"
      subtitle="Fill all purchase order information data"
      @on-save="onSave" /> -->
    <page-header
      title="Register purchase order"
      subtitle="Fill all purchase order information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: save,
          disabled: formValid,
          // roles: ['super_admin'],
          // permission: { module: 'master', action: 'create' },
          // loading: loading,
        },
        {
          label: 'Cancel',
          color: 'grey',
          icon: 'mdi-plus',
          to: '/purchases/orders',
        },
      ]"
    />

    <v-form ref="formRef" v-model="formValid">
      <form-purchase-order />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { VForm } from 'vuetify/components'

useHead({ title: 'Register purchase order' })
const formRef = ref<InstanceType<typeof VForm>>()
const toast = useToast()
const formValid = ref(false)

const save = async () => {
  const isValid = await formRef.value?.validate()

  if (!isValid) {
    toast.error('Validation', 'Please fill all required fields')
    return
  }
}
// const onSave = () => {
//   console.log('save')
// }

onMounted(() => {
  formRef.value?.resetValidation()
  formRef.value?.reset()
})
</script>
