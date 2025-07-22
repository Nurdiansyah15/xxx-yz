<template>
  <main>
    <master-tab />

    <page-header
      title="Products"
      subtitle="List of products"
      :actions="[
        {
          icon: 'mdi-file-export',
          label: 'Export',
          color: 'success',
          to: '/master/products/export',
        },
        {
          icon: 'mdi-file-export',
          label: 'Upload',
          color: 'secondary',
          to: '/master/products/upload',
        },
        {
          icon: 'mdi-plus',
          label: 'Create',
          color: 'primary',
          to: '/master/products/create',
        },
      ]"
    />

    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="true"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <dropdown-common-code
                  label="Category"
                  category-code="CATEGORY"
                  hide-details
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Type"
                  :items="['admin', 'user', 'guest']"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  label="Group"
                  category-code="GROUP"
                  hide-details
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  label="Subgroup"
                  category-code="SUBGROUP"
                  hide-details
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  label="HS Code"
                  category-code="HSCODE"
                  hide-details
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  label="Unit"
                  category-code="UNIT"
                  hide-details
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  label="Currency"
                  category-code="CURRENCY"
                  hide-details
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Plastic Type"
                  :items="['admin', 'user', 'guest']"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Status"
                  :items="['admin', 'user', 'guest']"
                />
              </y-col>
              <y-col cols="2">
                <y-input label="Product Code" />
              </y-col>
              <y-col cols="2">
                <y-input label="Product Name" />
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
          title="List Materials"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              class="mb-3 rounded"
              density="compact"
              :header-props="{
                class: 'bg-blue-600 !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="showFilterCard ? '44vh' : '59vh'"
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
const showFilterCard = ref(false)

const headers = ref([
  { title: 'Category', key: 'photo', sortable: false },
  { title: 'Type', key: 'name', sortable: false },
  { title: 'Group', key: 'username', sortable: false },
  { title: 'Subgroup', key: 'email', sortable: false },
  { title: 'HS Code', key: 'email', sortable: false },
  { title: 'Product Code', key: 'role', sortable: false },
  { title: 'Product name', key: 'email', sortable: false },
  { title: 'Description', key: 'email', sortable: false },
  { title: 'Unit', key: 'email', sortable: false },
  { title: 'Currency', key: 'email', sortable: false },
  { title: 'Basic Price', key: 'email', sortable: false },
  { title: 'Basic Type', key: 'email', sortable: false },
  { title: 'Plastic Type Price', key: 'email', sortable: false },
  { title: 'Tape', key: 'email', sortable: false },
  { title: 'Tape Price', key: 'email', sortable: false },
  { title: 'Sheet 1/Double', key: 'email', sortable: false },
  { title: 'Zipper', key: 'email', sortable: false },
  { title: 'Is Active', key: 'is_active', sortable: false },
])

const handleFilterShowContentChange = (value: boolean) => {
  console.log('handleFilterShowContentChange', value)
  showFilterCard.value = value
}
</script>
