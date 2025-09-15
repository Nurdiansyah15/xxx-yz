<template>
  <main>
    <master-tab />

    <page-header
      title="Register Product"
      subtitle="Fill all product information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
          disabled:
            !formValid &&
            payloadProduct.product_bom.length == 0 &&
            !payloadProduct.unit_convert_id,
        },
        {
          label: 'Cancel',
          icon: 'mdi-arrow-left',
          color: 'grey',
          to: '/master/products',
        },
      ]"
    />

    <v-form
      ref="formRef"
      v-model="formValid"
      fast-fail
      @submit.prevent="onSave"
    >
      <form-master-product />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { useProductStore } from "~/stores/master/product.store";
import { VForm } from "vuetify/components";

const formValid = ref(false);
const formRef = ref<InstanceType<typeof VForm>>();
const toast = useToast();
const productStore = useProductStore();
const { productId, payloadProduct } = storeToRefs(productStore);
const onSave = async () => {
  if (payloadProduct.value.product_bom.length === 0) {
    toast.warning("Warning", "Product BOM Information is required");

    return;
  }

  // if (!payloadProduct.value.unit_convert_id) {
  //   toast.warning('Warning', 'Unit Conversion is required')

  //   return
  // }

  await productStore.saveProduct();
};

onMounted(() => {
  payloadProduct.value.category_id = null;
  payloadProduct.value.currency_id = null;
  payloadProduct.value.group_id = null;
  payloadProduct.value.hs_code_id = null;
  payloadProduct.value.plastic_type_id = null;
  payloadProduct.value.product_code = null;
  payloadProduct.value.product_description = null;
  payloadProduct.value.product_name = null;
  payloadProduct.value.sub_group_id = null;
  payloadProduct.value.type_id = null;
  payloadProduct.value.unit_id = null;
  payloadProduct.value.unit_convert_id = null;
  payloadProduct.value.product_plastic = 0;
  payloadProduct.value.product_price = 0;
  payloadProduct.value.product_tape_price = 0;
  payloadProduct.value.product_double = true;
  payloadProduct.value.is_product_active = true;
  payloadProduct.value.product_seal_tape = true;
  payloadProduct.value.product_zipper = true;

  payloadProduct.value.product_bom.value = [];
  productId.value = 0;
  formRef.value?.resetValidation();
});
</script>
