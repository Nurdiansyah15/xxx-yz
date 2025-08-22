<template>
  <div class="flex items-center gap-5 p-3">
    <v-avatar size="32">
      <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Profile" />
    </v-avatar>
    <div v-if="expanded" class="flex flex-col">
      <span class="text-sm font-semibold">{{ name }}</span>
      <span class="text-xs text-gray-500">{{ role }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  expanded: {
    type: Boolean,
    default: false
  },
  name: {
    type: String,
    default: "User Name"
  },
  role: {
    type: String,
    default: "Role"
  }
})
</script>
