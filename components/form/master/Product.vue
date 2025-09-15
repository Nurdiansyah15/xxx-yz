<template>
  <main>
    <v-row>
      <v-col cols="12">
        <y-card title="Product Information" class="mt-1">
          <template #content>
            <y-row>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payloadProduct.category_id"
                  :return-object="false"
                  category-code="CATEGORY"
                  :required="true"
                  label="Category"
                  :rules="[required('Category')]"
                  :disabled="true"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payloadProduct.type_id"
                  :return-object="false"
                  category-code="TYPE"
                  :required="true"
                  label="Type"
                  :rules="[required('Type')]"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payloadProduct.group_id"
                  :return-object="false"
                  category-code="GROUP"
                  :required="true"
                  label="Group"
                  :rules="[required('Group')]"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payloadProduct.sub_group_id"
                  :return-object="false"
                  category-code="SUBGROUP"
                  :required="true"
                  label="Sub Group"
                  :rules="[required('Sub Group')]"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payloadProduct.hs_code_id"
                  :return-object="false"
                  category-code="HSCODE"
                  :required="true"
                  label="HS Code"
                  :rules="[required('HS Code')]"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payloadProduct.unit_id"
                  :return-object="false"
                  category-code="UNIT"
                  :required="true"
                  label="Unit"
                  :rules="[required('Unit')]"
                />
              </y-col>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payloadProduct.currency_id"
                  :return-object="false"
                  category-code="CURRENCY"
                  :required="true"
                  label="Currency"
                  :rules="[required('Currency')]"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="payloadProduct.product_name"
                  label="Product Name"
                  :required="true"
                  :rules="[required('Product Name')]"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="payloadProduct.product_code"
                  :required="true"
                  label="Product Code"
                  :rules="[required('Product Code')]"
                />
              </y-col>
              <y-col cols="2">
                <y-currency
                  v-model="payloadProduct.product_price"
                  label="Basic Price"
                  :required="true"
                  :min="0"
                  hide-details="auto"
                  :rules="[required('Basic Price')]"
                />
              </y-col>
              <y-col cols="2">
                <y-input
                  v-model="payloadProduct.product_description"
                  label="Description"
                />
              </y-col>
              <y-col cols="2">
                <y-radio
                  v-model="payloadProduct.is_product_active"
                  :required="true"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12" class="mt-[-15px]">
        <y-card title="Product Setting" class="mt-1">
          <template #content>
            <y-row>
              <y-col cols="2">
                <dropdown-common-code
                  v-model="payloadProduct.plastic_type_id"
                  :return-object="false"
                  category-code="TYPE"
                  :required="true"
                  label="Plastic Type"
                  :rules="[required('Plastic Type')]"
                />
              </y-col>
              <y-col cols="2">
                <y-currency
                  v-model="payloadProduct.product_plastic"
                  label="Plastic Type Price"
                  :required="true"
                  :min="0"
                  hide-details="auto"
                  :rules="[required('Plastic Type Price')]"
                />
              </y-col>
              <y-col cols="2">
                <y-currency
                  v-model="payloadProduct.product_tape_price"
                  label="Tape Price"
                  :required="true"
                  :min="0"
                  hide-details="auto"
                  :rules="[required('Tape Price')]"
                />
              </y-col>
              <y-col cols="6" class="flex items-center justify-start gap-6">
                <y-radio
                  v-model="payloadProduct.product_seal_tape"
                  label="Use Tape"
                  :required="true"
                  class="ml-2"
                />

                <y-radio
                  v-model="payloadProduct.product_double"
                  label="Sheet 1/Double"
                  :required="true"
                />

                <y-radio
                  v-model="payloadProduct.product_zipper"
                  label="Use Zipper"
                  :required="true"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12" class="mt-[-15px]">
        <y-card title="Detail Information" class="mt-1">
          <template #content>
            <y-tab
              :tabs="[
                {
                  name: 'Material',
                  onClick: () => (activeTabName = 'Material'),
                },
                {
                  name: 'Conversion',
                  onClick: () => (activeTabName = 'Conversion'),
                },
              ]"
              :active-name="activeTabName"
            />

            <template v-if="activeTabName === 'Material'">
              <div>
                <div class="flex justify-between">
                  <h5 class="text-base my-2 text-zinc-600 dark:text-zinc-300">
                    Material Information
                  </h5>
                  <v-btn
                    prepend-icon="mdi-material-design"
                    density="compact"
                    :color="
                      theme.global.current.value.dark
                        ? 'grey-darken-2'
                        : 'grey-lighten-2'
                    "
                    elevation="0"
                    @click="materialDialog = true"
                  >
                    Add Material
                  </v-btn>
                </div>
                <y-row>
                  <y-col cols="12">
                    <y-table
                      :thead="[
                        '#',
                        'Item Code',
                        'Item Name',
                        'Description',
                        'Unit',
                        'Price Buy',
                        'Percentage',
                        'Action',
                      ]"
                      height="24vh"
                    >
                      <template #tbody>
                        <template v-if="payloadProduct.product_bom.length > 0">
                          <tr
                            v-for="(b, i) in payloadProduct.product_bom"
                            :key="i"
                          >
                            <td>{{ i + 1 }}</td>
                            <td>{{ b.item_code }}</td>
                            <td>{{ b.item_name }}</td>
                            <td>{{ b.item_description }}</td>
                            <td>{{ b.item_unit }}</td>
                            <td align="right">
                              {{ formatNumber(b.item_price_buy) }}
                            </td>
                            <td>
                              <div class="flex justify-end">
                                <y-currency
                                  v-model="b.bom_percent"
                                  width="20"
                                  :min="1"
                                  :required="true"
                                  class="my-1"
                                  size="x-small"
                                  placeholder="Percentage"
                                  hide-details="auto"
                                  :rules="[required('Percentage')]"
                                />
                              </div>
                            </td>
                            <td>
                              <v-btn
                                icon="mdi-close"
                                size="small"
                                elevation="0"
                                @click="removeMaterial(i)"
                              />
                              <v-btn
                                icon="mdi-magnify"
                                size="small"
                                elevation="0"
                              />
                            </td>
                          </tr>
                        </template>
                        <template v-else>
                          <tr>
                            <td colspan="8" class="text-center">No Data.</td>
                          </tr>
                        </template>
                      </template>
                    </y-table>
                  </y-col>
                </y-row>
              </div>
            </template>

            <template v-else>
              <div>
                <h5 class="text-base my-2 text-zinc-600 dark:text-zinc-300">
                  Conversion Information
                </h5>
                <y-row>
                  <y-col cols="2">
                    <dropdown-common-code
                      v-model="payloadProduct.unit_id"
                      :return-object="false"
                      category-code="UNIT"
                      :required="true"
                      label="Unit"
                      :rules="[required('Unit')]"
                    />
                  </y-col>
                  <y-col cols="2">
                    <dropdown-common-code
                      v-model="payloadProduct.unit_convert_id"
                      :return-object="false"
                      category-code="UNIT"
                      label="Unit Conversion"
                    />
                  </y-col>
                </y-row>
              </div>
            </template>
          </template>
        </y-card>
      </v-col>
    </v-row>

    <y-modal
      :show-modal="materialDialog"
      :width="1200"
      title="Material"
      icon="mdi-package"
      @close-modal="materialDialog = false"
    >
      <template #content>
        <modal-material
          :prop-selected-material="payloadProduct.product_bom.map((m: { item_id: number }) => m.item_id)"
          @add-selected-material="addSelectedMaterial"
        />
      </template>
    </y-modal>
  </main>
</template>

<script lang="ts" setup>
import { useCommonCodeStore } from "~/stores/master/common-code.store";
import { useMaterialStore } from "~/stores/master/material.store";
import { useProductStore } from "~/stores/master/product.store";

const productStore = useProductStore();
const { required } = useValidationRules();
const materialStore = useMaterialStore();
const commonCodeStore = useCommonCodeStore();
const theme = useTheme();
const materialDialog = ref(false);
const { payloadProduct, deletedBOMIds, loading } = storeToRefs(productStore);
const activeTabName = ref<"Material" | "Conversion">("Material");

const removeMaterial = (i: number) => {
  // if (payloadBOM.value[i]?.bom_id) {
  //   deletedBOMIds.value.push(payloadBOM.value[i].bom_id);
  // }

  if (payloadProduct.value.product_bom[i]?.item_id) {
    deletedBOMIds.value.push(payloadProduct.value.product_bom[i].item_id);
  }

  payloadProduct.value.product_bom.splice(i, 1);

  // payloadBOM.value.splice(i, 1);
};

const addSelectedMaterial = (ids: number[]) => {
  loading.value = true;

  ids.forEach(async (id) => {
    if (
      !payloadProduct.value.product_bom.some(
        (b: { item_id: number }) => b.item_id === id
      )
    ) {
      await materialStore.getById(id);

      await nextTick();

      payloadProduct.value.product_bom.push({
        bom_id: null,
        bom_percent: 1,
        item_id: id,
        unit_convert_id: null,
        unit_id: null,
        item_name: materialStore.material.item_name,
        item_code: materialStore.material.item_code,
        item_description: materialStore.material.item_description || "",
        item_price_buy: materialStore.material.item_price_buy || 0,
        item_unit:
          materialStore.material?.item_inventory_unit?.common_code_name || "-",
      });
    }
  });

  nextTick();

  loading.value = false;
  materialDialog.value = false;
};

onMounted(async () => {
  const categories = await commonCodeStore.getCommonCodeByCodeName(
    "Product",
    "CATEGORY"
  );
  payloadProduct.value.category_id = categories[0].common_code_id;

  // if (categories.length > 0) {
  //   payloadProduct.value.category_id = categories[0].common_code_id;
  // }
});
</script>
