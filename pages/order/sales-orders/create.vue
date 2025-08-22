<template>
  <main>
    <page-header
      title="Register Sales"
      subtitle="Fill all sales information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
          disabled: !formValid,
          loading: loading,
          type: 'submit',
        },
        {
          label: 'Cancel',
          icon: 'mdi-arrow-left',
          color: 'grey',
          to: '/order/sales-orders',
        },
      ]"
    />

    <v-form ref="formRef" v-model="formValid">
      <form-sales />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { VForm } from "vuetify/components";
import { useSalesStore } from "~/stores/sales/sales.store";

const formValid = ref(false);
const formRef = ref<InstanceType<typeof VForm>>();
const salesStore = useSalesStore();
const toast = useToast();
const { payload, loading } = storeToRefs(salesStore);

const onSave = async () => {
  const valid = await formRef.value?.validate();

  if (!valid) {
    toast.error("Validation", "Please fill all required fields");
    return;
  }

  if (payload.value.sales_order_details.length == 0) {
    toast.error("Validation", "Please add at least one product");
    return;
  }

  if (payload.value.sales_order_details.every((d) => d.so_detail_qty <= 0)) {
    toast.error("Validation", "Please add at least one quantity");
    return;
  }

  await salesStore.save();
};

onMounted(() => {
  formRef.value?.resetValidation();

  formRef.value?.reset();
  payload.value.quo_id = null;
  payload.value.sales_order_exchange_rate = 0;
  payload.value.sales_order_details = [];

  // payload.value = {
  //   brand_id: null,
  //   buyer_id: null,
  //   currency_consumption_id: null,
  //   currency_id: null,
  //   order_type_id: null,
  //   quo_id: null,
  //   sales_order_attachment: null,
  //   sales_order_customer_po_number: null,
  //   sales_order_date: null,
  //   sales_order_delivery_date: null,
  //   sales_order_exchange_rate: 0,
  //   sales_order_remarks: null,
  //   sales_order_ship_to: null,
  //   status_id: null,
  //   vat_id: null,
  //   work_place_id: null,
  //   pph_id: null,
  //   is_sales_order_use_vat: false,
  //   sales_order_details: [],
  // }

  // payload.value.sales_order_details.push({
  //   key: randomString(),
  //   so_detail_id: null,
  //   quo_detail_id: null,
  //   product_id: 0,
  //   plastic_type_id: 0,
  //   so_detail_additional_price: 0,
  //   so_detail_discount_amount: 0,
  //   so_detail_discount_percent: 0,
  //   so_detail_flap: 0,
  //   so_detail_gusset: 0,
  //   so_detail_length: 0,
  //   so_detail_price: 0,
  //   so_detail_price_basic: 0,
  //   so_detail_price_print: 0,
  //   so_detail_price_tape: 0,
  //   so_detail_print: 0,
  //   so_detail_qty: 0,
  //   so_detail_remark: null,
  //   so_detail_sort: 0,
  //   so_detail_thick: 0,
  //   so_detail_under_gusset: 0,
  //   so_detail_width: 0,
  //   unit_id: 0,
  //   product_plastic_type: '',
  //   product_plastic_type_price: 1,
  //   product_unit: 'PCS',
  //   product_name: '',
  //   product_code: '',
  //   product_sheet_double: false,
  //   product_seal_tape: false,
  //   so_detail_buyer_style: '',
  //   so_detail_print_price: 0,
  //   so_detail_tape: 0,
  //   so_detail_attachment: null,
  //   so_detail_plastic_mass: 0,
  //   so_detail_qty_actual: 0,
  //   so_detail_unit_price: 0,
  // })
});
</script>
