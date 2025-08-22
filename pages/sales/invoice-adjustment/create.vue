<template>
  <main>
    <page-header
      class="sticky -top-5 z-50 bg-white dark:bg-zinc-800"
      title="REGISTER INVOICE ADJUSTMENT"
      subtitle="Fill All Invoice Adjustment Information Data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'primary',
          click: onSave,
        },
        {
          label: 'Clear',
          icon: 'mdi-delete',
          color: 'gray',
          to: '/packing',
        },
        {
          label: 'Export',
          icon: 'mdi-download',
          color: 'info',
          to: '/packing',
        },
        {
          label: 'View List',
          icon: 'mdi-view-list',
          color: 'secondary',
          to: '/packing',
        },
      ]"
    />
    <y-card title="Invoice Adjustment Information Header">
      <template #content>
        <v-row dense>
          <!-- Packing / Delivery Order Information -->
          <v-col cols="12" md="3">
            <y-input
              v-model="form.invoiceAdjustmentNO"
              label="Invoice Adjustment No."
              readonly
            />
          </v-col>

          <!-- Customer Information -->
          <v-col cols="12" md="3">
            <dropdown-customer v-model="form.customer" label="Customer Name" />
          </v-col>
          <v-col cols="12" md="3">
            <y-date-picker v-model="form.paymentDate" label="Payment Date" />
          </v-col>

          <v-col cols="12" md="3">
            <y-input v-model="form.paymentInfo" label="Payment Information" />
          </v-col>

          <v-col cols="12" md="3">
            <y-input
              v-model="form.adjustmentAmount"
              label="Adjustment Amount"
            />
          </v-col>
          <v-col cols="12" md="3">
            <y-input v-model="form.bankCharge" label="Bank Charge" />
          </v-col>

          <v-col cols="12" md="2">
            <dropdown-common-code
              v-model="form.currency"
              label="Currency"
              category-code="CURRENCY"
            />
          </v-col>
          <v-col cols="12" md="2">
            <dropdown-exchange-rate
              v-model="form.exchangeRate"
              label="Exchange Rate"
            />
          </v-col>
        </v-row>
      </template>
    </y-card>
    <y-card title="Invoice Adjustment Information" class="mt-4">
      <template #content>
        <div class="d-flex flex-column gap-2 mb-4">
          <div class="d-flex ga-2">
            <y-col cols="12" md="2">
              <dropdown-common-code
                label="Start Date"
                category-code="STARTDATE"
                hide-details
              />
            </y-col>
            <y-col cols="12" md="2">
              <dropdown-common-code
                label="End Date"
                category-code="ENDDATE"
                hide-details
              />
            </y-col>
            <y-col cols="12" md="2">
              <y-input label="Purchase Invoice No." />
            </y-col>
            <y-col cols="12" md="2">
              <div class="d-flex ga-2">
                <v-btn
                  color="grey-lighten-2"
                  prepend-icon="mdi-magnify"
                  elevation="0"
                >
                  Search
                </v-btn>

                <v-btn
                  color="grey-darken-1"
                  prepend-icon="mdi-refresh"
                  elevation="0"
                >
                  Clear
                </v-btn>
              </div>
            </y-col>
          </div>
        </div>
        <v-data-table-server
          class="mb-2 border border-zinc-300"
          density="compact"
          sticky
          :header-props="{
            class:
              'bg-primary text-white whitespace-nowrap border border-zinc-300',
          }"
          :row-props="{
            class: 'whitespace-nowrap border-b border-zinc-200',
          }"
          :cell-props="{
            class: 'border-x border-zinc-200 px-2 py-2',
          }"
          :show-select="true"
          :headers="invoiceHeaders"
          :items="[]"
          :items-length="0"
          :loading="false"
          :item-value="'id'"
          :items-per-page-options="[10, 20, 50, 100]"
          loading-text="Loading... Please wait"
          @update:page="(page) => {}"
          @update:items-per-page="(n) => {}"
        />
      </template>
    </y-card>

    <v-container fluid>
      <v-row>
        <v-col cols="12" md="6">
          <v-textarea
            v-model="remarks"
            label="Remarks"
            variant="outlined"
            rows="4"
          />
        </v-col>

        <!-- Summary -->
        <v-col cols="12" md="6">
          <v-card flat>
            <v-row align="end">
              <!-- USD Section -->
              <v-col cols="6">
                <div class="text-subtitle2 font-weight-bold mb-2">
                  BALANCE AMOUNT CALCULATION SUMMARY
                </div>

                <v-row>
                  <v-col cols="7"> Amount (Currency) </v-col>
                  <v-col cols="5" class="text-right">
                    {{ balanceAmountCurrency }}
                  </v-col>
                </v-row>

                <v-row>
                  <v-col cols="7"> Bank Charge </v-col>
                  <v-col cols="5" class="text-right">
                    {{ balanceBankCharge }}
                  </v-col>
                </v-row>

                <v-row>
                  <v-col cols="7"> Amount (IDR) </v-col>
                  <v-col cols="5" class="text-right">
                    {{ balanceAmount }}
                  </v-col>
                </v-row>

                <v-row>
                  <v-col cols="7"> Exchange Gain (IDR) </v-col>
                  <v-col cols="5" class="text-right">
                    {{ balanceExchangeGain }}
                  </v-col>
                </v-row>
              </v-col>

              <v-col cols="6">
                <div class="text-subtitle2 font-weight-bold mb-2">
                  ADJUSTMENT AMOUNT CALCULATION SUMMARY
                </div>
                <v-row>
                  <v-col cols="7"> Amount (Currency) </v-col>
                  <v-col cols="5" class="text-right">
                    {{ adjustmentAmountCurrency }}
                  </v-col>
                </v-row>

                <v-row>
                  <v-col cols="7"> Bank Charge </v-col>
                  <v-col cols="5" class="text-right">
                    {{ adjustmentBankCharge }}
                  </v-col>
                </v-row>

                <v-row>
                  <v-col cols="7"> Amount (IDR) </v-col>
                  <v-col cols="5" class="text-right">
                    {{ adjustmentAmount }}
                  </v-col>
                </v-row>

                <v-row>
                  <v-col cols="7"> Exchange Gain (IDR) </v-col>
                  <v-col cols="5" class="text-right">
                    {{ adjustmentExchangeGain }}
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </main>
</template>

<script setup lang="ts">
const form = reactive({
  invoiceAdjustmentNO: "PACKING-0102030405",
  customer: "",
  paymentDate: "",
  paymentInfo: "",
  adjustmentAmount: 0,
  bankCharge: 0,
  currency: "",
  exchangeRate: "",
});

const invoiceHeaders = [
  { title: "#", key: "no" },
  { title: "Customer Name", key: "customerName" },
  { title: "Payment Date", key: "paymentDate" },
  { title: "Currency", key: "currency" },
  { title: "Exc. Rate", key: "exchangeRate" },
  {
    title: "Invoice Amount",
    align: "center",
    children: [
      { title: "Currency", key: "invoiceCurrency" },
      { title: "IDR", key: "invoiceIdr" },
    ],
  },
  {
    title: "Adjustment Amount",
    align: "center",
    children: [
      { title: "Currency", key: "adjustCurrency" },
      { title: "IDR", key: "adjustIdr" },
    ],
  },
  { title: "Bank Charge", key: "bankCharge" },
  { title: "Gain (IDR)", key: "gainIdr" },
  { title: "Loss (IDR)", key: "lossIdr" },
  {
    title: "Balance Amount",
    align: "center",
    children: [
      { title: "Currency", key: "balanceCurrency" },
      { title: "IDR", key: "balanceIdr" },
    ],
  },
];
const remarks = ref("");
const showPackingModal = ref(false);
const showSalesOrderModal = ref(false);
const balanceAmountCurrency = ref(0);
const balanceBankCharge = ref(0);
const balanceAmount = ref(0);
const balanceExchangeGain = ref(0);
const adjustmentAmountCurrency = ref(0);
const adjustmentBankCharge = ref(0);
const adjustmentAmount = ref(0);
const adjustmentExchangeGain = ref(0);
const formRef = ref();
const toast = useToast();
const onSave = async () => {
  // Logic to save the invoice adjustment
  const isValid = await formRef.value?.validate?.();
  if (!isValid) return;
  loading.value = true
  const formData = formRef.value.getFormData();
  toast.success("Success", "Invoice Adjustment saved successfully");

  console.log("Form Data:", formData);
  navigateTo("/sales/invoice-adjustment");

  try {
    // await userStore.createUser(formData)
    // navigateTo('/master/users')
    // Optional redirect or reset form here
    // example: navigateTo('/master/users') or formRef.value.resetForm()
    navigateTo("/sales/invoice-adjustment");
  } catch (error) {
    console.error("Create user failed:", error);
  }
  console.log("Invoice Adjustment Saved", form);
};
</script>
