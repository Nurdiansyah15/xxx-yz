<template>
  <v-btn
    :color="theme.global.current.value.dark ? `${color}-darken-2` : `${color}-lighten-2`"
  >
    <slot />
  </v-btn>
</template>

<script lang="ts" setup>
const theme = useTheme()

defineProps({
  color: {
    type: String as PropType<string>,
    default: undefined,
  },
})
</script>

<style>

</style>
