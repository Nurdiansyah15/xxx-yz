<template>
  <div>
    <v-row>
      <v-col cols="12">
        <y-card title="Inventory In Information" class="mt-2">
          <template #content>
            <y-row>
              <y-col cols="2" class="pr-3">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Supplier Information
                </p>
                <!-- <y-autocomplete label="Supplier" :items="[]" :required="true" /> -->
                <infinite-autocomplete
                  v-model="inventoryInPayload.supplier_id"
                  endpoint="/api/v1/master/customers?customer_type=Supplier"
                  label="Supplier"
                  item-title="customer_name"
                  item-value="customer_id"
                  :rules="[required('Supplier')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Inventory In Information
                </p>
                <y-input
                  label="Ingoing No."
                  disabled
                  v-model="inventoryInPayload.inv_in_no"
                />
              </y-col>
              <y-col cols="2" class="pr-3">
                <y-date-picker
                  v-model="inventoryInPayload.inv_in_date"
                  label="Ingoing Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Ingoing Date')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3">
                <infinite-autocomplete
                  v-model="inventoryInPayload.io_type_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=IOTYPE&common_code_name=In"
                  label="IO Type"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  class="mt-6"
                  :rules="[required('IO Type')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  DO Information
                </p>
                <y-input
                  label="DO No."
                  v-model="inventoryInPayload.inv_in_do_no"
                />
              </y-col>
              <y-col cols="2" class="pr-3">
                <y-date-picker
                  label="DO Date"
                  v-model="inventoryInPayload.inv_in_do_date"
                  class="mt-6"
                />
              </y-col>
              <y-col cols="2" class="pr-3">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Invoice Information
                </p>
                <y-input
                  label="Invoice No."
                  v-model="inventoryInPayload.inv_in_invoice_no"
                />
              </y-col>
              <y-col cols="2" class="pr-3">
                <y-date-picker
                  label="Invoice Date"
                  v-model="inventoryInPayload.inv_in_invoice_date"
                  class="mt-6"
                />
              </y-col>
              <y-col cols="2" class="pr-3">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Document Information
                </p>
                <y-input
                  label="AJU No."
                  v-model="inventoryInPayload.inv_in_aju_no"
                />
              </y-col>
              <y-col cols="2" class="pr-3">
                <y-input
                  label="Document No."
                  class="mt-6"
                  v-model="inventoryInPayload.inv_in_doc_no"
                />
              </y-col>
              <y-col cols="2" class="pr-3">
                <infinite-autocomplete
                  v-model="inventoryInPayload.document_type_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=DOCTYPE"
                  label="Document Type"
                  class="mt-6"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>
              <y-col cols="2" class="pr-3">
                <y-date-picker
                  label="Document Date"
                  class="mt-6"
                  v-model="inventoryInPayload.inv_in_doc_date"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Doc. Dest. Information
                </p>
                <infinite-autocomplete
                  v-model="inventoryInPayload.destination_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=DOCDEST"
                  label="Doc. Destination"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  :required="true"
                  :rules="[required('Doc. Destination')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <infinite-autocomplete
                  endpoint="/api/v1/master/warehouses"
                  label="Warehouse"
                  :required="true"
                  class="mt-6"
                  v-model="inventoryInPayload.warehouse_id"
                  :rules="[required('Warehouse')]"
                  item-title="warehouse_name"
                  item-value="warehouse_id"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <dropdown-common-code
                  category-code="WORKPLACE"
                  label="Workplace"
                  :required="true"
                  :return-object="false"
                  class="mt-6"
                  v-model="inventoryInPayload.work_place_id"
                  :rules="[required('Workplace')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <dropdown-common-code
                  category-code="CURRENCY"
                  label="Currency"
                  :required="true"
                  :return-object="false"
                  class="mt-6"
                  v-model="inventoryInPayload.currency_id"
                  :rules="[required('Currency')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3">
                <y-currency
                  v-model="inventoryInPayload.inv_in_exchange_rate"
                  label="Exchange Rate"
                  class="mt-6"
                  :required="true"
                  :rules="[required('Exchange Rate')]"
                  :hide-details="true"
                  :clearable="false"
                  :precision="3"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <y-input
                  label="Remark"
                  v-model="inventoryInPayload.inv_in_remark"
                  class="mt-6"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  TAX Information
                </p>
                <y-radio
                  v-model="inventoryInPayload.is_inv_in_use_vat"
                  :required="true"
                  label="Use VAT"
                  :rules="[required('Exchange Rate')]"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <y-scrollable class="mt-[0px]" max-height="380px">
        <v-col cols="12">
          <form-inventory-in-table />
        </v-col>

        <v-col cols="12">
          <form-inventory-in-summary />
        </v-col>
      </y-scrollable>
    </v-row>
  </div>
</template>

<script lang="ts" setup>
import { DropdownCommonCode } from "#components";
import { useInventoryInStore } from "~/stores/inventory/inventory-in.store";

const invInStore = useInventoryInStore();
const { inventoryInPayload } = storeToRefs(invInStore);
const { required } = useValidationRules();

onMounted(() => {
  inventoryInPayload.value.is_inv_in_use_vat = false;
});
</script>
