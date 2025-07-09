<template>
  <main>
    <y-master-tab />

    <y-breadcrumb
      title="Warehouse List"
      subtitle="List of warehouses"
      type="list"
      create-page="/master/warehouses/create"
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
                <y-date-picker label="Date" />
              </y-col>
              <y-col>
                <y-autocomplete
                  label="Work Place"
                  :required="true"
                  :items="['KBN', 'Curug']"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  type="number"
                  label="Search"
                />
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
          title="List Warehouses"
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

      <v-col>
        <v-btn @click="save">
          toast
        </v-btn>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
const headers = ref([
  { title: 'Name', key: 'name', sortable: false },
  { title: 'Work Place', key: 'workplace.name', sortable: false },
  { title: 'Exim Report', key: 'exim_report', sortable: false },
  { title: 'Is Active', key: 'is_active', sortable: false },
])

const toast = useToast()

function save() {
  toast.success('Berhasil', 'Data berhasil disimpan.')
  toast.info('Berhasil', 'Data berhasil disimpan.')
  toast.warning('Berhasil', 'Data berhasil disimpan.')
  toast.error('Berhasil', 'Data berhasil disimpan.')

  toast.info('HTML', 'Data <strong>berhasil</strong> disimpan.', 'html')
  toast.info('HTML', '<ul><li>qwe</li><li>asd</li></ul>', 'html')
}

// function showCustom() {
//   toast.show({
//     title: 'Custom!',
//     message: 'Ini custom message',
//     type: 'info',
//     duration: 5000,
//   })
// }
</script>
