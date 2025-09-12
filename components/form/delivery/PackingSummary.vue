<template>
  <y-card title="Summary Information" class="mt-[-10px]">
    <template #content>
      <div class="flex justify-end gap-3 w-full">
        <div class="flex flex-col">
          <card-summary
            title="Total Qty"
            :value="formatNumber(packingStore.calculateTotalQty)"
          />
        </div>
        <!-- Kalau currency_id belum ada -->
        <div v-if="!packingPayload?.currency_id" class="flex flex-col">
          <card-summary
            title="Subtotal"
            :value="formatNumber(packingStore.calculateSubTotal)"
          />
          <card-summary
            title="Disc."
            :value="formatNumber(packingStore.calculateDiscount)"
          />
          <card-summary
            title="VAT"
            :value="formatNumber(packingStore.calculateVat)"
          />
          <card-summary title="PPH" :value="formatNumber(0)" />
          <card-summary
            title="Grandtotal"
            :value="formatNumber(packingStore.calculateTotal)"
            variant="primary"
          />
        </div>

        <!-- Kalau currency_id ada -->
        <template v-else>
          <!-- Foreign Currency -->
          <div class="flex flex-col" v-if="currencyName !== 'IDR'">
            <card-summary
              :title="`Subtotal (${currencyName})`"
              :value="formatNumber(packingStore.calculateSubTotal)"
            />
            <card-summary
              :title="`Disc. (${currencyName})`"
              :value="formatNumber(packingStore.calculateDiscount)"
            />
            <card-summary
              :title="`VAT (${currencyName})`"
              :value="formatNumber(packingStore.calculateVat)"
            />
            <card-summary
              :title="`PPH (${currencyName})`"
              :value="formatNumber(0)"
            />
            <card-summary
              :title="`Grandtotal (${currencyName})`"
              :value="formatNumber(packingStore.calculateTotal)"
              variant="primary"
            />
          </div>
          <!-- IDR -->
          <div class="flex flex-col">
            <card-summary
              title="Subtotal (IDR)"
              :value="
                formatNumber(
                  packingStore.calculateSubTotal *
                    packingPayload.packing_exchange_rate
                )
              "
            />
            <card-summary
              title="Disc. (IDR)"
              :value="
                formatNumber(
                  packingStore.calculateDiscount *
                    packingPayload.packing_exchange_rate
                )
              "
            />
            <card-summary
              title="VAT (IDR)"
              :value="
                formatNumber(
                  packingStore.calculateVat *
                    packingPayload.packing_exchange_rate
                )
              "
            />
            <card-summary title="PPH (IDR)" :value="formatNumber(0)" />
            <card-summary
              title="Grandtotal (IDR)"
              :value="
                formatNumber(
                  packingStore.calculateTotal *
                    packingPayload.packing_exchange_rate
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
import { usePackingStore } from "~/stores/delivery/packing.store";

const packingStore = usePackingStore();
const { packingPayload } = storeToRefs(packingStore);

const currencies = ref<Array<{ id: number; name: string }>>([]);
const currencyName = computed(() => {
  if (!packingPayload.value.currency_id) return "";
  const found = currencies.value.find(
    (c) => c.id === packingPayload.value.currency_id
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
