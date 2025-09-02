<template>
  <v-autocomplete
    ref="autocompleteRef"
    v-model="internalValue"
    :items="items"
    :item-title="itemTitle"
    :item-value="itemValue"
    :loading="loading"
    clearable
    variant="outlined"
    density="compact"
    :label="computedLabel"
    :placeholder="computedPlaceholder"
    :return-object="returnObject"
    :menu-props="{ maxHeight: '400px', style: 'overflow-y:auto' }"
    :rules="rules"
    @click:clear="clearFilters"
    @update:search="(val) => (searchQuery = (val ?? '').toString())"
  >
    <template #append-item>
      <!-- Infinite scroll trigger -->
      <div
        v-if="page < totalPages"
        v-intersect="handleScroll"
        style="display: flex; justify-content: center; padding: 8px"
      >
        <v-progress-circular v-if="loadingMore" color="primary" indeterminate />
      </div>
    </template>
  </v-autocomplete>
</template>

<script setup lang="ts">
interface ApiResponse<T> {
  status: string;
  status_code: number;
  message: string;
  data: T[];
  meta: {
    current_page: number;
    per_page: number;
    total: number;
    total_pages: number;
  };
}

interface Item {
  [key: string]: unknown;
}

interface Props {
  endpoint: string;
  label?: string;
  placeholder?: string;
  itemTitle?: string;
  itemValue?: string;
  required?: boolean;
  rules?: (string | ((v: unknown) => boolean | string))[];
  returnObject?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  label: "Select",
  itemTitle: "name",
  itemValue: "id",
  returnObject: false,
  rules: () => [],
});

const api = useApi();
const toast = useToast();

// State
const internalValue = ref<Record<string, unknown>>();
const items = ref<Record<string, unknown>[]>([]);
const loading = ref(false);
const loadingMore = ref(false);
const limit = ref(10);
const page = ref(1);
const totalPages = ref(1);
const searchQuery = ref("");
let debounceTimer: ReturnType<typeof setTimeout> | null = null;

// Fetch data
const fetchData = async (reset = false) => {
  if (!reset && page.value > totalPages.value) return;

  if (reset) {
    loading.value = true;
    loadingMore.value = false;
  } else {
    loadingMore.value = true;
  }

  await api
    .get<ApiResponse<Item>>(
      props.endpoint,
      cleanFilter({
        page: page.value,
        limit: limit.value,
        // search: searchQuery.value || null,
      })
    )
    .then((res) => {
      totalPages.value = res.meta?.total_pages ?? 1;
      const newData = res.data;

      if (internalValue.value) {
        const selectedId = props.returnObject
          ? internalValue.value?.[props.itemValue]
          : internalValue.value;

        const alreadyInList = newData.some(
          (item: Item) => item[props.itemValue] === selectedId
        );

        if (!alreadyInList) {
          const selectedObj = props.returnObject
            ? internalValue.value
            : items.value.find(
                (item: Item) => item[props.itemValue] === selectedId
              );

          if (selectedObj) {
            newData.unshift(selectedObj);
          }
        }
      }

      const merged = reset ? newData : [...items.value, ...newData];
      const seen = new Set();
      items.value = merged.filter((item: Item) => {
        const id = item[props.itemValue];
        if (seen.has(id)) return false;
        seen.add(id);
        return true;
      });
    })
    .catch((err) =>
      toast.error(
        "Error",
        err?.message || err?.response?.data?.message || "Something went wrong"
      )
    )
    .finally(() => {
      loading.value = false;
      loadingMore.value = false;
    });
};

// Infinite scroll handler
const handleScroll = (
  _entries: IntersectionObserverEntry[],
  _observer: IntersectionObserver,
  isIntersecting: boolean
) => {
  if (isIntersecting && page.value < totalPages.value && !loadingMore.value) {
    page.value++;
    fetchData();
  }
};

// Clear input
const clearFilters = () => {
  page.value = 1;
  searchQuery.value = "";
  items.value = [];
  fetchData(true);
};

// Required label asterisk
const isRequired = computed(
  () =>
    !!props.required || (Array.isArray(props.rules) && props.rules.length > 0)
);

const addAsterisk = (text?: string) => {
  if (!text) return text;
  return isRequired.value && !text.trim().startsWith("*") ? `*${text}` : text;
};

const computedLabel = computed(() => addAsterisk(props.label));
const computedPlaceholder = computed(() =>
  addAsterisk(props.placeholder || props.label || "")
);

// Watch search with debounce
watch(searchQuery, () => {
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    page.value = 1;
    fetchData(true);
  }, 300);
});

// Refetch on endpoint change
watch(
  () => props.endpoint,
  () => {
    page.value = 1;
    items.value = [];
    fetchData(true);
  }
);

// Initial load
onMounted(() => {
  fetchData(true);
});
</script>
