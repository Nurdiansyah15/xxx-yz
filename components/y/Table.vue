<template>
  <v-table
    density="comfortable"
    class="rounded"
    hover
    :fixed-header="true"
  >
    <thead>
      <tr
        class="bg-primary text-white whitespace-nowrap border border-zinc-30"
      >
        <template
          v-for="(th, index) in thead"
          :key="'row1-' + index"
        >
          <th
            v-if="typeof th === 'string'"
            :rowspan="2"
            class="bg-primary text-white whitespace-nowrap border border-zinc-30"
          >
            {{ th }}
          </th>
          <th
            v-else
            :colspan="th.children.length"
            class="bg-primary text-white whitespace-nowrap border border-zinc-30 text-center"
          >
            {{ th.text }}
          </th>
        </template>
      </tr>
      <tr
        class="bg-primary text-white whitespace-nowrap border border-zinc-30"
      >
        <template
          v-for="(th, index) in thead"
          :key="'row2-' + index"
        >
          <template v-if="typeof th !== 'string'">
            <th
              v-for="(child, cidx) in th.children"
              :key="'child-' + index + '-' + cidx"
              class="bg-primary text-white whitespace-nowrap border border-zinc-30"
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
import type { Thead } from '~/types/ui/thead-table.types';

defineProps({
  thead: {
    type: Array as PropType<(string | Thead)[]>,
    default: () => [],
  },
})
</script>
