<template>
  <main>
    <!-- <div class="flex flex-col mb-3 shadow">
      <div class="bg-green-200 rounded-t px-3 py-1">
        <div class="flex justify-between text-zinc-700">
          <div class="flex justify-start gap-2">
            <v-img
              aspect-ratio="1/1"
              cover
              class="rounded"
              width="20"
              height="20"
              src="https://cdn.vuetifyjs.com/images/parallax/material.jpg"
            />
            <p class="text-zinc-700">User registered successfully!</p>
          </div>
          <div>
            <span class="text-xs mr-2 text-zinc-500 font-thin">Just now</span>
            <button>
              <v-icon
                size="small"
                class="text-zinc-500 hover:text-zinc700"
              >
                mdi-close
              </v-icon>
            </button>
          </div>
        </div>
      </div>
      <div class="bg-green-700 text-white rounded-b px-3 py-2">
        <p>The new user has been registered.</p>
      </div>
    </div> -->

    <master-tab />

    <page-header
      title="Customers"
      subtitle="List of Customers"
      :actions="headerActions"
    />

    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="false"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="filter.customer_type_id"
                  label="Customer Type"
                  item-value="id"
                  category-code="CUSTOMERTYPE"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="filter.is_customer_active"
                  label="Status"
                  :required="false"
                  :items="['Active', 'Inactive']"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="filter.search"
                  label="Search"
                />
              </y-col>
              <y-col cols="4">
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    @click="search"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    @click="clear"
                  >
                    Clear
                  </v-btn>
                </div>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col
        cols="12"
        class="mt-[-10px]"
      >
        <y-card
          title="List customers"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              class="mb-2 border border-zinc-300"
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
              :loading="loading"
              :item-value="'id'"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="customers"
              loading-text="Loading... Please wait"
              :items-length="customers.length"
              :page="customerStore.pagination.page"
              :items-per-page="customerStore.pagination.perPage"
              @update:page="
                (page) => {
                  customerStore.pagination.page = page;
                  customerStore.getCustomers();
                }
              "
              @update:items-per-page="
                (n) => {
                  customerStore.pagination.perPage = n;
                  customerStore.pagination.page = 1;
                  customerStore.getCustomers();
                }
              "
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
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useCustomerStore } from '~/stores/master/customer.store'

const customerStore = useCustomerStore()
const { customers, loading, filter } = storeToRefs(customerStore)
const { pagination } = customerStore
const headers = ref([
  { title: 'Photo', key: 'photo' },
  { title: 'Customer Type', key: 'type.name' },
  { title: 'Customer Name', key: 'name' },
  { title: 'Short Name', key: 'shortName' },
  { title: 'Company Name', key: 'companyName' },
  { title: 'Address', key: 'address' },
  { title: 'City', key: 'city' },
  { title: 'Phone 1', key: 'phone1' },
  { title: 'Phone 2', key: 'phone2' },
  { title: 'Email', key: 'email' },
  { title: 'NPWP', key: 'npwp' },
  { title: 'Bank', key: 'bank.name' },
  { title: 'Bank No', key: 'bankNo' },
  { title: 'Bank Name', key: 'bankName' },
  { title: 'Currency', key: 'currency.name' },
  { title: 'swift', key: 'swift' },
  { title: 'PIC Name', key: 'picName' },
  { title: 'PIC Phone', key: 'picPhone' },
  { title: 'PIC Email', key: 'picEmail' },
  { title: 'Is Active', key: 'isActive' },
  { title: 'Action', key: 'action' },
])
const headerActions = ref<any>([
  {
    label: 'Create Customer',
    to: '/master/customers/create',
    icon: 'mdi-account-plus',
    color: 'primary',
    roles: ['super_admin'],
    permission: { module: 'master', action: 'create' },
  },
])
function getCustomers() {
  customerStore.getCustomers()
}
const onDelete = async (id: number) => {
  await customerStore.deleteCustomer(id)
}
function clear() {
  filter.value.customer_type_id = undefined
  filter.value.is_customer_active = undefined
  filter.value.search = ''
  pagination.page = 1
  customerStore.getCustomers()
}
function search() {
  pagination.page = 1
  customerStore.getCustomers()
}

onMounted(() => {
  getCustomers()
})
</script>
