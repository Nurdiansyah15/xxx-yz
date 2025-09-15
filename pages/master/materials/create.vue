<template>
  <main>
    <master-tab />

    <page-header
      title="Register Material"
      subtitle="Fill all material information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: materialStore.save,
          roles: ['super_admin'],
          loading: loading,
          permission: { module: 'master', action: 'create' },
        },
        {
          label: 'Cancel',
          icon: 'mdi-arrow-left',
          color: 'grey',
          to: '/master/materials',
        },
      ]"
    />

    <form-master-material />
  </main>
</template>

<script lang="ts" setup>
import { useMaterialStore } from "~/stores/master/material.store";

const materialStore = useMaterialStore();

const { payload, loading } = storeToRefs(materialStore);

onMounted(async () => {
  payload.value = {
    category_id: null,
    color_id: null,
    convert_unit_id: null,
    currency_id: null,
    group_id: null,
    hs_code_id: null,
    inventory_unit_id: null,
    is_item_active: true,
    item_code: "",
    item_convert_qty: 0,
    item_description: "",
    item_minimum: 0,
    item_name: "",
    item_price_buy: 0,
    item_price_sales: 0,
    maker_id: null,
    purchase_unit_id: null,
    sub_group_id: null,
    type_id: null,
  };
});
</script>
