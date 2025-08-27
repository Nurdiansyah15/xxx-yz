<template>
  <div
    :class="setStatusColor(status)"
    class="px-1 rounded text-white text-xs font-mono text-center"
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
});
</script>
