<template>
  <v-row>
    <v-col
      cols="12"
      class="mt-[-10px]"
    >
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
                v-model="params.work_place_id"
                category-code="WORKPLACE"
                label="Workplace"
                :loading="loading"
                :return-object="false"
              />
            </y-col>
            <y-col cols="2">
              <y-autocomplete
                v-model="params.staff_id"
                label="Staff"
                :items="users"
                item-title="name"
                item-value="id"
              />
            </y-col>
            <y-col cols="2">
              <y-date-picker
                v-model="params.req_date_to"
                label="Start Date"
              />
            </y-col>
            <y-col cols="2">
              <y-date-picker
                v-model="params.req_date_from"
                label="End Date"
              />
            </y-col>
            <y-col cols="2">
              <y-input
                v-model="params.req_no"
                label="Request No."
              />
            </y-col>
            <y-col cols="2">
              <y-input
                v-model="params.search"
                label="Search"
              />
            </y-col>
            <y-col
              cols="3"
              class="pr-3 pb-0"
            >
              <div class="flex justify-start gap-2">
                <v-btn
                  color="grey-lighten-2"
                  prepend-icon="mdi-magnify"
                  elevation="0"
                  :loading="loading"
                  @click="requestStore.getAll"
                >
                  Search
                </v-btn>

                <v-btn
                  color="grey-darken-1"
                  prepend-icon="mdi-refresh"
                  elevation="0"
                  :loading="loading"
                  @click="requestStore.clear"
                >
                  Clear
                </v-btn>

                <v-btn
                  v-if="showSelect"
                  color="green-darken-2"
                  prepend-icon="mdi-plus"
                  elevation="0"
                  :loading="loading"
                  :disabled="selected.length === 0"
                  @click="addSelected"
                >
                  Add Selected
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
        title="List purchase requisition"
        :show-eye-icon="false"
      >
        <template #content>
          <v-data-table-server
            v-model="selected"
            fixed-header
            density="compact"
            :header-props="{
              class: 'bg-primary !whitespace-nowrap text-zinc-100',
            }"
            :row-props="{
              class: 'whitespace-nowrap',
            }"
            hover
            :height="showFilterCard ? '34vh' : '43vh'"
            :headers="headers"
            :items-per-page-options="[10, 20, 50, 100]"
            :items="purchaseRequestAll.data"
            :items-length="purchaseRequestAll?.meta?.total || 0"
            class="rounded"
            item-value="req_id"
            :show-select="showSelect"
            @dblclick:row="dbClick"
            @update:page="
              (page) => {
                params.current_page = page
                requestStore.getAll()
              }
            "
            @update:items-per-page="
              (n) => {
                params.per_page = n
                params.current_page = 1
                requestStore.getAll()
              }
            "
          >
            <template #[`item.req_date`]="{ item }">
              {{ formatDate(item?.req_date) }}
              <br>
              {{ item.req_id }}
            </template>
            <template #[`item.req_due_date`]="{ item }">
              {{ formatDate(item?.req_due_date) }}
            </template>
            <template #[`item.req_status`]="{ item }">
              <status-text :status="item?.req_status || 'IN PROGRESS'" />
            </template>
          </v-data-table-server>
        </template>
      </y-card>
    </v-col>
  </v-row>
</template>

<script lang="ts" setup>
import { useUserStore } from '~/stores/master/user.store'
import { usePurchaseRequestStore } from '~/stores/purchase/purchase-request.store'
import type { PurchaseRequestAll } from '~/types/purchase/purchase-request.types'

const props = defineProps({
  showSelect: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  selectedRequest: {
    type: Array as PropType<number[]>,
    default: () => [],
  },
})
const emits = defineEmits(['addSelected', 'dbClick'])
const showFilterCard = ref(false)
const selected = ref<number[]>([])
const requestStore = usePurchaseRequestStore()
const userStore = useUserStore()
const { loading, params, purchaseRequestAll } = storeToRefs(requestStore)
const { users } = storeToRefs(userStore)
const handleFilterShowContentChange = (v: boolean) => showFilterCard.value = v
const headers = ref([
  { title: 'Status', key: 'req_status', sortable: false },
  { title: 'Req. No.', key: 'req_no', sortable: false },
  { title: 'Date', key: 'req_date', sortable: false },
  { title: 'Due Date', key: 'req_due_date', sortable: false },
  { title: 'Workplace', key: 'req_work_place', sortable: false },
  { title: 'Req. To', key: 'req_to', sortable: false },
  { title: 'Staff', key: 'req_staff', sortable: false },
  { title: 'Approval', key: 'req_approval', sortable: false },
])

const dbClick = (e: MouseEvent, request: { item: PurchaseRequestAll }) => {
  if (!props.showSelect) {
    // console.log('emits dbClick', request.item)
    emits('dbClick', e, request.item)
  }
}

const addSelected = () => {
  // console.log('selectedNeeds', selected.value)
  emits('addSelected', selected.value)
}

onMounted(async () => {
  await Promise.all([
    requestStore.clear(),
    requestStore.getWidget(),
    userStore.getUsers(),
  ])

  selected.value = props.selectedRequest
})
</script>
