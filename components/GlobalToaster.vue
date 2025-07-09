<template>
  <transition-group
    name="toast-stagger"
    tag="div"
    class="fixed top-5 right-4 z-[9999] space-y-3"
  >
    <FloatingToast
      v-for="(toast, index) in store.toasts"
      :key="toast.id"
      v-bind="toast"
      :style="`transition-delay: ${index * 100}ms`"
      @close="store.remove"
    />
  </transition-group>
</template>

<script setup lang="ts">
const store = useToastStore()
</script>

<style scoped>
.toast-stagger-enter-active,
.toast-stagger-leave-active {
  transition: all 0.4s ease;
}
.toast-stagger-enter-from {
  opacity: 0;
  transform: translateX(100%) scale(0.95);
}
.toast-stagger-leave-to {
  opacity: 0;
  transform: translateX(100%) scale(0.95);
}
</style>
