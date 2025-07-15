<template>
  <v-list-group
    :value="group"
    fluid
  >
    <template #activator="{ props }">
      <v-list-item
        v-bind="props"
        color="primary"
        class="mt-3"
        :active="route.path.includes(active)"
        :exact="false"
        active-class="v-list-item--active"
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

    <div
      class="transition-all duration-200 ease-in-out overflow-hidden pl-1"
      :class="hover ? 'w-full pl-3' : 'w-10'"
    >
      <v-list-item
        v-for="(s, i) in submenus"
        :key="i"
        :to="s.to"
        color="primary"
        :active="route.path.includes(s.active)"
        :exact="false"
        active-class="v-list-item--active"
        class="transition-all duration-200 ease-in-out mt-1"
      >
        <template #prepend>
          <v-icon class="text-center ml-[-1px] mr-[-10px]">
            {{ s.icon }}
          </v-icon>
        </template>
        <v-list-item-title
          class="!text-base transition-opacity duration-200"
          :class="hover ? 'opacity-100' : 'opacity-0'"
        >
          {{ s.title }}
        </v-list-item-title>
      </v-list-item>
    </div>
  </v-list-group>
</template>

<script lang="ts" setup>
const route = useRoute()

type Menu = {
  title: string
  to: string
  icon: string
  active: string
}

defineProps({
  hover: {
    type: Boolean,
    default: false,
  },
  group: {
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
    type: String,
    required: true,
  },
  submenus: {
    type: Array as PropType<Menu[]>,
    default: () => [],
  },
})
</script>

<style scoped>
.v-list-item--active {
  @apply !bg-blue-700 !text-white dark:!bg-blue-600 dark:!text-zinc-200;
}
</style>
