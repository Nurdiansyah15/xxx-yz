<template>
  <y-card title="Filter Search">
    <template #content>
      <v-row dense>
        <!-- Packing No -->
        <v-col cols="12" md="2">
          <y-input
            v-model="localFilters.invoiceAdjustmentNo"
            label="Purchase Invoice No."
          />
        </v-col>
        <v-col cols="12" md="2">
          <y-input
            v-model="localFilters.invoiceAdjustmentNo"
            label="Purchase Invoice Adjustment No."
          />
        </v-col>

        <!-- Customer -->
        <v-col cols="12" md="2">
          <dropdown-customer v-model="localFilters.customer" label="Customer" />
        </v-col>

        <v-col cols="12" md="2">
          <dropdown-customer v-model="localFilters.supplier" label="Supplier" />
        </v-col>

        <!-- Date Type -->
        <v-col cols="12" md="2">
          <dropdown-common-code
            v-model="localFilters.dateType"
            category-code="DATETYPE"
            label="Date Type"
            dense
          />
        </v-col>

        <!-- Start Date -->
        <v-col cols="12" md="2">
          <y-date-picker v-model="localFilters.startDate" label="Start Date" />
        </v-col>

        <!-- End Date -->
        <v-col cols="12" md="2">
          <y-date-picker v-model="localFilters.endDate" label="End Date" />
        </v-col>

        <!-- Currency -->
        <v-col cols="12" md="2">
          <dropdown-common-code
            v-model="localFilters.currency"
            category-code="CURRENCY"
            label="Currency"
            dense
          />
        </v-col>

        <!-- Exchange Rate -->
        <v-col cols="12" md="2">
          <dropdown-exchange-rate
            v-model="localFilters.exchangeRate"
            label="Exchange Rate"
          />
        </v-col>

        <v-col cols="12" md="2">
          <y-input
            v-model="localFilters.voucherNo"
            label="Voucher No."
          />
        </v-col>

        <!-- Global Search -->
        <v-col cols="12" md="4">
          <y-input
            v-model="localFilters.global"
            label="Global Search"
            clearable
          />
        </v-col>
      </v-row>
    </template>
  </y-card>
</template>

<script>
export default {
  name: "FilterSearch",
  props: {
    modelValue: {
      type: Object,
      required: true,
    },
  },
  emits: ["update:modelValue"],
  computed: {
    localFilters: {
      get() {
        return this.modelValue;
      },
      set(val) {
        this.$emit("update:modelValue", val);
      },
    },
  },
};
</script>
