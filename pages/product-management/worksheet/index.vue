<template>
  <main>
    <page-header
      title="Worksheet Management"
      subtitle="Manage your production worksheets"
      :actions="[
        {
          label: 'Create ',
          icon: 'mdi-plus',
          color: 'primary',
          to: '/product-management/worksheet/create',
          roles: ['super_admin'],
        },

        {
          label: 'Export Excel',
          icon: 'mdi-file-export',
          color: 'secondary',
        },
      ]"
    />

    <y-card title="Filter Search">
      <template #content>
        <div class="flex flex-row flex-wrap gap-2">
          <y-autocomplete
            label="Date Type"
            clear
            :items="[
              'Order Date',
              'Delivery Date',
              'Schedule Start Date',
              'Schedule End Date',
            ]"
          />
          <y-date-picker label="Start Date" />
          <y-date-picker label="End Date" />
          <y-input label="Customer PO No" />
          <y-input label="Customer Name" />
          <y-input label="Global Search" />
          <div class="flex justify-end gap-2">
            <v-btn
              color="grey-lighten-2"
              prepend-icon="mdi-magnify"
              elevation="0"
            >
              Search
            </v-btn>

            <v-btn
              color="grey-darken-1"
              prepend-icon="mdi-refresh"
              elevation="0"
            >
              Clear
            </v-btn>
          </div>
        </div>
      </template>
    </y-card>
    <y-card title="List Worksheets">
      <template #content>
        <v-data-table-server
          class="mb-2 border-none"
          density="comfortable"
          :header-props="{
            class:
              'bg-primary text-white whitespace-nowrap border border-zinc-30',
          }"
          :row-props="{
            class: 'whitespace-nowrap border-b border-zinc-200',
          }"
          :cell-props="{
            class: 'border-x border-zinc-200 px-2 py-2',
          }"
          sticky
          hover
          height="53vh"
          :headers="headers"
          :loading="false"
          :item-value="'id'"
          :items-per-page-options="[10, 20, 50, 100]"
          :items="[]"
          <<<<<<<
          HEAD
          :items-length="0"
          loading-text="Loading... Please wait"
          =="====="
          :items-length="0"
          loading-text="Loading... Please wait"
          @click:row="(item) => {
            $router.push(`/product-management/worksheet/${item.id}`);
          }"
          @click:row="
            (item) => {
              $router.push(`/product-management/worksheet/${item.id}`);
            }
          "
          @update:page="(page) => {}"
          @update:items-per-page="(n) => {}"
        >
          <template #item.isActive="{ item }">
            <div class="text-center">
              <v-chip
                density="comfortable"
                size="small"
                :color="item.isActive ? 'green' : 'red'"
                dark
                small
              >
                {{ item.isActive ? "Active" : "Inactive" }}
              </v-chip>
            </div>
          </template>
          <template #item.action="{ item }">
            <div class="flex items-center justify-center gap-2">
              <v-btn
                prepend-icon="mdi-pencil"
                size="x-small"
                color="blue-darken-1"
                variant="tonal"
                class="mr-2"
                :to="`/master/customers/${item.id}/edit`"
              >
                Edit
              </v-btn>
              <button-delete-icon
                title="Delete Common Code"
                :description="`Do you want to delete ${item.name} ?`"
                @confirm-delete="onDelete(item.id)"
              />
            </div>
          </template>
        </v-data-table-server>
      </template>
    </y-card>
  </main>
</template>

<script setup lang="ts">
const headers = ref<any>([
  {
    title: 'Order Date',
    key: 'orderDate',
  },
  {
    title: 'Delivery Date',
    key: 'deliveryDate',
  },
  {
    title: 'Customer PO No.',
    key: 'customerPONo',
  },
  {
    title: 'Customer Name',
    key: 'customerName',
  },
  {
    title: 'QTY Orders',
    key: 'qtyOrders',
  },
  {
    title: 'Schedule Start Date',
    key: 'scheduleStartDate',
  },
  {
    title: 'Schedule End Date',
    key: 'scheduleEndDate',
  },
  {
    title: 'Machine No',
    key: 'machineNo',
  },
  {
    title: 'Shift',
    key: 'shift',
  },
])
const onDelete = (id: number) => {
  //   commonCodeStore.deleteCommonCode(id);
}
</script>

<style></style>
