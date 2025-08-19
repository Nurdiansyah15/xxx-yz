<template>
  <div>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Inventory In Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Supplier Information
                </p>
                <y-autocomplete
                  label="Supplier"
                  :items="[]"
                  :required="true"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Inventory In Information
                </p>
                <y-input
                  label="In No."
                  disabled
                  :rules="[required('In No.')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  label="Ingoing Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Ingoing Date')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-autocomplete
                  label="Ingoing Type"
                  :required="true"
                  class="mt-6"
                  :items="[]"
                  :rules="[required('Ingoing Type')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  DO Information
                </p>
                <y-autocomplete
                  label="DO No."
                  :items="[]"
                  :required="true"
                  :rules="[required('DO No.')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  label="DO Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('DO Date')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Invoice Information
                </p>
                <y-input
                  label="Invoice No."
                  disabled
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  label="Invoice Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Invoice Date')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Document Information
                </p>
                <y-input
                  label="AJU No."
                  disabled
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-input
                  label="Document No."
                  :required="true"
                  class="mt-6"
                  :rules="[required('Document No.')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <dropdown-common-code
                  category-code="DOCTYPE"
                  label="Document Type"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Document Type')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-2"
              >
                <y-date-picker
                  label="Document Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Document Date')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  Doc. Dest. Information
                </p>
                <dropdown-common-code
                  category-code="DOCDEST"
                  label="Doc. Destination"
                  :required="true"
                  :rules="[required('Doc. Destination')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <infinite-autocomplete
                  endpoint="/api/v1/master/warehouses"
                  label="Warehouse"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Warehouse')]"
                  item-title="warehouse_name"
                  item-value="warehouse_id"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <dropdown-common-code
                  category-code="WORKPLACE"
                  label="Workplace"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Workplace')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <dropdown-common-code
                  category-code="CURRENCY"
                  label="Currency"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Currency')]"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <y-input
                  label="Remark"
                  class="mt-6"
                />
              </y-col>
              <y-col
                cols="2"
                class="pr-3 pb-0"
              >
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  TAX Information
                </p>
                <y-radio
                  v-model="isActive"
                  :required="true"
                  label="Use VAT"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12">
        <form-inventory-in-table />
      </v-col>

      <v-col cols="12">
        <form-inventory-in-summary />
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts" setup>
import { DropdownCommonCode } from '#components'

const isActive = ref(true)
const { required } = useValidationRules()
</script>
