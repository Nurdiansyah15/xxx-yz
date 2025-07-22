<template>
  <main>
    <master-tab />

    <page-header
      title="Edit User"
      subtitle="Edit user information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
        },
        {
          label: 'Cancel',
          icon: 'mdi-arrow-left',
          color: 'grey',
          to: '/master/users',
        },
      ]"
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
import type { User } from '~/types'

const route = useRoute()
const userStore = useUserStore()

const userId = Number(route.params.id)
const formRef = ref()
const userData = ref<Partial<User>>({})

onMounted(async () => {
  try {
    const res = await userStore.fetchUserById(userId)
    userData.value = res
  }
  catch (err) {
    console.error(err)
  }
})

const onSave = async () => {
  const form = formRef.value.getFormData()
  await userStore.updateUser(userId, form) // ← kamu update payload-nya juga ya
  navigateTo('/master/users')
}
</script>
