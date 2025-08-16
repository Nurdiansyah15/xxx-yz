<template>
  <main>
    <master-tab />

    <page-header
      title="Materials"
      subtitle="List of materials"
      :actions="[
        {
          icon: 'mdi-file-export',
          label: 'Export',
          color: 'teal',
          click: materialStore.downloadCsv,
        },
        {
          icon: 'mdi-file-export',
          label: 'Upload',
          color: 'secondary',
          click: () => uploadModal = true,
        },
        {
          icon: 'mdi-plus',
          label: 'Create',
          color: 'primary',
          to: '/master/materials/create',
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
                  v-model="params.category_id"
                  :return-object="false"
                  category-code="CATEGORY"
                  label="Category"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.type_id"
                  :return-object="false"
                  category-code="CATEGORY"
                  label="Type"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.group_id"
                  :return-object="false"
                  :category-code="'GROUP'"
                  label="Group"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.sub_group_id"
                  :return-object="false"
                  :category-code="'SUBGROUP'"
                  label="Subgroup"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-customer
                  v-model="params.maker_id"
                  :return-object="false"
                  label="Maker"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.purchase_unit_id"
                  :return-object="false"
                  :category-code="'UNIT'"
                  label="Purchase Unit"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.inventory_unit_id"
                  :return-object="false"
                  :category-code="'UNIT'"
                  label="Inventory Unit"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.convert_unit_id"
                  :return-object="false"
                  :category-code="'UNIT'"
                  label="Conversion Unit"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.currency_id"
                  :return-object="false"
                  :category-code="'CURRENCY'"
                  label="Currency"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.hs_code_id"
                  :return-object="false"
                  :category-code="'HSCODE'"
                  label="HS Code"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="params.color_id"
                  :return-object="false"
                  :category-code="'UNIT'"
                  label="Color"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="params.search"
                  label="Search"
                  :hide-details="true"
                />
              </y-col>
              <y-col
                cols="4"
                class="pr-2 pb-0"
              >
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    :loading="loading"
                    @click="materialStore.getAll"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    :loading="loading"
                    @click="materialStore.clear"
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
              density="compact"
              fixed-header
              :header-props="{
                class:
                  'bg-primary text-white whitespace-nowrap border border-zinc-30',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :loading="loading"
              :height="showFilterCard ? '38vh' : '55vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="materials.data"
              :items-length="materials.data.length"
              @dblclick:row="dbClick"
              @update:page="
                (page) => {
                  params.page = page;
                  materialStore.getAll();
                }
              "
              @update:items-per-page="
                (n) => {
                  params.limit = n;
                  params.page = 1;
                  materialStore.getAll();
                }
              "
            >
              <template #[`item.is_item_active`]="{ item }">
                <div class="text-center">
                  <v-chip
                    density="compact"
                    size="small"
                    :color="item.is_item_active ? 'green' : 'red'"
                    dark
                    small
                  >
                    {{ item.is_item_active ? "Active" : "Inactive" }}
                  </v-chip>
                </div>
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>

    <y-modal
      :show-modal="uploadModal"
      title="Upload Materials"
      icon="mdi-package"
      :width="700"
      @close-modal="uploadModal = false"
    >
      <template #content>
        <p>
          Upload materials from csv/excel file, <span
            class="text-blue-500 hover:text-blue-600 underline cursor-pointer"
            @click="materialStore.downloadTemplateCsv"
          >Download template here</span>.
        </p>
        <v-form
          v-model="isValid"
          @submit.prevent="uploadCsv"
        >
          <v-file-input
            v-model="attachment"
            clearable
            variant="outlined"
            density="compact"
            chips
            show-size
            counter
            hide-details
            prepend-icon="mdi-upload"
            label="Attachment"
            class="mt-3"
            :rules="[required('Attachment')]"
            accept=".csv/.xls, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
          />

          <v-btn
            color="success"
            class="float-right mt-3"
            type="submit"
            :disabled="!attachment || !isValid"
            :loading="loading"
          >
            Upload
          </v-btn>
        </v-form>
      </template>
    </y-modal>
  </main>
</template>

<script lang="ts" setup>
import { useMaterialStore } from '~/stores/master/material.store'
import type { DbClick } from '~/types/ui/dbclick.types'

const showFilterCard = ref(true)
const materialStore = useMaterialStore()
const { materials, params, loading } = storeToRefs(materialStore)
const uploadModal = ref(false)
const isValid = ref(false)
const { required } = useValidationRules()
const attachment = ref<File | null>(null)
const headers = ref([
  { title: 'Category', key: 'category.common_code_name', sortable: false },
  { title: 'Type', key: 'type.common_code_name', sortable: false },
  { title: 'Group', key: 'group.common_code_name', sortable: false },
  { title: 'Subgroup', key: 'sub_group.common_code_name', sortable: false },
  { title: 'HS Code', key: 'hs_code.common_code_name', sortable: false },
  { title: 'Item Code', key: 'item_code', sortable: false },
  { title: 'Item name', key: 'item_name', sortable: false },
  { title: 'Description', key: 'item_description', sortable: false },
  { title: 'Color', key: 'item_color', sortable: false },
  { title: 'Maker', key: 'maker.common_code_name', sortable: false },
  {
    title: 'Purchase Unit',
    key: 'purchase_unit.common_code_name',
    sortable: false,
  },
  {
    title: 'Inventory Unit',
    key: 'inventory_unit.common_code_name',
    sortable: false,
  },
  {
    title: 'Conversion Unit',
    key: 'convert_unit.common_code_name',
    sortable: false,
  },
  { title: 'Conversion Qty', key: 'item_convert_qty', sortable: false },
  { title: 'Price Buy', key: 'item_price_buy', sortable: false },
  { title: 'Price Sales', key: 'item_price_sales', sortable: false },
  { title: 'Currency', key: 'currency.common_code_name', sortable: false },
  { title: 'Is Active', key: 'is_item_active', sortable: false },
])

const handleFilterShowContentChange = (v: boolean) => showFilterCard.value = v
const uploadCsv = async () => {
  if (attachment.value) {
    await materialStore.uploadCsv(attachment.value)
    uploadModal.value = false
    attachment.value = null
  }
}

const dbClick = (_e: MouseEvent, row: DbClick) => {
  if (row.item?.item_id) {
    // if (user.can(PERMISSIONS.COLOR.UPDATE)) {
    navigateTo(`/master/materials/${row.item.item_id}/edit`)
    // }
  }
}

onMounted(async () => {
  await materialStore.clear()
})
</script>
