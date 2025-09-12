<template>
  <div>
    <v-row>
      <v-col cols="12">
        <y-card title="Packing / Delivery Order Information" class="mt-2">
          <template #content>
            <y-row>
              <y-col cols="2" class="pr-3 pb-2">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Packing Information
                </p>
                <y-input label="Packing No." disabled />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <y-date-picker
                  v-model="packingPayload.packing_date"
                  label="Packing Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Packing Date')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Customer Information
                </p>
                <infinite-autocomplete
                  v-model="packingPayload.customer_id"
                  endpoint="/api/v1/master/customers?customer_type=Customer"
                  :return-object="false"
                  label="Customer"
                  item-title="customer_name"
                  item-value="customer_id"
                  disabled
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <infinite-autocomplete
                  endpoint="/api/v1/master/customers?customer_type=Brand"
                  v-model="packingPayload.brand_id"
                  label="Brand"
                  class="mt-6"
                  item-title="customer_name"
                  item-value="customer_id"
                  disabled
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <infinite-autocomplete
                  v-model="packingPayload.warehouse_id"
                  endpoint="/api/v1/master/warehouses"
                  label="Warehouse"
                  class="mt-6"
                  item-title="warehouse_name"
                  item-value="warehouse_id"
                  :required="true"
                  :rules="[required('Warehouse')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <dropdown-common-code
                  v-model="packingPayload.work_place_id"
                  category-code="WORKPLACE"
                  label="Workplace"
                  :return-object="false"
                  class="mt-6"
                  disabled
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <dropdown-common-code
                  category-code="CURRENCY"
                  label="Currency"
                  :required="true"
                  :return-object="false"
                  class="mt-6"
                  v-model="packingPayload.currency_id"
                  :rules="[required('Currency')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <y-currency
                  v-model="packingPayload.packing_exchange_rate"
                  label="Exchange Rate"
                  class="mt-6"
                  :required="true"
                  :rules="[required('Exchange Rate')]"
                  :hide-details="true"
                  :clearable="false"
                  :precision="3"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12">
        <form-delivery-packing-table />
      </v-col>

      <v-col cols="12">
        <form-delivery-packing-summary />
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts" setup>
import { DropdownCommonCode } from "#components";
import { usePackingStore } from "~/stores/delivery/packing.store";

const packingStore = usePackingStore();
const { packingPayload } = storeToRefs(packingStore);
const { required } = useValidationRules();

onMounted(() => {
  packingPayload.value.is_packing_use_vat = false;
});
</script>
