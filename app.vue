<template>
  <v-app>
    <NuxtLayout>
      <NuxtLoadingIndicator />
      <NuxtPage />
    </NuxtLayout>
  </v-app>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth/auth.store'

const auth = useAuthStore()

onMounted(() => {
  auth.fetchUser()
})
watch(
  () => auth.user,
  () => {
    if (!auth.user) auth.fetchUser()
  },
)
</script>
