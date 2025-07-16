<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Edit User"
      subtitle="Update user information"
      back-url="/master/users"
      @on-save="onSave"
    />

    <v-row>
      <v-col cols="12">
        <y-card
          title="User Information"
          class="mt-2"
        >
          <template #content>
            <form-master-user
              ref="formRef"
              :model-value="userData"
            />
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/stores/master/user.store'
import { useRoute } from 'vue-router'

import type { UserPayload } from '@/types/'

const route = useRoute()
const userStore = useUserStore()

const userId = Number(route.params.id)
const formRef = ref()
const userData = ref<Partial<UserPayload>>({})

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
      registration_date: res.registrationDate,
      expiration_date: res.expirationDate,
      is_active: res.isActive,
      avatar: null, // file not available
      avatar_preview: res?.photo || null,
    }
  }
  catch (err) {
    console.error(err)
  }
})

const onSave = async () => {
  const form = formRef.value.getFormData()

  await userStore.updateUser(userId, form) // ← kamu update payload-nya juga ya
}
</script>
