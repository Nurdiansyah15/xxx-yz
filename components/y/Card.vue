<template>
  <v-card
    variant="outlined"
    class="mx-auto border-2 !border-gray-300 dark:!border-zinc-600 shadow-sm"
  >
    <!-- Header -->
    <template #title>
      <div
        class="flex flex-col mb-2 py-2 gap-2 md:flex-row md:items-center md:justify-between"
      >
        <!-- Left side -->
        <div class="flex items-center gap-2">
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
          <div>
            <h5
              class="text-base text-zinc-700 dark:text-zinc-100 font-semibold leading-tight"
            >
              {{ title }}
            </h5>
            <p v-if="subtitle" class="text-sm text-gray-500 dark:text-gray-400">
              {{ subtitle }}
            </p>
          </div>
        </div>

        <!-- Right side (actions) -->
        <div
          v-if="actions && actions.length"
          class="flex flex-wrap items-center gap-2"
        >
          <template v-for="(action, i) in actions" :key="i">
            <access-control
              :roles="action.roles"
              :permission="action.permission"
            >
              <v-btn
                class="rounded-sm"
                size="small"
                :to="action.to"
                :color="action.color || 'primary'"
                :loading="action.loading"
                :disabled="action.disabled || action.loading"
                :type="action.type || 'button'"
                elevation="0"
                @click="action.click"
              >
                <template v-if="action.icon" #prepend>
                  <v-icon>{{ action.icon }}</v-icon>
                </template>
                {{ action.label }}
              </v-btn>
            </access-control>
          </template>
        </div>
      </div>
    </template>

    <!-- Content -->
    <transition name="fade-expand">
      <v-card-text v-show="showContent">
        <slot name="content" />
      </v-card-text>
    </transition>
  </v-card>
</template>

<script setup lang="ts">
import type { UserPermission } from "~/types/auth/auth.types";

const theme = useTheme();
const emit = defineEmits(["showContentChange"]);

interface PageAction {
  label: string;
  icon?: string;
  color?: string;
  to?: string;
  click?: () => void;
  loading?: boolean;
  disabled?: boolean;
  roles?: string[];
  type?: "submit" | "button";
  permission?: {
    module: string;
    action: keyof UserPermission;
  };
}

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: "" },
  showEyeIcon: { type: Boolean, default: true },
  defaultShowContent: { type: Boolean, default: true },
  actions: { type: Array as PropType<PageAction[]>, default: () => [] },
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
