<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Edit User"
      subtitle="Update user information"
      @on-save="onSave"
    />

    <v-row>
      <v-col cols="12">
        <y-card title="User Information" class="mt-2">
          <template #content>
            <form-master-user ref="formRef" :modelValue="userData" />
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/stores/master/user.store'
import { useRoute } from 'vue-router'

import type { CreateUserPayload } from '@/types/'

const route = useRoute()
const userStore = useUserStore()

const userId = Number(route.params.id)
const formRef = ref()
const userData = ref<Partial<CreateUserPayload>>({})

onMounted(async () => {
  try {
    const res = await userStore.fetchUserById(userId) 
    userData.value = {
      name: res.name,
      username: res.username,
      email: res.email,
      password: '', // default empty or fetched if available
      password_confirmation: '', // default empty or fetched if available
      role: res.role,
      workplace: res.workplace,
      registration_date: res.registration_date,
      expiration_date: res.expiration_date,
      is_active: res.is_active,
      avatar: null, // file not available
      avatar_preview: res.photo,
    }
  } catch (err) {
    console.error(err)
  }
})

const onSave = async () => {
  const form = formRef.value.getFormData()

  await userStore.updateUser(userId, form) // ← kamu update payload-nya juga ya
}
</script>
