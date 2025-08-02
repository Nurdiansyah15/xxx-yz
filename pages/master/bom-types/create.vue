<template>
  <main>
    <master-tab />
    <page-header
      title="REGISTER BOM TYPE"
      subtitle="Fill all bom type information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          to: '/master/bom-types/create',
        },
        {
          label: 'Clear',
          icon: 'mdi-refresh',
          color: 'info',
        },
        {
          label: 'Upload',
          icon: 'mdi-file-excel',
          color: 'secondary',
          to: '/master/bom-types/upload',
        },
      ]"
    />
    <y-card title="BOM TYPE INFORMATION">
      <template #content>
        <y-row>
          <y-col
            cols="12"
            sm="3"
          >
            <y-input label="BOM Type ID" />
          </y-col>
          <y-col
            cols="12"
            sm="3"
          >
            <y-input label="BOM Type Name" />
          </y-col>
          <y-col
            cols="12"
            sm="3"
          >
            <y-input label="Description" />
          </y-col>
          <y-col
            cols="12"
            sm="3"
          >
            <v-radio-group
              inline
              label="Use"
              density="compact"
            >
              <v-radio
                label="Yes"
                value="yes"
              />
              <v-radio
                label="No"
                value="no"
              />
            </v-radio-group>
          </y-col>
        </y-row>
      </template>
    </y-card>
    <y-card
      title="Product Information"
      class="mt-4"
    >
      <template #content>
        <div class="d-flex flex-column gap-2 mb-4">
          <div class="d-flex ga-2">
            <v-btn
              variant="outlined"
              prepend-icon="mdi-file-document"
            >
              ADD MATERIA
            </v-btn>
          </div>
        </div>
        <v-data-table-server
          class="mb-2 border border-zinc-300"
          density="comfortable"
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
    title: 'Item Code',
    key: 'item_code',
  },
  {
    title: 'Item Name',
    key: 'item_name',
  },
  {
    title: 'Description',
    key: 'description',
  },
  {
    title: 'Unit',
    key: 'unit',
  },
  {
    title: 'Price Buy',
    key: 'price_buy',
  },
  {
    title: 'Action',
    key: 'action',
  },
]
</script>
