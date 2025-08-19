<template>
  <y-card
    title="Summary Information"
    class="mt-[-10px]"
  >
    <template #content>
      <div class="flex justify-end gap-3 w-full">
        <div class="flex flex-col">
          <card-summary
            title="Total Qty"
            :value="formatNumber(countTotalQty)"
          />
        </div>
        <div
          v-for="(d, i) in currencies"
          :key="i"
          class="flex flex-col gap-2"
          :class="{ 'mb-2': i !== 2 }"
        >
          <card-summary
            :title="`Subtotal (${d.name})`"
            value="10"
          />
          <card-summary
            :title="`Disc. (${d.name})`"
            value="10"
          />
          <card-summary
            :title="`VAT (${d.name})`"
            value="10"
          />
          <card-summary
            :title="`PPH (${d.name})`"
            value="10"
          />
          <card-summary
            :title="`Grandtotal (${d.name})`"
            value="101232"
            variant="primary"
          />
        </div>
      </div>
    </template>
  </y-card>
</template>

<script lang="ts" setup>
import { useCommonCodeStore } from '~/stores/master/common-code.store'

const currencies = ref<Array<{ id: number, name: string }>>([])
const commonCodeStore = useCommonCodeStore()

onMounted(async () => {
  commonCodeStore.filter.common_category_code = 'CURRENCY'
  commonCodeStore.filter.page = 1
  commonCodeStore.filter.limit = 100
  commonCodeStore.filter.global = ''

  await commonCodeStore.getCommonCodes()

  currencies.value = commonCodeStore.codes
    ?.filter(d => d?.id && d?.name)
    ?.map(d => ({ id: d.id, name: d?.name || '' })) || []
})

const countTotalQty = computed(() => {
  // TODO: get total qty

  return 0
})
</script>
