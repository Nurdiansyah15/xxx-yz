<template>
  <div class="bg-gray-100 dark:bg-gray-700 rounded overflow-hidden border-b dark:!border-zinc-500 shadow-sm mb-2">
    <div class="grid grid-cols-8">
      <template
        v-for="(t, i) in tabs"
        :key="i"
      >
        <div
          :class="[
            'border-b p-2 w-full text-center',
            isActive(t)
              ? 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold dark:!text-zinc-200'
              : 'hover:bg-gray-200 text-zinc-700 dark:text-zinc-200 dark:hover:bg-gray-600',
          ]"
        >
          <nuxt-link
            v-if="t.to"
            :to="t.to"
            class="hover:underline flex items-center justify-center text-center h-full w-full text-nowrap"
          >
            {{ t.name }}
          </nuxt-link>
          <button
            v-else
            type="button"
            class="hover:underline flex items-center justify-center text-center h-full w-full text-nowrap"
            @click="() => t.onClick?.()"
          >
            {{ t.name }}
          </button>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()

type TabItem = {
  name: string
  to?: string
  onClick?: () => void
}

const props = defineProps<{
  tabs: TabItem[]
  activeName?: string
}>()

const isActive = (tab: TabItem) => {
  if (tab.to) return route.path === tab.to
  return props.activeName === tab.name
}
</script>
