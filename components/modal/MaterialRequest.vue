<template>
  <main>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Filter Search"
          :default-show-content="true"
          @show-content-change="handleFilterShowContentChange"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.work_place_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=WORKPLACE"
                  label="Workplace"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="params.date_type"
                  label="Date Type"
                  :items="[
                    { id: 'po_date', name: 'PO Date' },
                    { id: 'po_delivery_date', name: 'Delivery Date' },
                  ]"
                  item-title="name"
                  item-value="id"
                />
              </y-col>
              <y-col cols="2">
                <y-date-picker v-model="params.date_from" label="Start Date" />
              </y-col>
              <y-col cols="2">
                <y-date-picker v-model="params.date_to" label="End Date" />
              </y-col>
              <y-col cols="2">
                <infinite-autocomplete
                  v-model="params.staff_id"
                  endpoint="/api/v1/master/users"
                  label="Request Staff"
                  item-title="user_name"
                  item-value="user_id"
                />
              </y-col>
              <y-col cols="2">
                <y-input v-model="params.req_material_to" label="Request To" />
              </y-col>
              <y-col cols="2">
                <y-input v-model="params.search" label="Search" />
              </y-col>
              <y-col cols="3" class="pb-0">
                <div class="flex justify-start gap-2">
                  <v-btn
                    color="grey-lighten-2"
                    prepend-icon="mdi-magnify"
                    elevation="0"
                    @click="handleBtnSearchClick"
                  >
                    Search
                  </v-btn>

                  <v-btn
                    color="grey-darken-1"
                    prepend-icon="mdi-refresh"
                    elevation="0"
                    @click="materialRequestStore.clear()"
                  >
                    Clear
                  </v-btn>

                  <v-btn
                    color="green-darken-2"
                    prepend-icon="mdi-plus"
                    elevation="0"
                    :loading="loading"
                    :disabled="selected.length === 0"
                    @click="addSelected"
                  >
                    Add Select
                  </v-btn>
                </div>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12" class="mt-[-10px]">
        <y-card title="List material request" :show-eye-icon="false">
          <template #content>
            <v-data-table-server
              show-select
              item-value="req_material_id"
              v-model="selected"
              :item-selectable="(item) => !item.req_approval"
              density="compact"
              :header-props="{
                class: 'bg-primary !whitespace-nowrap text-zinc-100',
              }"
              :row-props="{
                class: 'whitespace-nowrap',
              }"
              hover
              :height="!showFilterCard ? '49vh' : '38vh'"
              :headers="headers"
              :items-per-page-options="[10, 20, 50, 100]"
              :items="materialRequestAll.data"
              :items-length="materialRequestAll.meta.total || 0"
              class="mb-2 rounded"
              @update:page="
                (page) => {
                  params.page = page;
                  materialRequestStore.getAll();
                }
              "
              @update:items-per-page="
                (perPage) => {
                  params.limit = perPage;
                  params.page = 1;
                  materialRequestStore.getAll();
                }
              "
            >
              <template #[`item.req_material_status`]="{ item }">
                <status-text :status="item?.req_material_status || ''" />
              </template>
            </v-data-table-server>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script lang="ts" setup>
import { useMaterialRequestStore } from "~/stores/inventory/material-request.store";

const props = defineProps({
  selectedReqMaterial: {
    type: Array as PropType<Array<number>>,
    default: () => [],
  },
});
const emits = defineEmits(["addSelected"]);
const showFilterCard = ref(false);
const materialRequestStore = useMaterialRequestStore();
const { params, loading, materialRequestAll } =
  storeToRefs(materialRequestStore);
const handleFilterShowContentChange = (val: boolean) =>
  (showFilterCard.value = val);
const selected = ref<Array<number>>([]);
const headers = ref([
  { title: "Status", key: "req_material_status", sortable: false },
  { title: "Req. Material No.", key: "req_material_no", sortable: false },
  { title: "Req. Date", key: "req_material_date", sortable: false },
  { title: "Workplace", key: "req_material_work_place", sortable: false },
  { title: "Request Staff", key: "req_material_staff", sortable: false },
  { title: "Request To", key: "req_material_to", sortable: false },
  { title: "Approval", key: "req_approval", sortable: false },
]);

const addSelected = () => {
  console.log("selectedNeeds", selected.value);

  emits("addSelected", selected.value);
};
// Sinkronkan setiap kali props berubah
watch(
  () => props.selectedReqMaterial,
  (newVal) => {
    selected.value = [...newVal];
  },
  { immediate: true }
);

const handleBtnSearchClick = async () => {
  params.value.page = 1;

  await Promise.all([materialRequestStore.getAll()]);

  await nextTick();
};

onMounted(async () => {
  selected.value = props.selectedReqMaterial;

  await Promise.all([
    materialRequestStore.getAll(),
    materialRequestStore.clear(),
  ]);
});
</script>
