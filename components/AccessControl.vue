<script setup lang="ts">
import type { UserPermission } from '~/types/auth/auth.types'

const props = defineProps<{
  roles?: string[]
  permission?: { module: string, action?: keyof UserPermission }
}>()
const { hasRole, hasPermission } = useAcl()
const canAccess = computed(() => {
  if (props.roles && !hasRole(props.roles)) return false
  if (
    props.permission
    && !hasPermission(props.permission.module, props.permission.action ?? 'read')
  )
    return false
  return true
})
</script>

<template>
  <slot v-if="canAccess" />
</template>
