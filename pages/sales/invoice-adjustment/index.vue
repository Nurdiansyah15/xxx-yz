<template>
  <main>
    <page-header
      title="INVOICE ADJUSTMENT REPORT"
      subtitle="Report Of Invoice Adjustment"
      :actions="[
        {
          label: 'Search',
          icon: 'mdi-magnify',
          color: 'white',
          to: '/packing',
        },
        {
          label: 'clear',
          icon: 'mdi-refresh',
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
          label: 'Register',
          icon: 'mdi-plus',
          color: 'primary',
          to: '/sales/invoice-adjustment/create',
        },
      ]"
    />
    <y-tab
      class="mt-2"
      :tabs="[
        {
          name: 'Summary',
          onClick: () => setActive('Summary', 'Invoice-Summary'),
        },
        {
          name: 'Detail',
          onClick: () => setActive('Detail', 'Invoice-Detail'),
        },
        {
          name: 'Balance Of Customer',
          onClick: () =>
            setActive('Balance Of Customer', 'Invoice-BalanceOfCustomer'),
        },
      ]"
      :active-name="activeTabName"
    />
    <div :key="activeTabName">
      <filter-invoice-summary
        v-if="activeTabName === 'Summary'"
        v-model="filters"
        class="mt-4"
      />
      <filter-invoice-detail
        v-if="activeTabName === 'Detail'"
        v-model="filters"
        class="mt-4"
      />
    </div>

    <transition name="fade" mode="out-in" class="mt-4">
      <div :key="activeTabName">
        <table-invoice-adjustment-summary v-if="activeTabName === 'Summary'" />
        <table-invoice-adjustment-detail
          v-else-if="activeTabName === 'Detail'"
        />
      </div>
    </transition>
  </main>
</template>

<script setup lang="ts">
import type { ActiveTabFilter } from "~/types/ui/active-filter.types";
import type { ActiveTab } from "~/types/ui/active-tab.types";

const activeTabName = ref<ActiveTab>("Summary");
const activeFilterName = ref<ActiveTabFilter>("Invoice-Summary");

const setActive = (name: ActiveTab, nameFilter: ActiveTabFilter) => {
  activeTabName.value = name;
  activeFilterName.value = nameFilter;
};

const filters = ref({
  invoiceAdjustmentNo: "",
  invoiceNo: "",
  customer: "",
  dateType: "",
  startDate: "",
  endDate: "",
  currency: "",
  exchangeRate: "",
  global: "",
});
</script>

<style></style>
