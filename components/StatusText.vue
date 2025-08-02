<template>
  <div
    :class="setStatusColor(status)"
    class="px-1 rounded text-zinc-900 text-xs font-mono text-center"
  >
    {{ status }}
  </div>
</template>

<script lang="ts" setup>
defineProps({
  status: {
    type: String,
    required: true,
  },
})
</script>
