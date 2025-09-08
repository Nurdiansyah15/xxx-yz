<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card title="Inventory Out Information" class="mt-2">
          <template #content>
            <y-row>
              <y-col cols="2" class="pr-3 pb-2">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Inventory Out Information
                </p>
                <y-input
                  label="Out No."
                  disabled
                  v-model="inventoryOutPayload.inv_out_no"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <y-date-picker
                  v-model="inventoryOutPayload.inv_out_date"
                  label="Outgoing Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Outgoing Date')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <infinite-autocomplete
                  v-model="inventoryOutPayload.io_type_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=IOTYPE&common_code_name=Out"
                  label="IO Type"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  class="mt-6"
                  :required="true"
                  :rules="[required('IO Type')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Customer Information
                </p>
                <infinite-autocomplete
                  v-model="inventoryOutPayload.customer_id"
                  endpoint="/api/v1/master/customers?customer_type=Customer"
                  label="Customer"
                  item-title="customer_name"
                  item-value="customer_id"
                  :required="true"
                  :rules="[required('Customer')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  DO Information
                </p>
                <y-input
                  label="DO No."
                  v-model="inventoryOutPayload.inv_out_do_no"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <y-date-picker
                  label="DO Date"
                  class="mt-6"
                  v-model="inventoryOutPayload.inv_out_do_date"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Invoice Information
                </p>
                <y-input
                  label="Invoice No."
                  disabled
                  v-model="inventoryOutPayload.inv_out_invoice_no"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <y-date-picker
                  label="Invoice Date"
                  v-model="inventoryOutPayload.inv_out_invoice_date"
                  class="mt-6"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Document Information
                </p>
                <y-input
                  label="AJU No."
                  disabled
                  v-model="inventoryOutPayload.inv_out_aju_no"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <y-input
                  label="Document No."
                  class="mt-6"
                  v-model="inventoryOutPayload.inv_out_doc_no"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <infinite-autocomplete
                  v-model="inventoryOutPayload.document_type_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=DOCTYPE"
                  label="Document Type"
                  class="mt-6"
                  item-title="common_code_name"
                  item-value="common_code_id"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <y-date-picker
                  label="Document Date"
                  class="mt-6"
                  v-model="inventoryOutPayload.inv_out_doc_date"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Doc. Dest. Information
                </p>
                <infinite-autocomplete
                  v-model="inventoryOutPayload.destination_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=DOCDEST"
                  label="Doc. Destination"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  :required="true"
                  :rules="[required('Doc. Destination')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <infinite-autocomplete
                  endpoint="/api/v1/master/warehouses"
                  label="Warehouse"
                  :required="true"
                  class="mt-6"
                  v-model="inventoryOutPayload.warehouse_id"
                  :rules="[required('Warehouse')]"
                  item-title="warehouse_name"
                  item-value="warehouse_id"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <dropdown-common-code
                  category-code="WORKPLACE"
                  label="Workplace"
                  :required="true"
                  :return-object="false"
                  class="mt-6"
                  v-model="inventoryOutPayload.work_place_id"
                  :rules="[required('Workplace')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <dropdown-common-code
                  category-code="CURRENCY"
                  label="Currency"
                  :required="true"
                  :return-object="false"
                  class="mt-6"
                  v-model="inventoryOutPayload.currency_id"
                  :rules="[required('Currency')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <y-currency
                  v-model="inventoryOutPayload.inv_out_exchange_rate"
                  label="Exchange Rate"
                  class="mt-6"
                  :required="true"
                  :rules="[required('Exchange Rate')]"
                  :hide-details="true"
                  :clearable="false"
                  :precision="3"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <y-input
                  label="Remark"
                  class="mt-6"
                  v-model="inventoryOutPayload.inv_out_remark"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  TAX Information
                </p>
                <y-radio
                  v-model="inventoryOutPayload.is_inv_out_use_vat"
                  :required="true"
                  label="Use VAT"
                  :rules="[required('VAT')]"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12">
        <form-inventory-out-table />
      </v-col>
      <v-col cols="12">
        <form-inventory-out-summary />
      </v-col>
    </v-row>
  </v-form>
</template>

<script lang="ts" setup>
import { useInventoryOutStore } from "~/stores/inventory/inventory-out.store";

const invOutStore = useInventoryOutStore();
const { inventoryOutPayload } = storeToRefs(invOutStore);
const { required } = useValidationRules();

</script>
