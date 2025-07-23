<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Warehouse Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col cols="3">
                <y-input
                  v-model="payload.warehouse_name"
                  label="Name"
                  :required="true"
                  :rules="[required('Name')]"
                />
              </y-col>

              <y-col cols="3">
                <dropdown-common-code
                  v-model="payload.work_place_id"
                  label="Work Place"
                  :required="true"
                  category-code="WORKPLACE"
                  :rules="[required('Work Place')]"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="4">
                <div class="flex justify-start gap-4">
                  <y-radio
                    v-model="payload.is_warehouse_exim_report"
                    :required="true"
                    label="Exim Report"
                    class="ml-1"
                    :rules="[required('Exim Report')]"
                  />

                  <y-radio
                    v-model="payload.is_warehouse_active"
                    :required="true"
                    :rules="[required('Active')]"
                  />
                </div>
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </v-form>
</template>

<script lang="ts" setup>
import { useWarehouseStore } from '~/stores/master/warehouse.store'

const { required } = useValidationRules()
const warehouseStore = useWarehouseStore()
const { payload } = storeToRefs(warehouseStore)
</script>
