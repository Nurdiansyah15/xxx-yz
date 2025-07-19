<template>
  <main>
    <master-tab />

    <page-header
      title="Users"
      subtitle="List of Users"
      :actions="headerActions"
    />

    <v-row>
      <v-col cols="12">
        <y-card
          title="User Information"
          class="mt-2"
        >
          <template #content>
            <form-master-user ref="formRef" />
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/stores/master/user.store'

const headerActions = ref<any>([
  {
    label: 'Create User',
    to: '/master/users/create',
    icon: 'mdi-account-plus',
    color: 'primary',
    roles: ['super_admin'],
    permission: { module: 'master', action: 'create' },
  },
])
const formRef = ref()
const userStore = useUserStore()

const onSave = async () => {
  const isValid = await formRef.value?.validate?.()
  if (!isValid) return

  const formData = formRef.value.getFormData()

  try {
    await userStore.createUser(formData)
    navigateTo('/master/users')
    // Optional redirect or reset form here
    // example: navigateTo('/master/users') or formRef.value.resetForm()
  }
  catch (error) {
    console.error('Create user failed:', error)
  }
}
</script>
