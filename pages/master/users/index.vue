<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="User List"
      subtitle="List of users"
      type="list"
      create-page="/master/users/create"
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
                  label="Role"
                  :items="['admin', 'user', 'guest']"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  label="Workplace"
                  :items="['KBN', 'Curug']"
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
          title="List Users"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              class="mb-2"
              density="compact"
              :header-props="{
                class: 'bg-blue-600 dark:bg-blue-700 !whitespace-nowrap text-zinc-100',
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
const navbarStore = useNavbarStore()

const headers = ref([
  { title: 'Photo', key: 'photo' },
  { title: 'Name', key: 'name' },
  { title: 'Username', key: 'username' },
  { title: 'Email', key: 'email' },
  { title: 'Role', key: 'role' },
  { title: 'Registration Date', key: 'registration_date' },
  { title: 'Expiration Date', key: 'expiration_date' },
  { title: 'Workplace', key: 'workplace' },
  { title: 'Is Active', key: 'is_active' },
])

onMounted(() => {
  navbarStore.title = 'Master Management'
  navbarStore.subtitle = 'User'
})
</script>
