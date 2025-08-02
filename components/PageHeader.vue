<template>
  <div
    class="px-2 py-2 flex flex-col gap-2 md:flex-row md:items-center md:justify-between"
  >
    <div>
      <h1 class="text-base text-zinc-700 dark:text-zinc-100 font-semibold leading-tight">
        {{ title }}
      </h1>
      <p
        v-if="subtitle"
        class="text-sm text-gray-500 dark:text-gray-400"
      >
        {{ subtitle }}
      </p>
    </div>

    <div
      v-if="actions && actions.length"
      class="flex flex-wrap items-center gap-2"
    >
      <template
        v-for="(action, i) in actions"
        :key="i"
      >
        <access-control
          :roles="action.roles"
          :permission="action.permission"
        >
          <v-btn
            class="rounded-sm"
            :to="action.to"
            :color="action.color || 'primary'"
            :loading="action.loading"
            :disabled="action.disabled || action.loading"
            :type="action.type || 'button'"
            elevation="0"
            @click="action.click"
          >
            <template
              v-if="action.icon"
              #prepend
            >
              <v-icon>{{ action.icon }}</v-icon>
            </template>
            {{ action.label }}
          </v-btn>
        </access-control>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { UserPermission } from '~/types/auth/auth.types'

interface PageAction {
  label: string
  icon?: string
  color?: string
  to?: string
  click?: () => void
  loading?: boolean
  disabled?: boolean
  roles?: string[]
  type?: 'submit' | 'button'
  permission?: {
    module: string
    action: keyof UserPermission
  }
}

defineProps<{
  title: string
  subtitle?: string
  actions?: PageAction[]
}>()
</script>
