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

    <y-master-tab />

    <y-breadcrumb
      title="Customer List"
      subtitle="List of customers"
      type="list"
      create-page="/master/customers/create"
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
                <y-autocomplete
                  label="Customer Type"
                  :items="['Agent', 'Buyer']"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Status"
                  :items="['Active', 'Inactive']"
                />
              </y-col>
              <y-col cols="2">
                <y-input label="Search" />
              </y-col>
              <y-col cols="4">
                <div class="flex justify-start gap-2">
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
              density="compact"
              :header-props="{
                class: '!bg-blue-800 !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              height="53vh"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="[]"
              :items-length="100"
              item-value="name"
            />
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
const headers = ref([
  { title: 'Photo', key: 'photo' },
  { title: 'Customer Name', key: 'name' },
  { title: 'Short Name', key: 'short_name' },
  { title: 'Company Name', key: 'email' },
  { title: 'Address', key: 'role' },
  { title: 'City', key: 'workplace' },
  { title: 'Phone 1', key: 'phone_1' },
  { title: 'Phone 2', key: 'phone_2' },
  { title: 'Email', key: 'email' },
  { title: 'NPWP', key: 'npwp' },
  { title: 'PIC Name', key: 'pic_name' },
  { title: 'PIC Phone', key: 'pic_phone' },
  { title: 'PIC Email', key: 'pic_mail' },
  { title: 'Is Active', key: 'is_active' },
])
</script>
