<template>
  <transition-group
    name="toast-stagger"
    tag="div"
    class="fixed top-8 left-1/2 -translate-x-1/2 z-[9999] space-y-3 w-6/12 px-4"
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
  transform: translateY(-20%) scale(0.95);
}
.toast-stagger-leave-to {
  opacity: 0;
  transform: translateY(-20%) scale(0.95);
}
</style>
