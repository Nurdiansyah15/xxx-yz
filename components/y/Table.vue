<template>
  <v-table
    density="compact"
    class="rounded"
    hover
    :fixed-header="true"
  >
    <template v-if="thead.length > 0">
      <!-- :class="{
              'rounded-l': th === thead[0],
              'rounded-r': th === thead[thead.length - 1],
            }" -->
      <thead>
        <tr>
          <th
            v-for="th in thead"
            :key="th"
            class="!bg-blue-700 dark:!bg-blue-600 text-zinc-100 dark:text-zinc-200"
          >
            {{ th }}
          </th>
          <!-- <th class="!bg-blue-800 text-zinc-100">
          Bank Name
        </th>
        <th class="!bg-blue-800 text-zinc-100">
          Number
        </th>
        <th class="!bg-blue-800 text-zinc-100">
          Book Name
        </th>
        <th class="!bg-blue-800 text-zinc-100">
          Currency
        </th>
        <th class="!bg-blue-800 text-zinc-100">
          Swift Code
        </th>
        <th class="!bg-blue-800 text-zinc-100 rounded-r">
          Action
        </th> -->
        </tr>
      </thead>
    </template>
    <slot name="thead" />
    <tbody>
      <slot name="tbody" />
    </tbody>
  </v-table>
</template>

<script lang="ts" setup>
defineProps({
  thead: {
    type: Array as PropType<string[]>,
    default: () => [],
  },
})
</script>
