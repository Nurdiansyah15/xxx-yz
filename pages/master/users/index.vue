<template>
  <main>
    <master-tab />

    <page-header
      title="Users"
      subtitle="List of users"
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
                <input-master-drop-down
                  v-model="filter.role_id"
                  :items="roles"
                  item-title="name"
                  item-value="id"
                  label="Role"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="filter.workplace_id"
                  label="Workplace"
                  item-value="id"
                  category-code="WORKPLACE"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="filter.status"
                  label="Status"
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
          title="List Users"
          :show-eye-icon="false"
        >
          <template #content>
            <v-data-table-server
              class="mb-2 border border-zinc-300"
              density="comfortable"
              sticky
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
              hover
              height="53vh"
              :headers="headers"
              :loading="loading"
              :item-value="'id'"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="users"
              loading-text="Loading... Please wait"
              :items-length="users.length"
              :page="userStore.pagination.page"
              :items-per-page="userStore.pagination.perPage"
              @update:page="
                (page) => {
                  userStore.pagination.page = page;
                  userStore.getUsers();
                }
              "
              @update:items-per-page="
                (n) => {
                  userStore.pagination.perPage = n;
                  userStore.pagination.page = 1;
                  userStore.getUsers();
                }
              "
            >
              <template #[`item.photo`]="{ item }">
                <v-avatar size="32">
                  <img
                    :src="item.photo ?? undefined"
                    alt="photo"
                  >
                </v-avatar>
              </template>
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
                    :to="`/master/users/${item.id}/edit`"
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
import { useUserStore } from '@/stores/master/user.store'
import { useRoleStore } from '~/stores/master/role.store'

const userStore = useUserStore()
const roleStore = useRoleStore()
const { roles } = storeToRefs(roleStore)
const { users, loading, filter } = storeToRefs(userStore)
const { pagination } = userStore
const headerActions = ref<any>([
  {
    label: 'Create User',
    to: '/master/users/create',
    icon: 'mdi-account-plus',
    color: 'primary',
    roles: ['super_admin'],
    permission: { module: 'master', action: 'create' },
  },
])
const headers = ref([
  { title: 'Photo', key: 'photo' },
  { title: 'Name', key: 'name' },
  { title: 'Username', key: 'username' },
  { title: 'Email', key: 'email' },
  { title: 'Role', key: 'role.name' },
  { title: 'Registration Date', key: 'registrationDate' },
  { title: 'Expiration Date', key: 'expirationDate' },
  { title: 'Workplace', key: 'workplace.name' },
  { title: 'Is Active', key: 'isActive' },
  { title: 'Action', key: 'action' },
])
const onDelete = (id: number) => {
  userStore.deleteUser(id)
}

function search() {
  pagination.page = 1
  userStore.getUsers()
}

function clear() {
  filter.value.role_id = undefined
  filter.value.workplace_id = undefined
  filter.value.status = undefined
  filter.value.search = ''
  pagination.page = 1
  userStore.getUsers()
}

onMounted(() => {
  userStore.getUsers()
  roleStore.getRoles()
})
</script>
