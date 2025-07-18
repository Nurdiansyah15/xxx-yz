<template>
  <main>
    <master-tab />

    <common-tab />

    <page-header
      :title="selectedCategory?.name || ''"
      :subtitle="`List of ${selectedCategory?.name || ''}`"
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
                <y-input label="Search" />
              </y-col>
              <y-col cols="4">
                <div class="flex justify-start gap-2">
                  <v-btn
                    v-model="commonCodeStore.filter.global"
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
          :title="`List ${selectedCategory?.name}`"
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
              height="48vh"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :loading="loading"
              :items="codes"
              :items-length="codes.length"
              item-value="name"
              @update:page="
                (p) => {
                  filter.page = p;
                  commonCodeStore.getCommonCodes();
                }
              "
              @update:items-per-page="
                (n) => {
                  filter.limit = n;
                  filter.page = 1;
                  commonCodeStore.getCommonCodes();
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
                    :to="`/master/common/${item.id}/edit`"
                  >
                    Edit
                  </v-btn>
                  <access-control
                    :roles="['super_admin']"
                    :permission="{ module: 'master', action: 'delete' }"
                  >
                    <button-delete-icon
                      title="Delete Common Code"
                      :description="`Do you want to delete ${item.name} ?`"
                      @confirm-delete="onDelete(item.id)"
                    />
                  </access-control>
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
import { storeToRefs } from 'pinia'
import { useCommonCategoryStore } from '~/stores/master/common-category.store'
import { useCommonCodeStore } from '~/stores/master/common-code.store'

const commonCategoryStore = useCommonCategoryStore()
const { selectedCategory } = storeToRefs(commonCategoryStore)
const commonCodeStore = useCommonCodeStore()
const { codes, loading, filter } = storeToRefs(commonCodeStore)
const headerActions = ref<any>([
  {
    label: 'Create',
    to: '/master/common/create',
    icon: 'mdi-plus',
    color: 'primary',
    roles: ['super_admin'],
    permission: { module: 'master', action: 'create' },
  },
])
const headers = ref([
  { title: '#', key: 'id' },
  { title: 'Category', key: 'category.code' },
  { title: 'Name', key: 'name' },
  { title: 'Description', key: 'desc' },
  { title: 'String Value 1', key: 'stringValue1' },
  { title: 'String Value 2', key: 'stringValue2' },
  { title: 'String Value 3', key: 'stringValue3' },
  { title: 'Number Value 1', key: 'numberValue1' },
  { title: 'Number Value 2', key: 'numberValue2' },
  { title: 'Number Value 3', key: 'numberValue3' },
  { title: 'Active', key: 'isActive' },
  { title: 'Action', key: 'action', sortable: false },
])
const onDelete = (id: number) => {
  commonCodeStore.deleteCommonCode(id)
}
onMounted(() => {
  if (selectedCategory.value) {
    onCategoryChange()
  }
  commonCodeStore.getCommonCodes()
})
watch(selectedCategory, () => {
  onCategoryChange()
})
watch(filter, () => {
  commonCodeStore.getCommonCodes()
})
const onCategoryChange = () => {
  commonCodeStore.filter.common_category_code = selectedCategory.value?.code
  // commonCodeStore.filter.common_category_id = selectedCategory.value?.id;
  // commonCodeStore.filter.global = selectedCategory.value?.code;
  commonCodeStore.getCommonCodes()
}
</script>
