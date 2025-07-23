<template>
  <main>
    <master-tab />

    <y-breadcrumb
      title="Edit product"
      subtitle="Edit product information data"
      back-url="/master/products"
      @on-save="onSave"
    />

    <v-form
      ref="form"
      v-model="formValid"
      fast-fail
      @submit.prevent="onSave"
    >
      <form-master-product />
    </v-form>
  </main>
</template>

<script lang="ts" setup>
import { useProductStore } from '~/stores/master/product.store'

const route = useRoute()
const id = Number(route.params?.id || 0)
const toast = useToast()
const formValid = ref(false)
const form = ref(null)
const productStore = useProductStore()
const { payloadBOM, payloadProduct } = storeToRefs(productStore)
const onSave = async () => {
  if (payloadBOM.value.length === 0) {
    toast.warning('Warning', 'Detail Information is required')

    return
  }

  if (!payloadProduct.value.unit_convert_id) {
    toast.warning('Warning', 'Unit Conversion is required')

    return
  }

  await productStore.updateProduct(id)
}

onMounted(async () => {
  await productStore.getProductById(id)
})
</script>
