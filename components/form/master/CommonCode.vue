<template>
  <y-card title="Common Code Information">
    <template #content>
      <v-form ref="form">
        <y-row>
          <!-- Category Selector -->
          <!-- <y-col cols="3">
        <input-master-drop-down
          v-model="categoryId"
          :items="categoryOptions"
          item-title="name"
          item-value="id"
          label="Category"
          :disabled="props.disabledCategory"
          :rules="[(v: any) => !!v || 'Category is required']"
        />
      </y-col> -->

          <!-- Name & Description -->
          <y-col cols="3">
            <y-input
              v-model="name"
              label="Code Name"
              :rules="codeRules"
            />
          </y-col>
            <!-- <y-col cols="3">
            <y-input
              v-model="categoryCode"
              label="Category Code"
              readonly
            />
          </y-col> -->
          <y-col cols="3">
            <y-input
              v-model="description"
              label="Description"
            />
          </y-col>

          <!-- String Values -->
          <y-col cols="3">
            <y-input
              v-model="stringValue1"
              label="String Value 1"
            />
          </y-col>
          <y-col cols="3">
            <y-input
              v-model="stringValue2"
              label="String Value 2"
            />
          </y-col>
          <y-col cols="3">
            <y-input
              v-model="stringValue3"
              label="String Value 3"
            />
          </y-col>

          <!-- Number Values -->
          <y-col cols="3">
            <y-input
              v-model="numberValue1"
              label="Number Value 1"
              type="number"
            />
          </y-col>
          <y-col cols="3">
            <y-input
              v-model="numberValue2"
              label="Number Value 2"
              type="number"
            />
          </y-col>
          <y-col cols="3">
            <y-input
              v-model="numberValue3"
              label="Number Value 3"
              type="number"
            />
          </y-col>

          <!-- Sort Order & Status -->
          <y-col cols="3">
            <y-input
              v-model="sortOrder"
              label="Sort Order"
              type="number"
            />
          </y-col>
          <y-col cols="3">
            <y-radio
              v-model="isActive"
              label="Is Active"
            />
          </y-col>
        </y-row>
      </v-form>
    </template>
  </y-card>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { onMounted, ref, watch } from 'vue'
import { useCommonCategoryStore } from '~/stores/master/common-category.store'
import type { CommonCodePayload } from '~/types/master/common-code.types'

const { required } = useValidationRules()
const codeRules = [required('Code')]
const form = ref()

const props = defineProps({
  modelValue: {
    type: Object as PropType<Partial<CommonCodePayload>>,
    default: () => ({}),
  },
  disabledCategory: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
})

const commonCategoryStore = useCommonCategoryStore()
const { selectedCategory } = storeToRefs(commonCategoryStore)

const validate = () => form.value.validate()
// Form state
const categoryId = ref<number | null>(null)
const categoryCode = ref('')
const name = ref('')
const description = ref('')
const isActive = ref(true)
const stringValue1 = ref('')
const stringValue2 = ref('')
const stringValue3 = ref('')
const numberValue1 = ref<number | null>(null)
const numberValue2 = ref<number | null>(null)
const numberValue3 = ref<number | null>(null)
const sortOrder = ref<number | null>(null)

watch(
  () => selectedCategory.value,
  (val) => {
    if (!val) return
    categoryId.value = val.id ?? null
    categoryCode.value = val.code ?? ''
  },
  { immediate: true },
)
watch(
  () => props.modelValue,
  (val) => {
    if (!val) return
    categoryCode.value = val.categoryCode ?? ''
    name.value = val.name ?? ''
    description.value = val.description ?? ''
    isActive.value = val.isActive ?? true
    stringValue1.value = val.stringValue1 ?? ''
    stringValue2.value = val.stringValue2 ?? ''
    stringValue3.value = val.stringValue3 ?? ''
    numberValue1.value = val.numberValue1 ?? null
    numberValue2.value = val.numberValue2 ?? null
    numberValue3.value = val.numberValue3 ?? null
    sortOrder.value = val.sortOrder ?? null
  },
  { immediate: true },
)

// Expose form data
const getFormData = (): CommonCodePayload => ({
  categoryCode: categoryCode.value ?? '',
  name: name.value,
  description: description.value,
  isActive: isActive.value,
  stringValue1: stringValue1.value,
  stringValue2: stringValue2.value,
  stringValue3: stringValue3.value,
  numberValue1: numberValue1.value ?? undefined,
  numberValue2: numberValue2.value ?? undefined,
  numberValue3: numberValue3.value ?? undefined,
  sortOrder: sortOrder.value ?? undefined,
})

defineExpose({ getFormData, validate })

onMounted(() => {
  if (!commonCategoryStore.categories.length) {
    commonCategoryStore.getCommonCategories()
  }
  if (selectedCategory.value) {
    categoryId.value = selectedCategory.value.id ?? null
    categoryCode.value = selectedCategory.value.code ?? ''
  }
})

</script>
