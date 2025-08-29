<template>
  <y-card title="Summary Information" class="mt-[-10px]">
    <template #content>
      <div class="flex justify-end gap-3 w-full">
        <div class="flex flex-col">
          <card-summary
            title="Total Qty"
            :value="formatNumber(invInStore.calculateTotalQty)"
          />
        </div>
        <!-- Kalau currency_id belum ada -->
        <div v-if="!inventoryInPayload?.currency_id" class="flex flex-col">
          <card-summary
            title="Subtotal"
            :value="formatNumber(invInStore.calculateSubTotal)"
          />
          <card-summary
            title="Disc."
            :value="formatNumber(invInStore.calculateDiscount)"
          />
          <card-summary
            title="VAT"
            :value="formatNumber(invInStore.calculateVat)"
          />
          <card-summary title="PPH" :value="formatNumber(0)" />
          <card-summary
            title="Grandtotal"
            :value="formatNumber(invInStore.calculateTotal)"
            variant="primary"
          />
        </div>

        <!-- Kalau currency_id ada -->
        <template v-else>
          <!-- Foreign Currency -->
          <div class="flex flex-col" v-if="currencyName !== 'IDR'">
            <card-summary
              :title="`Subtotal (${currencyName})`"
              :value="formatNumber(invInStore.calculateSubTotal)"
            />
            <card-summary
              :title="`Disc. (${currencyName})`"
              :value="formatNumber(invInStore.calculateDiscount)"
            />
            <card-summary
              :title="`VAT (${currencyName})`"
              :value="formatNumber(invInStore.calculateVat)"
            />
            <card-summary
              :title="`PPH (${currencyName})`"
              :value="formatNumber(0)"
            />
            <card-summary
              :title="`Grandtotal (${currencyName})`"
              :value="formatNumber(invInStore.calculateTotal)"
              variant="primary"
            />
          </div>
          <!-- IDR -->
          <div class="flex flex-col">
            <card-summary
              title="Subtotal (IDR)"
              :value="
                formatNumber(
                  invInStore.calculateSubTotal *
                    inventoryInPayload.inv_in_exchange_rate
                )
              "
            />
            <card-summary
              title="Disc. (IDR)"
              :value="
                formatNumber(
                  invInStore.calculateDiscount *
                    inventoryInPayload.inv_in_exchange_rate
                )
              "
            />
            <card-summary
              title="VAT (IDR)"
              :value="
                formatNumber(
                  invInStore.calculateVat *
                    inventoryInPayload.inv_in_exchange_rate
                )
              "
            />
            <card-summary title="PPH (IDR)" :value="formatNumber(0)" />
            <card-summary
              title="Grandtotal (IDR)"
              :value="
                formatNumber(
                  invInStore.calculateTotal *
                    inventoryInPayload.inv_in_exchange_rate
                )
              "
              variant="primary"
            />
          </div>
        </template>
      </div>
    </template>
  </y-card>
</template>

<script lang="ts" setup>
import { useCommonCodeStore } from "~/stores/master/common-code.store";
import { useInventoryInStore } from "~/stores/inventory/inventory-in.store";

const invInStore = useInventoryInStore();
const { inventoryInPayload } = storeToRefs(invInStore);

const currencies = ref<Array<{ id: number; name: string }>>([]);
const currencyName = computed(() => {
  if (!inventoryInPayload.value.currency_id) return "";
  const found = currencies.value.find(
    (c) => c.id === inventoryInPayload.value.currency_id
  );
  return found ? found.name : "";
});
const commonCodeStore = useCommonCodeStore();

onMounted(async () => {
  commonCodeStore.filter.common_category_code = "CURRENCY";
  commonCodeStore.filter.page = 1;
  commonCodeStore.filter.limit = 100;
  commonCodeStore.filter.global = "";

  await commonCodeStore.getCommonCodes();

  currencies.value =
    commonCodeStore.codes
      ?.filter((d) => d?.id && d?.name)
      ?.map((d) => ({ id: d.id, name: d?.name || "" })) || [];
});
</script>
