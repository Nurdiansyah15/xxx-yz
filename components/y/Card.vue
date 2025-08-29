<template>
  <v-card
    variant="outlined"
    class="mx-auto border-2 !border-gray-300 dark:!border-zinc-600 shadow-sm"
  >
    <template #title>
      <slot name="header">
        <div
          class="flex justify-start items-center text-zinc-700 gap-2 dark:!text-zinc-200"
        >
          <template v-if="showEyeIcon">
            <v-btn
              :icon="showContent ? 'mdi-eye-off' : 'mdi-eye'"
              variant="tonal"
              density="compact"
              size="small"
              :color="
                theme.global.current.value.dark
                  ? 'grey-lighten-2'
                  : 'grey-darken-2'
              "
              @click="showContent = !showContent"
            />
          </template>
          <h5 class="text-base text-zinc-600 dark:text-zinc-300">
            {{ title }}
          </h5>
        </div>
      </slot>
    </template>

    <transition name="fade-expand">
      <v-card-text v-show="showContent">
        <slot name="content" />
      </v-card-text>
    </transition>
  </v-card>
</template>

<script setup lang="ts">
const theme = useTheme();

const emit = defineEmits(["showContentChange"]);

const props = defineProps({
  title: {
    type: String as PropType<string>,
    required: true,
  },
  showEyeIcon: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  defaultShowContent: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
});

const showContent = ref(props.defaultShowContent);

watch(
  () => showContent.value,
  (val) => {
    emit("showContentChange", val);
  }
);
</script>

<style scoped>
.fade-expand-enter-active,
.fade-expand-leave-active {
  transition: all 0.2s ease;
}
.fade-expand-enter-from,
.fade-expand-leave-to {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
}
.fade-expand-enter-to,
.fade-expand-leave-from {
  max-height: 1000px;
  opacity: 1;
}
</style>
