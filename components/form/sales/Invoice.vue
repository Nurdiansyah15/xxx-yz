<template>
  <div>
    <v-row>
      <v-col cols="12">
        <y-card title="Invoice Information" class="mt-2">
          <template #content>
            <y-row>
              <y-col cols="2" class="pr-3 pb-2">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Invoice Information
                </p>
                <y-input label="Invoice No." disabled />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <y-date-picker
                  v-model="salesInvoicePayload.sales_invoice_date"
                  label="Invoice Date"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Invoice Date')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Customer Information
                </p>
                <infinite-autocomplete
                  v-model="salesInvoicePayload.customer_id"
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
                  v-model="salesInvoicePayload.brand_id"
                  label="Brand"
                  class="mt-6"
                  item-title="customer_name"
                  item-value="customer_id"
                  disabled
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Workplace Information
                </p>
                <dropdown-common-code
                  v-model="salesInvoicePayload.work_place_id"
                  category-code="WORKPLACE"
                  label="Workplace"
                  :return-object="false"
                  disabled
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <dropdown-common-code
                  v-model="salesInvoicePayload.payment_term_id"
                  category-code="TERMOFPAYMENT"
                  label="Payment Term"
                  :rules="[required('Payment Terms')]"
                  class="mt-6"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <p class="text-zinc-700 dark:text-zinc-200 mb-1">
                  Bank Information
                </p>
                <dropdown-common-code
                  v-model="salesInvoicePayload.bank_id"
                  category-code="BANK"
                  label="Bank"
                  :return-object="false"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <y-input
                  v-model="salesInvoicePayload.bank_book_number"
                  label="Bank Book Number"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Bank Book Number')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <y-input
                  v-model="salesInvoicePayload.bank_book_name"
                  label="Bank Book Namer"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Bank Book Namer')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-0">
                <p class="text-zinc-700 dark:text-zinc-300 my-1">
                  Currency Information
                </p>
                <infinite-autocomplete
                  v-model="salesInvoicePayload.currency_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=CURRENCY"
                  label="Currency Sales"
                  :required="true"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  :rules="[required('Currency')]"
                />
              </y-col>
              <y-col cols="2" class="pr-3 pb-2">
                <y-currency
                  v-model="salesInvoicePayload.sales_invoice_exchange_rate"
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
                <p class="text-zinc-700 dark:text-zinc-300 mb-1">
                  TAX Information
                </p>
                <y-radio
                  v-model="salesInvoicePayload.is_sales_invoice_use_vat"
                  :required="true"
                  label="Use VAT"
                  :rules="[required('VAT')]"
                />
              </y-col>
              <y-col cols="3" class="pr-3 pb-0">
                <y-input
                  v-model="salesInvoicePayload.sales_invoice_ship_to"
                  label="Ship To"
                  :required="true"
                  class="mt-6"
                  :rules="[required('Ship To')]"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12">
        <form-sales-invoice-table />
      </v-col>

      <v-col cols="12">
        <form-sales-invoice-summary />
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts" setup>
import { DropdownCommonCode } from "#components";
import { useSalesInvoiceStore } from "~/stores/sales/sales-invoice.store";

const salesInvoiceStore = useSalesInvoiceStore();
const { salesInvoicePayload } = storeToRefs(salesInvoiceStore);
const { required } = useValidationRules();

onMounted(() => {
  salesInvoicePayload.value.is_sales_invoice_use_vat = false;
});
</script>
