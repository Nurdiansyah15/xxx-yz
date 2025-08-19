<template>
  <div>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Purchase Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col
                cols="2"
              >
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Request Information
                </p>
                <y-input
                  v-model="payload.req_no"
                  label="Request No"
                  readonly
                />
              </y-col>
              <y-col
                cols="2"
              >
                <dropdown-common-code
                  v-model="payload.work_place_id"
                  category-code="WORKPLACE"
                  label="Workplace"
                  :rules="[required('Workplace')]"
                  :loading="loading"
                  class="mt-6"
                  :return-object="false"
                />
              </y-col>
              <y-col
                cols="2"
              >
                <dropdown-common-code
                  v-model="payload.source_type_id"
                  category-code="SOURCETYPE"
                  label="Source Type"
                  :rules="[required('Source Type')]"
                  :loading="loading"
                  class="mt-6"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2">
                <y-autocomplete
                  v-model="payload.staff_id"
                  label="Staff"
                  :rules="[required('Staff')]"
                  :items="users"
                  item-title="name"
                  item-value="id"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
              >
                <y-date-picker
                  v-model="payload.req_date"
                  label="Request Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Request Date')]"
                />
              </y-col>
              <y-col
                cols="2"
              >
                <y-date-picker
                  v-model="payload.req_due_date"
                  label="Request Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Request Date')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <!-- <y-autocomplete
                  v-model="payload.req_status_id"
                  label="Status"
                  :items="['OPEN', 'CLOSE']"
                  :rules="[required('Status')]"
                /> -->
                <dropdown-common-code
                  v-model="payload.status_id"
                  category-code="ORDERSTATUS"
                  label="Status"
                  :rules="[required('Status')]"
                  :loading="loading"
                  :return-object="false"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-2 pb-0"
              >
                <y-input
                  v-model="payload.req_to"
                  label="Request To"
                  :required="true"
                  :rules="[required('Request To')]"
                />
              </y-col>
              <!-- <y-col
                cols="2" class="pr-2 pb-0"
              >
                <y-input
                  v-model="payload.req_customer_po_no"
                  label="Customer PO No."
                  :required="true"
                  :rules="[required('Customer PO No.')]"
                />
              </y-col> -->
              <y-col
                cols="6"
                class="pr-2 pb-0"
              >
                <y-input
                  v-model="payload.req_remarks"
                  label="Remark"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12">
        <y-card
          title="Item Information"
          class="mt-[-10px]"
        >
          <template #content>
            <y-row>
              <y-col cols="12">
                <div class="flex justify-between text-zinc-700 dark:text-zinc-300">
                  <p>Reference Data</p>
                  <div class="flex justify-end gap-3">
                    <v-btn
                      prepend-icon="mdi-web"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="globalNeedModal = true"
                    >
                      Global Need
                    </v-btn>

                    <v-btn
                      prepend-icon="mdi-mini-sd"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="minimumStockModal = true"
                    >
                      Minimum Stock
                    </v-btn>

                    <v-btn
                      prepend-icon="mdi-basket"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="materialModal = true"
                    >
                      Material
                    </v-btn>
                  </div>
                </div>
              </y-col>
              <y-col cols="12">
                <y-table
                  :thead="thead"
                  height="55vh"
                  class="mb-[-10px]"
                >
                  <template #tbody>
                    <template v-if="payload.request_details.length > 0">
                      <template
                        v-for="(d, i) in payload.request_details"
                        :key="d.key"
                      >
                        <tr>
                          <td>{{ i + 1 }}</td>
                          <td>{{ d?.so_detail_id ? 'Sales' : 'Material' }}</td>
                          <td>{{ d.customer_po_no ?? '-' }}</td>
                          <td class="whitespace-nowrap">
                            {{ d.material_code }}
                          </td>
                          <td class="whitespace-nowrap">
                            {{ d.material_name }}
                          </td>
                          <td class="whitespace-nowrap">
                            {{ d.material_unit }}
                          </td>
                          <td align="right">
                            {{ formatNumber(d.req_detail_qty_reff) }}
                          </td>
                          <td width="150">
                            <dropdown-common-code
                              v-model="d.source_type_id"
                              category-code="SOURCETYPE"
                              placeholder="Source Type"
                              :rules="[required('Source Type')]"
                              :loading="loading"
                              class="my-1"
                              width="150"
                              :return-object="false"
                            />
                          </td>
                          <td width="140">
                            <y-currency
                              v-model="d.req_detail_qty"
                              placeholder="Request Qty"
                              width="140"
                              class="my-1"
                              :clearable="false"
                              :hide-details="true"
                              :required="true"
                              :rules="[required('Request Qty')]"
                            />
                          </td>
                          <td width="140">
                            <y-input
                              v-model="d.req_detail_note"
                              placeholder="Remark"
                              width="140"
                              class="my-1"
                              :hide-details="true"
                            />
                          </td>
                          <td>
                            <div class="flex justify-between gap-3">
                              <v-btn
                                icon="mdi-close"
                                density="compact"
                                elevation="0"
                                @click="removeDetail(i)"
                              />
                              <v-btn
                                icon="mdi-content-copy"
                                density="compact"
                                elevation="0"
                                @click="duplicateDetail(i)"
                              />
                              <v-btn
                                icon="mdi-pencil"
                                density="compact"
                                elevation="0"
                                @click="showEditMaterialModal(i)"
                              />
                            </div>
                          </td>
                        </tr>
                      </template>
                    </template>
                    <template v-else>
                      <tr>
                        <td
                          colspan="11"
                          class="text-center"
                        >
                          No Data
                        </td>
                      </tr>
                    </template>
                  </template>
                </y-table>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>
    </v-row>

    <y-modal
      :show-modal="materialModal"
      title="Material List"
      icon="mdi-package"
      @close-modal="materialModal = false"
    >
      <template #content>
        <modal-material
          :selected-material="payload.request_details.map((m: { item_id: number }) => m.item_id)"
          @add-selected-material="addSelectedMaterial"
        />
      </template>
    </y-modal>

    <y-modal
      :show-modal="globalNeedModal"
      title="Global Need List"
      icon="mdi-package"
      @close-modal="globalNeedModal = false"
    >
      <template #content>
        <modal-global-need
          :selected-material="payload.request_details.map((m: { item_id: number }) => m.item_id)"
          @add-selected="addSelectedGlobalNeed"
        />
      </template>
    </y-modal>

    <y-modal
      :show-modal="minimumStockModal"
      title="List of Minimum Stock"
      icon="mdi-package"
      @close-modal="minimumStockModal = false"
    >
      <template #content>
        <modal-minimum-stock
          :selected-stocks="payload.request_details.map((m: { item_id: number }) => m.item_id)"
          @add-selected="addSelectedMinimumStock"
        />
      </template>
    </y-modal>

    <y-modal
      :show-modal="editMaterialModal"
      title="Material List"
      icon="mdi-package"
      @close-modal="editMaterialModal = false"
    >
      <template #content>
        <modal-material
          :show-select="false"
          @db-click="dbClick"
        />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useMaterialStore } from '~/stores/master/material.store'
import { useUserStore } from '~/stores/master/user.store'
import { usePurchaseRequestStore } from '~/stores/purchase/purchase-request.store'
import type { Material } from '~/types/master/material.types'

const theme = useTheme()
// const toast = useToast()
const materialModal = ref(false)
const globalNeedModal = ref(false)
const minimumStockModal = ref(false)
const editMaterialModal = ref(false)
const editIndex = ref(-1)
const materialStore = useMaterialStore()
const requestStore = usePurchaseRequestStore()
const userStore = useUserStore()
const { payload, loading } = storeToRefs(requestStore)
const { users } = storeToRefs(userStore)
const { required } = useValidationRules()
const thead = [
  '#', 'Reference ID', 'Customer PO No.', {
    text: 'Material Information',
    children: ['Code', 'Name', 'Unit'],
  }, 'Reference Qty', 'Source Type', 'Request Qty', 'Remark', 'Action',
]

const addSelectedMaterial = async (ids: number[]) => {
  ids.forEach(async (id) => {
    // check if id exist
    if (payload.value.request_details.some((d: { item_id: number }) => d.item_id === id)) {
      return
    }

    const material = await materialStore.getByIdData(id)

    await nextTick()

    payload.value.request_details.push({
      req_detail_id: null,
      key: randomString(),
      item_id: id,
      req_detail_note: null,
      req_detail_qty: 0,
      req_detail_qty_reff: 0,
      sales_order_id: null,
      so_detail_id: null,
      source_type_id: null,
      unit_id: material?.inventory_unit_id,
      material_code: material.item_code,
      material_name: material.item_name,
      material_unit: material?.inventory_unit?.common_code_name || '-',
      customer_po_no: '-',
    })
  })

  await nextTick()

  materialModal.value = false

  // if (payload.value.request_details.length > 0) {
  //   materialModal.value = false
  // }
  // else {
  //   toast.warning('Warning', 'Material not found')
  // }
}

const addSelectedGlobalNeed = async (ids: number[]) => {
  console.log('addSelectedGlobalNeed', ids)
}

const addSelectedMinimumStock = async (ids: number[]) => {
  console.log('addSelectedMinimumStock', ids)
}

const dbClick = (_e: MouseEvent, material: Material) => {
  const i = editIndex.value
  const detail = payload.value.request_details[i]

  if (material.item_id === detail.item_id) return

  detail.item_id = material.item_id
  detail.material_code = material.item_code
  detail.material_name = material.item_name
  detail.material_unit = material?.inventory_unit?.common_code_name || '-'
  detail.unit_id = material?.inventory_unit_id

  editMaterialModal.value = false
}

const showEditMaterialModal = (i: number) => {
  editIndex.value = i
  editMaterialModal.value = true
}

const removeDetail = (i: number) => {
  payload.value.request_details.splice(i, 1)
}

const duplicateDetail = (i: number) => payload.value.request_details.splice(i + 1, 0, { ...payload.value.request_details[i], key: randomString(), req_detail_id: null })

onMounted(async () => {
  userStore.filter.search = ''
  userStore.pagination.page = 1
  userStore.pagination.perPage = 100

  await userStore.getUsers()
})
</script>
