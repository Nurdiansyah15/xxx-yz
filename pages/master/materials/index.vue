<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Material Info"
      subtitle="List of materials"
      type="list"
      create-page="/master/materials/create"
    >
      <template #prepend-button>
        <v-btn
          prepend-icon="mdi-file-export"
          color="green-darken-1"
          elevation="0"
          variant="tonal"
        >
          Export
        </v-btn>
        <v-btn
          prepend-icon="mdi-file-export"
          color="blue-darken-1"
          elevation="0"
          variant="tonal"
        >
          Upload
        </v-btn>
      </template>
    </y-breadcrumb>

    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          class="mt-2"
          :default-show-content="false"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <y-autocomplete
                  label="Category"
                  :items="['admin', 'user', 'guest']"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Group"
                  :items="['admin', 'user', 'guest']"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Subgroup"
                  :items="['admin', 'user', 'guest']"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="HS Code"
                  :items="['admin', 'user', 'guest']"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Maker"
                  :items="['admin', 'user', 'guest']"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Currency"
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
                <y-autocomplete
                  label="Status"
                  :items="['Active', 'Inactive']"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Item Code"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Item Name"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  label="Color"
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
const navbarStore = useNavbarStore()
const showFilterCard = ref(false)

const headers = ref([
  { title: 'Category', key: 'photo', sortable: false },
  { title: 'Type', key: 'name', sortable: false },
  { title: 'Group', key: 'username', sortable: false },
  { title: 'Subgroup', key: 'email', sortable: false },
  { title: 'HS Code', key: 'email', sortable: false },
  { title: 'Item Code', key: 'role', sortable: false },
  { title: 'Item name', key: 'email', sortable: false },
  { title: 'Description', key: 'email', sortable: false },
  { title: 'Color', key: 'email', sortable: false },
  { title: 'Maker', key: 'email', sortable: false },
  { title: 'Purchase Unit', key: 'email', sortable: false },
  { title: 'Inventory Unit', key: 'email', sortable: false },
  { title: 'Conversion Unit', key: 'email', sortable: false },
  { title: 'Conversion Qty', key: 'email', sortable: false },
  { title: 'Price Buy', key: 'email', sortable: false },
  { title: 'Price Sales', key: 'email', sortable: false },
  { title: 'Currency', key: 'email', sortable: false },
  { title: 'Is Active', key: 'is_active', sortable: false },
])

onMounted(() => {
  navbarStore.title = 'Master Management'
  navbarStore.subtitle = 'Material'
})

const handleFilterShowContentChange = (value: boolean) => {
  console.log('handleFilterShowContentChange', value)
  showFilterCard.value = value
}
</script>
