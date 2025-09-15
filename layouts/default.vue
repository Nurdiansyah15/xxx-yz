<template>
  <v-layout class="h-screen max-h-screen overflow-hidden">
    <toast-wrapper />

    <!-- MAIN AREA -->
    <v-main class="flex flex-col h-screen max-h-screen overflow-hidden">
      <!-- 🔵 Sticky Navbar -->
      <v-app-bar
        color="primary"
        elevation="1"
        scroll-behavior="collapse hide elevate"
        height="64"
        class="z-10"
      >
        <v-toolbar-title class="!ml-3">
          <v-img
            aspect-ratio="1/1"
            class="rounded-lg float-left ml-[-10px] mr-6"
            :width="50"
            :height="50"
            src="https://cdn.vuetifyjs.com/images/parallax/material.jpg"
          />
          <div class="flex flex-col gap-0">
            <p class="text-lg font-semibold">
              {{ setNavbarTitleAndSubtitle.title }}
            </p>
            <span class="text-sm mt-[-2px] p-0">{{
              setNavbarTitleAndSubtitle.subtitle
            }}</span>
          </div>
        </v-toolbar-title>

        <v-btn
          icon="mdi-theme-light-dark"
          variant="tonal"
          @click="toggleTheme"
        />
      </v-app-bar>

      <!-- 🔵 Sticky Sidebar -->
      <v-navigation-drawer
        left
        class="transition delay-75 ease-in-out"
        elevation="0"
        rail
        expand-on-hover
        temporary
        permanent
        @mouseenter="hover = true"
        @mouseleave="hover = false"
      >
        <v-list density="compact" nav color="primary" :lines="false">
          <!-- <v-divider
            :thickness="3"
            color="gray"
          /> -->
          <sidebar-title title="Dashboard" :expanded="isExpanded" />
          <sidebar-menu to="/" icon="mdi-gauge" title="Overview" />

          <sidebar-divider />

          <sidebar-title title="Master Data" :expanded="isExpanded" />
          <sidebar-menu
            to="/master/company"
            icon="mdi-database"
            title="Master Data"
            :active="route.path.includes('/master')"
            :exact="false"
            :active-class="activeClass"
          />

          <sidebar-divider />

          <!-- <sidebar-menu
            to="/quotations"
            icon="mdi-quora"
            title="Quotation"
            :active="route.path.includes('/quotations')"
            :exact="false"
            :active-class="activeClass"
          />

          <sidebar-menu
            to="/sales-orders"
            icon="mdi-cart"
            title="Sales Order"
            :active="route.path.includes('/sales-orders')"
            :exact="false"
            :active-class="activeClass"
          /> -->
          <sidebar-title title="Management" :expanded="isExpanded" />
          <sidebar-group
            group="order-management"
            :hover="hover"
            :active="'/order/'"
            :submenus="orderSubMenus"
            title="Order"
            icon="mdi-basket"
          />

          <sidebar-group
            group="purchase"
            :hover="hover"
            :active="'/purchases'"
            :submenus="purchaseSubMenus"
            title="Purchase"
            icon="mdi-calculator"
          />
          <sidebar-group
            group="inventories"
            :hover="hover"
            :active="'/inventories'"
            :submenus="inventoriesSubMenus"
            title="Inventories"
            icon="mdi-warehouse"
          />
          <sidebar-group
            group="production"
            :hover="hover"
            :active="'/production'"
            :submenus="productionManagementSubMenus"
            title="Production"
            icon="mdi-cog-outline"
          />

          <sidebar-menu
            to="/delivery"
            icon="mdi-truck-delivery-outline"
            title="Delivery"
            :active="route.path.includes('/delivery')"
            :exact="false"
            :active-class="activeClass"
          />
          <sidebar-group
            group="invoice"
            :hover="hover"
            :active="'/sales/invoice'"
            :submenus="invoiceSubMenus"
            title="Sales"
            icon="mdi-file-document-outline"
          />
        </v-list>
        <template #append>
          <SidebarProfileVue
            :expanded="isExpanded"
            name="Indirawati"
            role="Admin"
          />
        </template>
      </v-navigation-drawer>
      <!-- 🔵 SCROLLABLE CONTENT AREA -->
      <div class="flex-1 overflow-y-auto px-4 py-4 custom-scroll">
        <slot />
      </div>
    </v-main>
  </v-layout>
</template>

<script setup lang="ts">
import SidebarProfileVue from "~/components/SidebarProfile.vue.vue";

const route = useRoute();
const theme = useTheme();
const hover = ref(false);
const activeClass = "v-list-item--active";
const isExpanded = ref(true);

const orderSubMenus = ref([
  {
    to: "/order/quotations",
    icon: "mdi-quora",
    title: "Quotation",
    active: "/order/quotations",
  },
  {
    to: "/order/sales-orders",
    icon: "mdi-cart",
    title: "Sales Order",
    active: "/order/sales-orders",
  },
]);

const purchaseSubMenus = ref([
  {
    to: "/purchases/stock-list",
    icon: "mdi-math-compass",
    title: "Stock List",
    active: "/purchases/stock-list",
  },
  {
    to: "/purchases/requisitions",
    icon: "mdi-air-purifier",
    title: "Purchase Request",
    active: "/purchases/requisitions",
  },
  {
    to: "/purchases/orders",
    icon: "mdi-relation-many-to-one-or-many",
    title: "Purchase Order",
    active: "/purchases/orders",
  },
]);

const inventoriesSubMenus = ref([
  {
    to: "/inventories/material-requests",
    icon: "mdi-cube",
    title: "Material Request",
    active: "/inventories/material-requests",
  },
  {
    to: "/inventories/ins",
    icon: "mdi-gift-open-outline",
    title: "Inventory In",
    active: "/inventories/ins",
  },
  {
    to: "/inventories/outs",
    icon: "mdi-gift-outline",
    title: "Inventory Out",
    active: "/inventories/outs",
  },
]);
const productionManagementSubMenus = ref([
  {
    to: "/production/worksheet",
    icon: "mdi-shape-outline",
    title: "Worksheet",
    active: "/production/worksheet",
  },
  {
    to: "/production/work-in-progress",
    icon: "mdi-progress-check",
    title: "Work In Progress",
    active: "/production/work-in-progress",
  },
]);

const invoiceSubMenus = ref([
  {
    to: "/sales/invoice/",
    icon: "mdi-circle-small",
    title: "Invoice",
    active: "/sales/invoice/",
  },
  {
    to: "/sales/invoice-adjustment",
    icon: "mdi-circle-medium",
    title: "Invoice Adjustment",
    active: "/sales/invoice-adjustment",
  },
]);

function toggleTheme() {
  const newTheme = theme.global.current.value.dark ? "light" : "dark";
  theme.global.name.value = newTheme;

  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
}

onMounted(() => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark" || savedTheme === "light") {
    theme.global.name.value = savedTheme;
    document.documentElement.setAttribute("data-theme", savedTheme);
  } else {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const defaultTheme = prefersDark ? "dark" : "light";

    theme.global.name.value = defaultTheme;
    document.documentElement.setAttribute("data-theme", defaultTheme);
    localStorage.setItem("theme", defaultTheme);
  }
});

const pathMap = new Map<string, { title: string; subtitle: string }>([
  ["master/company", { title: "Master Data", subtitle: "Company Profile" }],
  ["master/users", { title: "Master Data", subtitle: "User" }],
  ["master/customers", { title: "Master Data", subtitle: "Customer" }],
  [
    "master/exchange-rates",
    { title: "Master Data", subtitle: "Exchange Rate" },
  ],
  ["master/rates", { title: "Master Data", subtitle: "Exchange Rate" }],
  ["master/warehouses", { title: "Master Data", subtitle: "Warehouse" }],
  ["master/materials", { title: "Master Data", subtitle: "Material" }],
  ["master/products", { title: "Master Data", subtitle: "Products" }],
  ["master/common", { title: "Master Data", subtitle: "Common • Bank" }],
  ["master/common/banks", { title: "Master Data", subtitle: "Common • Bank" }],
  [
    "master/common/currencies",
    { title: "Master Data", subtitle: "Common • Currency" },
  ],
  [
    "master/common/workplaces",
    { title: "Master Data", subtitle: "Common • Workplace" },
  ],
  ["master/common/units", { title: "Master Data", subtitle: "Common • Unit" }],
  [
    "master/common/term-payments",
    { title: "Master Data", subtitle: "Common • Term of Payment" },
  ],
  [
    "master/common/shipping-to",
    { title: "Master Data", subtitle: "Common • Shipping To" },
  ],
  [
    "master/common/divisions",
    { title: "Master Data", subtitle: "Common • Division" },
  ],
  [
    "master/common/categories",
    { title: "Master Data", subtitle: "Common • Category" },
  ],
  [
    "master/common/groups",
    { title: "Master Data", subtitle: "Common • Group" },
  ],
  [
    "master/common/sub-groups",
    { title: "Master Data", subtitle: "Common • Sub Group" },
  ],
  [
    "master/common/order-types",
    { title: "Master Data", subtitle: "Common • Order Type" },
  ],
  [
    "master/common/io-types",
    { title: "Master Data", subtitle: "Common • I/O Type" },
  ],
  ["master/common/vats", { title: "Master Data", subtitle: "Common • VAT" }],
  ["master/common/pph", { title: "Master Data", subtitle: "Common • PPH" }],
  [
    "master/common/hs-codes",
    { title: "Master Data", subtitle: "Common • HS Code" },
  ],
  [
    "master/common/customer-types",
    { title: "Master Data", subtitle: "Common • Customer Type" },
  ],
  ["order/quotations", { title: "Sales", subtitle: "Quotation" }],
  ["order/sales-orders", { title: "Sales", subtitle: "Sales Order" }],
  ["purchases/orders", { title: "Purchase", subtitle: "Purchase Order" }],
  [
    "purchases/requisitions",
    { title: "Purchase", subtitle: "Purchase Requisition" },
  ],
  ["purchases/stock-list", { title: "Purchase", subtitle: "Stock List" }],
  [
    "production/work-in-progress",
    { title: "Product Management", subtitle: "Work In Progress" },
  ],
  [
    "production/worksheet",
    { title: "Product Management", subtitle: "Worksheet" },
  ],
  [
    "production/worksheet/create",
    { title: "Product Management", subtitle: "Worksheet" },
  ],
  [
    "production/worksheet/edit",
    { title: "Product Management", subtitle: "Worksheet" },
  ],
  [
    "production/worksheet/edit/:id",
    { title: "Product Management", subtitle: "Worksheet" },
  ],
  [
    "delivery",
    {
      title: "Delivery Management",
      subtitle: "Packing / Delivery Order • Register",
    },
  ],
  [
    "inventories/material-requests",
    { title: "Inventory Management", subtitle: "Material Request" },
  ],
  [
    "inventories/ins",
    { title: "Inventory Management", subtitle: "Inventory In" },
  ],
  [
    "inventories/outs",
    { title: "Inventory Management", subtitle: "Inventory Outs" },
  ],

  ["sales/invoice/", { title: "Sales", subtitle: "Invoice" }],
  [
    "sales/invoice-adjustment",
    { title: "Sales", subtitle: "Invoice Adjustment" },
  ],
]);

const setNavbarTitleAndSubtitle = computed(() => {
  const currentPath = route.path;

  const isCreate = /\/create$/.test(currentPath);
  const isEdit =
    /\/edit$/.test(currentPath) || /\/\d+\/edit$/.test(currentPath);

  const normalizedPath = currentPath
    .replace(/\/create$/, "")
    .replace(/\/\d+\/edit$/, "")
    .replace(/\/edit$/, "")
    .replace(/\/\d+$/, "")
    .replace(/^\//, "");

  const suffix = isCreate ? " • Create" : isEdit ? " • Edit" : "";

  const matched = pathMap.get(normalizedPath);

  if (matched) {
    return {
      title: matched.title,
      subtitle: matched.subtitle + suffix,
    };
  }

  return {
    title: "Dashboard",
    subtitle: (normalizedPath || "Overview") + suffix,
  };
});
</script>

<style scoped>
.custom-scroll::-webkit-scrollbar {
  width: 6px;
}
.custom-scroll::-webkit-scrollbar-thumb {
  background: rgba(100, 100, 100, 0.4);
  border-radius: 9999px;
}
.custom-scroll {
  scrollbar-width: thin;
  scrollbar-color: rgba(100, 100, 100, 0.4) transparent;
}
</style>
