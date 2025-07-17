<template>
  <v-table
    density="compact"
    class="rounded"
    hover
    :fixed-header="true"
  >
    <thead>
      <!-- Baris pertama -->
      <tr>
        <template
          v-for="(th, index) in thead"
          :key="'row1-' + index"
        >
          <th
            v-if="typeof th === 'string'"
            :rowspan="2"
            class="border text-nowrap !bg-blue-700 dark:!bg-blue-600 text-zinc-100 dark:text-zinc-200"
          >
            {{ th }}
          </th>
          <th
            v-else
            :colspan="th.children.length"
            class="border text-nowrap !bg-blue-700 dark:!bg-blue-600 text-zinc-100 dark:text-zinc-200 text-center"
          >
            {{ th.text }}
          </th>
        </template>
      </tr>

      <!-- Baris kedua (jika ada children) -->
      <tr>
        <template
          v-for="(th, index) in thead"
          :key="'row2-' + index"
        >
          <template v-if="typeof th !== 'string'">
            <th
              v-for="(child, cidx) in th.children"
              :key="'child-' + index + '-' + cidx"
              class="border text-nowrap !bg-blue-700 dark:!bg-blue-600 text-zinc-100 dark:text-zinc-200"
            >
              {{ child }}
            </th>
          </template>
        </template>
      </tr>
    </thead>
    <tbody>
      <slot name="tbody" />
    </tbody>
  </v-table>
</template>

<script lang="ts" setup>
import type { Thead } from '~/types/ui/thead-table.types'

defineProps({
  thead: {
    type: Array as PropType<(string | Thead)[]>,
    default: () => [],
  },
})
</script>
