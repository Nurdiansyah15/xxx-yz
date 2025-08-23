<template>
  <v-form>
    <v-row>
      <v-col cols="12">
        <y-card
          title="Material Information"
          class="mt-2"
        >
          <template #content>
            <y-row>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payload.category_id"
                  :return-object="false"
                  category-code="CATEGORY"
                  label="Category"
                  :required="true"
                  :hide-details="true"
                  :rules="[required('Category')]"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payload.type_id"
                  :return-object="false"
                  category-code="TYPE"
                  label="Type"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payload.group_id"
                  :return-object="false"
                  :category-code="'GROUP'"
                  label="Group"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payload.sub_group_id"
                  :return-object="false"
                  :category-code="'SUBGROUP'"
                  label="Subgroup"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-customer
                  v-model="payload.maker_id"
                  :return-object="false"
                  :items="customers.filter((item) => item.typeId == 79)"
                  label="Maker"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payload.purchase_unit_id"
                  :return-object="false"
                  :category-code="'UNIT'"
                  label="Purchase Unit"
                  :required="true"
                  :hide-details="true"
                  :rules="[required('Unit')]"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payload.inventory_unit_id"
                  :return-object="false"
                  :category-code="'UNIT'"
                  label="Inventory Unit"
                  :required="true"
                  :hide-details="true"
                  :rules="[required('Inventory Unit')]"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payload.convert_unit_id"
                  :return-object="false"
                  :category-code="'UNIT'"
                  label="Conversion Unit"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payload.currency_id"
                  :return-object="false"
                  :category-code="'CURRENCY'"
                  label="Currency"
                  :required="true"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payload.hs_code_id"
                  :return-object="false"
                  :category-code="'HSCODE'"
                  label="HS Code"
                  :required="true"
                  :hide-details="true"
                  :rules="[required('HS Code')]"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="payload.item_code"
                  label="Item Code"
                  :required="true"
                  :hide-details="true"
                  :rules="[required('Item Code')]"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="payload.item_name"
                  label="Item Name"
                  :required="true"
                  :hide-details="true"
                  :rules="[required('Item Name')]"
                />
              </y-col>
              <y-col cols="2">
                <!-- <dropdown-common-code
                  v-model="payload.color_id"
                  :return-object="false"
                  :category-code="'UNIT'"
                  label="Color"
                  :required="true"
                  :hide-details="true"
                /> -->
                <y-input
                  v-model="payload.item_color"
                  label="Color"
                />
              </y-col>
              <y-col cols="2">
                <y-currency
                  v-model="payload.item_convert_qty"
                  label="Conversion Qty"
                  :min="1"
                />
              </y-col>
              <y-col cols="2">
                <y-currency
                  v-model="payload.item_price_buy"
                  label="Price Buy"
                  :min="0"
                />
              </y-col>
              <y-col cols="2">
                <y-currency
                  v-model="payload.item_price_sales"
                  label="Price Sales"
                  :min="0"
                />
              </y-col>
              <y-col cols="2">
                <y-currency
                  v-model="payload.item_minimum"
                  label="Minimum Stock"
                  :min="0"
                />
              </y-col>
              <y-col cols="2">
                <y-radio
                  v-model="payload.is_item_active"
                  :required="true"
                  :hide-details="true"
                />
              </y-col>
              <y-col cols="4">
                <y-input
                  v-model="payload.item_description"
                  label="Description"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </v-form>
</template>

<script lang="ts" setup>
import { useCustomerStore } from '~/stores/master/customer.store'
import { useMaterialStore } from '~/stores/master/material.store'

const materialStore = useMaterialStore()
const customerStore = useCustomerStore()
const { payload } = storeToRefs(materialStore)
const { required } = useValidationRules()
const { customers } = storeToRefs(customerStore);

onMounted(() => {
  customerStore.filter.search = ''
})
</script>
