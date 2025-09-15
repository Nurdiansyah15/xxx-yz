<script setup lang="ts">
import { VForm } from "vuetify/components";
import { useWorkInProgressStore } from "~/stores/production/work-in-progress.store";
import type {
  WipDetailResponse,
  WipProcessDto,
  AllWipProcessesResponse,
} from "~/types/work-in-progress.types";

const route = useRoute();
const id = Number(route.params?.id || 0);
const workInProgressStore = useWorkInProgressStore();
const { wip, wipProcesses, loading, payloadWipProcess } =
  storeToRefs(workInProgressStore);
const { required } = useValidationRules();
const toast = useToast();
const formValid = ref(false);
const formRef = ref<InstanceType<typeof VForm>>();

const thead = [
  "#",
  "Customer Style",
  {
    text: "Product Information",
    children: ["Product Code", "Product Name", "Unit"],
  },
  "Print Info",
  "Plastic Masa",
  {
    text: "Specification",
    children: [
      "Thick",
      "Width",
      "Gusset",
      "Length",
      "Flap",
      "Under Gusset",
      "Tape",
      "Sheet/Double",
      "Print",
    ],
  },
  "Con/KG",
  "Qty Order",
  "Action",
];

const wipProcessHeaders = [
  "#",
  "WIP Process Date",
  "Production Type",
  "Product Code",
  "Product Name",
  "Product Unit",
  "Qty",
  "Action",
];

const addWipProcess = (data: WipDetailResponse) => {
  wipProcesses.value.data.push({
    is_edit: true,
    process_type: null,
    wip_process_date: null,
    process_type_id: null,
    so_detail_id: data.so_detail_id,
    so_detail_product_code: data.product_code,
    so_detail_product_name: data.product_name,
    so_detail_unit: data.unit_name,
    wip_detail_id: data.wip_detail_id,
    wip_id: data.wip_id,
    wip_qty: 0,
    wip_process_id: 0,
  });
};

const handleEditButton = async (
  index: number,
  data: AllWipProcessesResponse
) => {
  wipProcesses.value.data[index].is_edit = true;
};

const handleCancleButton = async (
  index: number,
  data: AllWipProcessesResponse
) => {
  await workInProgressStore.getWipProcessesByWipId(data.wip_id ?? 0);
  wipProcesses.value.data[index].is_edit = false;
};

const saveWipProcess = async (index: number, data: AllWipProcessesResponse) => {
  if (data.wip_qty <= 0) {
    toast.error("Error", "Quantity must be greater than 0");
    return;
  }
  if (!data.process_type_id) {
    toast.error("Error", "Process type is required");
    return;
  }
  if (!data.wip_process_date) {
    toast.error("Error", "Process date is required");
    return;
  }
  if (data.wip_process_id && data.wip_process_id > 0) {
    const payload: WipProcessDto = {
      process_type_id: data.process_type_id ?? 0,
      wip_detail_id: data.wip_detail_id ?? 0,
      wip_id: data.wip_id ?? 0,
      wip_process_date: data.wip_process_date ?? "",
      wip_qty: data.wip_qty,
    };

    loading.value = true;
    try {
      const res = await workInProgressStore.updateWipProcess(
        data.wip_process_id,
        payload
      );
      toast.success(
        "Success",
        res?.message || "Wip process updated successfully"
      );
    } catch (err: any) {
      toast.error(
        "Error",
        err?.message || err?.response?.data?.message || "Something went wrong"
      );
      return;
    } finally {
      loading.value = false;
    }
  } else {
    const payload: WipProcessDto = {
      process_type_id: data.process_type_id ?? 0,
      wip_detail_id: data.wip_detail_id ?? 0,
      wip_id: data.wip_id ?? 0,
      wip_process_date: data.wip_process_date ?? "",
      wip_qty: data.wip_qty,
    };

    loading.value = true;
    try {
      const res = await workInProgressStore.saveWipProcess(payload);
      toast.success(
        "Success",
        res?.message || "Wip process created successfully"
      );

      await workInProgressStore.getWipById(payload.wip_id);
    } catch (err: any) {
      toast.error(
        "Error",
        err?.message || err?.response?.data?.message || "Something went wrong"
      );
      return;
    } finally {
      loading.value = false;
    }
  }

  wipProcesses.value.data[index].is_edit = false;
  return;
};

const deleteWipProcess = (index: number, data: AllWipProcessesResponse) => {
  if (data.wip_process_id && data.wip_process_id > 0) {
    workInProgressStore.deleteWipProcess(
      data.wip_id ?? 0,
      data.wip_process_id ?? 0
    );
    return;
  }

  wipProcesses.value.data.splice(index, 1);
};

onMounted(async () => {
  await workInProgressStore.getWipById(id);
  await workInProgressStore.getAllWipProcesses(id);
});
</script>
<template>
  <main>
    <page-header
      title="Work In Progress Detail"
      subtitle="Manage your work in progress"
      :actions="[
        {
          label: 'View List',
          icon: 'mdi-view-list',
          color: 'secondary',
          to: '/production/work-in-progress',
        },
      ]"
    />
    <v-row>
      <v-col cols="12">
        <y-card title="Work In Progress Header">
          <template #content>
            <y-row>
              <y-col cols="2" class="mt-[-12px] pr-3">
                <p class="text-zinc-700 dark:text-zinc-200 mb-2">
                  WIP Information
                </p>
                <y-input
                  v-model="wip.wip_number"
                  readonly
                  :clearable="false"
                  label="WIP Number"
                />
              </y-col>
              <y-col cols="2" class="mt-[-12px] pr-3">
                <y-input
                  v-model="wip.worksheet_date"
                  label="Worksheet Date"
                  readonly
                  :clearable="false"
                  class="mt-7"
                />
              </y-col>
              <y-col cols="2" class="mt-[-12px] pr-3">
                <p class="text-zinc-700 dark:text-zinc-200 mb-2">
                  Customer Information
                </p>
                <infinite-autocomplete
                  v-model="wip.so_customer_id"
                  endpoint="/api/v1/master/customers"
                  :return-object="false"
                  label="Customer Name"
                  item-title="customer_name"
                  item-value="customer_id"
                  :clearable="false"
                  readonly
                />
              </y-col>
              <y-col cols="2" class="mt-[-12px] pr-3">
                <infinite-autocomplete
                  v-model="wip.so_brand_id"
                  endpoint="/api/v1/master/customers"
                  :return-object="false"
                  label="Brand Name"
                  item-title="customer_name"
                  item-value="customer_id"
                  class="mt-7"
                  :clearable="false"
                  readonly
                />
              </y-col>
              <y-col cols="2" class="mt-[-12px] pr-3">
                <y-input
                  v-model="wip.so_customer_po_number"
                  readonly
                  :clearable="false"
                  class="mt-7"
                  label="Customer PO Number"
                />
              </y-col>
              <y-col cols="2" class="mt-[-12px] pr-3">
                <p class="text-zinc-700 dark:text-zinc-200 mb-2">
                  Work Place Information
                </p>
                <infinite-autocomplete
                  v-model="wip.so_work_place_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=WORKPLACE"
                  :return-object="false"
                  label="Workplace"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  :clearable="false"
                  readonly
                />
              </y-col>
              <y-col cols="2" class="mt-[-12px] pr-3">
                <p class="text-zinc-700 dark:text-zinc-200 mb-2">
                  Order Information
                </p>
                <y-input
                  v-model="wip.so_order_date"
                  label="Order Date"
                  readonly
                  :clearable="false"
                />
              </y-col>
              <y-col cols="2" class="mt-[-12px] pr-3">
                <y-input
                  v-model="wip.so_delivery_date"
                  label="Delivery Date"
                  readonly
                  class="mt-7"
                  :clearable="false"
                />
              </y-col>
              <y-col cols="2" class="mt-[-12px] pr-3">
                <infinite-autocomplete
                  v-model="wip.so_order_type_id"
                  endpoint="/api/v1/master/common-codes?common_category_code=ORDERTYPE"
                  :return-object="false"
                  label="Order Type"
                  item-title="common_code_name"
                  item-value="common_code_id"
                  :clearable="false"
                  readonly
                  class="mt-7"
                />
              </y-col>
              <y-col cols="2" class="mt-[-12px] pr-3">
                <p class="text-zinc-700 dark:text-zinc-200 mb-2">
                  Schedule Information
                </p>
                <y-input
                  v-model="wip.worksheet_schedule_from"
                  label="Order Date"
                  readonly
                  :clearable="false"
                />
              </y-col>
              <y-col cols="2" class="mt-[-12px] pr-3">
                <y-input
                  v-model="wip.worksheet_schedule_to"
                  label="Order Date"
                  readonly
                  class="mt-7"
                  :clearable="false"
                />
              </y-col>
            </y-row>
          </template>
        </y-card>
      </v-col>
      <v-col cols="12">
        <y-card title="Product Information">
          <template #content>
            <y-table
              :thead="thead"
              style="min-height: 150px"
              class="mb-[-10px]"
            >
              <template #tbody>
                <template v-if="wip.wip_details.length > 0">
                  <tr v-for="(d, i) in wip.wip_details" :key="i">
                    <td class="whitespace-nowrap">
                      {{ i + 1 }}
                    </td>
                    <td class="whitespace-nowrap">
                      <y-input
                        v-model="d.so_detail_buyer_style"
                        width="200"
                        :hide-details="true"
                        :clearable="false"
                        readonly
                        class="my-1"
                      />
                    </td>
                    <td>
                      <y-input
                        width="140"
                        v-model="d.product_code"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td>
                      <y-input
                        width="140"
                        v-model="d.product_name"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td>
                      <y-input
                        width="140"
                        v-model="d.unit_name"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td width="140">
                      <y-input
                        v-model="d.so_detail_print_info"
                        width="140"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td class="whitespace-nowrap">
                      <y-input
                        width="140"
                        v-model="d.so_detail_plastic"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td width="120">
                      <y-currency
                        v-model="d.so_detail_thick"
                        width="120"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        readonly
                        :precision="3"
                      />
                    </td>
                    <td width="120">
                      <y-currency
                        v-model="d.so_detail_width"
                        width="120"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td width="120">
                      <y-currency
                        v-model="d.so_detail_gusset"
                        width="120"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td width="120">
                      <y-currency
                        v-model="d.so_detail_length"
                        width="120"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td width="120">
                      <y-currency
                        v-model="d.so_detail_flap"
                        width="120"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td width="120">
                      <y-currency
                        v-model="d.so_detail_under_gusset"
                        width="120"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td width="120">
                      <v-chip
                        density="compact"
                        size="small"
                        :color="d.so_detail_seal_tape ? 'green' : 'red'"
                        dark
                        small
                      >
                        {{ d.so_detail_seal_tape ? "Yes" : "No" }}
                      </v-chip>
                    </td>
                    <td width="120">
                      <v-chip
                        density="compact"
                        size="small"
                        :color="d.so_detail_double_sheet ? 'green' : 'red'"
                        dark
                        small
                      >
                        {{ d.so_detail_double_sheet ? "Yes" : "No" }}
                      </v-chip>
                    </td>
                    <td width="120">
                      <y-currency
                        v-model="d.so_detail_print"
                        width="120"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td width="120">
                      <y-currency
                        v-model="d.so_detail_con_kg"
                        width="120"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td width="120">
                      <y-currency
                        v-model="d.so_detail_qty"
                        width="120"
                        class="my-1"
                        :hide-details="true"
                        :clearable="false"
                        readonly
                      />
                    </td>
                    <td class="whitespace-nowrap">
                      <div class="flex justify-between gap-3">
                        <v-btn
                          icon="mdi-plus-box"
                          density="compact"
                          elevation="0"
                          @click="addWipProcess(d)"
                        />
                      </div>
                    </td>
                  </tr>
                </template>
                <template v-else>
                  <tr>
                    <td colspan="32" class="text-center">No Data.</td>
                  </tr>
                </template>
              </template>
            </y-table>
          </template>
        </y-card>
      </v-col>
      <v-col cols="12">
        <y-card title="WIP Process History">
          <template #content>
            <y-table
              :thead="wipProcessHeaders"
              style="min-height: 150px"
              class="mb-[-10px]"
            >
              <template #tbody>
                <template v-if="wipProcesses.data.length > 0">
                  <tr v-for="(d, i) in wipProcesses.data" :key="i">
                    <td class="whitespace-nowrap">
                      {{ i + 1 }}
                    </td>
                    <td>
                      <y-input
                        label="Product Code"
                        v-model="d.so_detail_product_code"
                        :clearable="false"
                        disabled
                      />
                    </td>
                    <td>
                      <y-input
                        label="Product Name"
                        v-model="d.so_detail_product_name"
                        :clearable="false"
                        disabled
                      />
                    </td>
                    <td>
                      <y-input
                        label="Product Unit"
                        v-model="d.so_detail_unit"
                        :clearable="false"
                        disabled
                      />
                    </td>
                    <td>
                      <y-date-picker
                        v-model="d.wip_process_date"
                        label="Process Date"
                        :disabled="!d.is_edit"
                      />
                    </td>
                    <td>
                      <infinite-autocomplete
                        v-model="d.process_type_id"
                        endpoint="/api/v1/master/common-codes?common_category_code=WIPPROCESS"
                        label="Process Type"
                        class="mt-3"
                        item-title="common_code_name"
                        item-value="common_code_id"
                        :disabled="!d.is_edit"
                      />
                    </td>
                    <td>
                      <y-currency
                        v-model="d.wip_qty"
                        class="my-1"
                        :hide-details="true"
                        :disabled="!d.is_edit"
                        :precision="3"
                      />
                    </td>

                    <td class="whitespace-nowrap" width="160">
                      <div class="flex gap-3">
                        <!-- cancle button -->
                        <v-btn
                          v-if="d.is_edit"
                          icon="mdi-close"
                          density="compact"
                          elevation="0"
                          @click="handleCancleButton(i, d)"
                        />
                        <v-btn
                          v-if="d.is_edit"
                          icon="mdi-content-save"
                          density="compact"
                          elevation="0"
                          @click="saveWipProcess(i, d)"
                        />
                        <v-btn
                          v-else
                          icon="mdi-pencil"
                          density="compact"
                          elevation="0"
                          @click="handleEditButton(i, d)"
                        />
                        <v-btn
                          icon="mdi-trash-can"
                          density="compact"
                          elevation="0"
                          :disabled="d.is_edit"
                          @click="deleteWipProcess(i, d)"
                        />
                      </div>
                    </td>
                  </tr>
                </template>
                <template v-else>
                  <tr>
                    <td colspan="32" class="text-center">No Data.</td>
                  </tr>
                </template>
              </template>
            </y-table>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>
