<template>
  <div>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Request Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <y-input
                  v-model="payload.material_request_no"
                  label="Req. Material No."
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <y-date-picker
                  v-model="payload.material_request_date"
                  label="Request Date"
                  :required="true"
                  :rules="[required('Request Date')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <!-- <dropdown-common-code
                  v-model="payload.work_place_id"
                  category-code="WORKPLACE"
                  :rules="[required('Workplace')]"
                  label="Workplace"
                /> -->
                <infinite-autocomplete
                  v-model="payload.work_place_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=WORKPLACE"
                  label="Workplace"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  :rules="[required('Workplace')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <!-- <y-input
                  v-model="userName"
                  label="Request Staff"
                  disabled
                /> -->
                <infinite-autocomplete
                  v-model="payload.material_request_to_id"
                  endpoint="/api/v1/master/users"
                  label="Request Staff"
                  item-title="user_name"
                  item-value="user_id"
                  :rules="[required('Request Staff')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <y-input
                  v-model="payload.material_request_to"
                  label="Request To"
                  :required="true"
                  :rules="[required('Request To')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <y-input
                  v-model="payload.material_request_remarks"
                  label="Remark"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12">
        <y-card
          title="Material Information"
          class="mt-[-10px]"
        >
          <template #content>
            <y-row>
              <y-col cols="12">
                <div class="flex justify-between text-zinc-700 dark:text-zinc-300">
                  <p>Reference Data</p>
                  <div class="flex justify-end gap-2">
                    <v-btn
                      prepend-icon="mdi-cart"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="materialModal = true"
                    >
                      Sales Order
                    </v-btn>

                    <v-btn
                      prepend-icon="mdi-cart"
                      density="compact"
                      :color="theme.global.current.value.dark ? 'grey-darken-2' : 'grey-lighten-2'"
                      elevation="0"
                      @click="materialModal = true"
                    >
                      Master Material
                    </v-btn>
                  </div>
                </div>
              </y-col>
              <y-col cols="12">
                <y-table
                  :thead="thead"
                  height="31vh"
                  class="mb-[-10px]"
                >
                  <template #tbody>
                    <template v-if="payload.material_request_details.length > 0">
                      <tr
                        v-for="(d, i) in payload.material_request_details"
                        :key="i"
                      >
                        <td class="whitespace-nowrap">
                          {{ i + 1 }}
                        </td>
                        <td class="whitespace-nowrap">
                          -
                        </td>
                        <td class="whitespace-nowrap">
                          -
                        </td>
                        <td class="whitespace-nowrap">
                          -
                        </td>
                        <td class="whitespace-nowrap">
                          {{ d.item_code }}
                        </td>
                        <td class="whitespace-nowrap">
                          {{ d.item_name }}
                        </td>
                        <td class="whitespace-nowrap">
                          {{ d.item_unit }}
                        </td>
                        <td class="whitespace-nowrap">
                          <y-currency
                            v-model="d.material_request_detail_consumption_qty"
                            width="140"
                            placeholder="Discount"
                            :hide-details="true"
                            class="my-1"
                          />
                        </td>
                        <td
                          class="whitespace-nowrap"
                          align="right"
                        >
                          {{ formatNumber(d.material_request_detail_request_qty) }}
                        </td>
                        <td
                          class="whitespace-nowrap"
                          align="right"
                        >
                          {{ formatNumber(d.material_request_detail_consumption_qty - d.material_request_detail_request_qty) }}
                        </td>
                        <td class="whitespace-nowrap">
                          <y-input
                            v-model="d.material_request_detail_remark"
                            class="my-1"
                            placeholder="Remark"
                            width="140"
                          />
                        </td>
                        <td class="whitespace-nowrap">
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
                              :disabled="!!d.so_detail_id"
                              @click="duplicateDetail(i)"
                            />
                            <v-btn
                              icon="mdi-pencil"
                              density="compact"
                              elevation="0"
                              :disabled="!!d.so_detail_id"
                              @click="showEditMaterialModal(i)"
                            />
                          </div>
                        </td>
                      </tr>
                    </template>
                    <template v-else>
                      <tr>
                        <td
                          colspan="12"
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
      title="Product List"
      icon="mdi-package"
      @close-modal="materialModal = false"
    >
      <template #content>
        <modal-material
          :selected-material="[...new Set(payload.material_request_details.map((m: { item_id: number }) => m.item_id))]"
          @add-selected-material="addSelectedMaterial"
        />
      </template>
    </y-modal>
  </div>
</template>

<script lang="ts" setup>
import { useMaterialRequestStore } from '~/stores/inventory/material-request.store'
import { useMaterialStore } from '~/stores/master/material.store'

const theme = useTheme()
const materialModal = ref(false)
const materialRequestStore = useMaterialRequestStore()
const materialStore = useMaterialStore()
const { payload } = storeToRefs(materialRequestStore)
const { required } = useValidationRules()
const editIndex = ref(-1)
const editMaterialModal = ref(false)
const thead = [
  '#', 'Reference', 'Customer PO No.', 'Customer Name',
  { text: 'Material Information', children: ['Code', 'Name', 'Unit'] },
  'Consumption Qty', 'Request Qty', 'Balance Qty', 'Remark', 'Action',
]

const addSelectedMaterial = async (ids: number[]) => {
  ids.forEach(async (id) => {
    if (payload.value.material_request_details.some((d: { item_id: number }) => d.item_id === id)) {
      return
    }

    const material = await materialStore.getByIdData(id)

    await nextTick()

    payload.value.material_request_details.push({
      key: randomString(),
      item_id: id,
      material_request_id: null,
      material_request_detail_id: null,
      material_request_detail_consumption_qty: 0,
      material_request_detail_request_qty: 0,
      material_request_detail_remark: null,
      item_name: material.item_name,
      item_code: material.item_code,
      item_unit: material?.inventory_unit?.common_code_name || '-',
      customer_po_no: null,
      customer_name: null,
      so_detail_id: null,
    })
  })

  await nextTick()

  materialModal.value = false
}

const showEditMaterialModal = (i: number) => {
  editIndex.value = i
  editMaterialModal.value = true
}

const removeDetail = (i: number) => payload.value.material_request_details.splice(i, 1)

const duplicateDetail = (i: number) => payload.value.material_request_details.splice(i + 1, 0, { ...payload.value.material_request_details[i], key: randomString(), material_request_detail_id: null })
</script>
