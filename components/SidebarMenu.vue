<template>
  <v-list-item
    :to="to"
    color="primary"
    class="mt-2"
    :active="active"
    :exact="exact"
    :active-class="activeClass"
  >
    <template #prepend>
      <v-icon class="text-center ml-[-1px]">
        {{ icon }}
      </v-icon>
    </template>
    <v-list-item-title class="!text-base">
      {{ title }}
    </v-list-item-title>
  </v-list-item>
</template>

<script lang="ts" setup>
defineProps({
  to: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  active: {
    type: Boolean,
    default: false,
  },
  exact: {
    type: Boolean,
    default: false,
  },
  activeClass: {
    type: String,
    default: 'v-list-item--active',
  },
})
</script>
