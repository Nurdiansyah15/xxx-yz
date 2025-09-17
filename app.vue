<template>
  <v-app>
    <NuxtLayout>
      <NuxtLoadingIndicator />
      <NuxtPage />
    </NuxtLayout>
  </v-app>
</template>

<script setup lang="ts">
import { useAuthStore } from "@/stores/auth/auth.store";

const auth = useAuthStore();

onMounted(() => {
  auth.fetchUser();
});
watch(
  () => auth.user,
  () => {
    if (!auth.user) auth.fetchUser();
  }
);
</script>

<style>
/* Untuk semua elemen yang bisa discroll */
::-webkit-scrollbar {
  width: 4px; /* lebar scrollbar vertikal */
  height: 4px; /* tinggi scrollbar horizontal */
}

::-webkit-scrollbar-track {
  background: transparent; /* background area track */
}

::-webkit-scrollbar-thumb {
  background-color: #a1a1aa; /* warna scroll thumb (abu-abu zinc-400) */
  border-radius: 9999px; /* biar bulat */
}

::-webkit-scrollbar-thumb:hover {
  background-color: #71717a; /* lebih gelap saat hover */
}
</style>
