<template>
  <main>
    <master-tab />
    <page-header
      title="REGISTER BOM TYPE"
      subtitle="Fill all bom type information data"
      :actions="[
        {
          label: 'Search',
          icon: 'mdi-magnify',
          color: 'success',
        },
        {
          label: 'Clear',
          icon: 'mdi-refresh',
          color: 'gray',
        },
        {
          label: 'Register',
          icon: 'mdi-plus',
          color: 'secondary',
          to: '/master/bom-types/create',
        },
      ]"
    />
    <y-card title="FILTER SEARCH">
      <template #content>
        <y-row>
          <y-col
            cols="12"
            sm="4"
          >
            <y-input label="BOM Type ID" />
          </y-col>
          <y-col
            cols="12"
            sm="4"
          >
            <y-input label="BOM Type Name" />
          </y-col>

          <y-col
            cols="12"
            sm="4"
          >
            <y-autocomplete
              label="Status"
              :items="['Active', 'Inactive']"
            />
          </y-col>
        </y-row>
      </template>
    </y-card>
    <y-card
      title="Product Information"
      class="mt-4"
    >
      <template #content>
        <v-data-table-server
          class="mb-2 border border-zinc-300"
          density="compact"
          sticky
          :header-props="{
            class:
              'bg-primary text-white whitespace-nowrap border border-zinc-300',
          }"
          :row-props="{
            class: 'whitespace-nowrap border-b border-zinc-200',
          }"
          :cell-props="{
            class: 'border-x border-zinc-200 px-2 py-2',
          }"
          height="47vh"
          :headers="headers"
          :items="[]"
          :items-length="0"
          :loading="false"
          :item-value="'id'"
          :items-per-page-options="[10, 20, 50, 100]"
          loading-text="Loading... Please wait"
          @update:page="(page) => {}"
          @update:items-per-page="(n) => {}"
        />
      </template>
    </y-card>
  </main>
</template>

<script setup lang="ts">
const headers = [
  {
    title: 'BOM Type ID',
    key: 'bom_type_id',
  },
  {
    title: 'BOM Type Name',
    key: 'bom_type_name',
  },
  {
    title: 'Description',
    key: 'description',
  },
  {
    title: 'use',
    key: 'use',
  },
  {
    title: 'Action',
    key: 'action',
  },
]
</script>
