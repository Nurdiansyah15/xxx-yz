<script lang="ts" setup>
import { useWorksheetStore } from "~/stores/production/worksheet.store";
import { VForm } from "vuetify/components";

const theme = useTheme();

const route = useRoute();
const id = Number(route.params?.id || 0);
const worksheetStore = useWorksheetStore();
const { payload, loading } = storeToRefs(worksheetStore);
const toast = useToast();
const { required } = useValidationRules();

const scheduleFormRef = ref<VForm>();
const updateFormRef = ref<VForm>();

const scheduleFormValid = ref(false);
const updateFormValid = ref(false);

const headers = [
  "#",
  "Buyer Style",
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
      "Print",
    ],
  },
  "Con / Kg",
  "Qty Order",
  "Qty Con / Kg",
  "Loss ( % )",
  "Need Con / Kg",
  "Attachment",
  "Remark",
  "Action",
];

const onUpdateSchedule = async () => {
  const valid = await scheduleFormRef.value?.validate();

  if (!valid) {
    toast.error("Validation", "Please fill all required fields");
    return;
  }

  await worksheetStore.updateSchedule(id);
};

const onUpdate = async () => {
  const valid = await updateFormRef.value?.validate();

  if (!valid) {
    toast.error("Validation", "Please fill all required fields");
    return;
  }

  if (payload.value.worksheet_details.length == 0) {
    toast.error("Validation", "Please add at least one product");
    return;
  }

  await worksheetStore.update(id);
};
</script>

<template>
  <v-form ref="scheduleFormRef" v-model="scheduleFormValid">
    <y-card
      title="Schedule Information"
      class="mb-6"
      :actions="[
        {
          label: 'Schedule',
          icon: 'mdi-calendar',
          color: 'success',
          click: onUpdateSchedule,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
          disabled: !scheduleFormValid,
          loading: loading,
          type: 'submit',
        },
        {
          label: 'Cancel Production',
          icon: 'mdi-cancel',
          color: 'red',
          // click: onSave,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
          // disabled: !formValid,
          // loading: loading,
          type: 'submit',
        },
      ]"
    >
      <template #content>
        <v-row dense>
          <v-col cols="2">
            <y-date-picker
              v-model="payload.worksheet_schedule_from"
              :required="true"
              :rules="[required('Schedule Start Date')]"
              label="Schedule Start Date"
            />
          </v-col>
          <v-col cols="2">
            <y-date-picker
              v-model="payload.worksheet_schedule_to"
              :required="true"
              :rules="[required('Schedule End Date')]"
              label="Schedule End Date"
            />
          </v-col>
        </v-row>
      </template>
    </y-card>
  </v-form>

  <v-form ref="updateFormRef" v-model="updateFormValid">
    <y-card
      title="WorkSheet Information"
      class="mb-6"
      :actions="[
        {
          label: 'Update',
          icon: 'mdi-content-save',
          color: 'success',
          click: onUpdate,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
          disabled: !updateFormValid,
          loading: loading,
          type: 'submit',
        },
        {
          label: 'Clear',
          color: 'grey',
          icon: 'mdi-refresh',
          click: () => {
            worksheetStore.clearUpdatePayload(id);
          },
        },
      ]"
    >
      <template #content>
        <v-row dense>
          <v-col cols="2">
            <infinite-autocomplete
              endpoint="/api/v1/master/common-codes?common_category_code=WORKSHEETSTATUS"
              v-model="payload.status_id"
              label="Status"
              readonly
              :clearable="false"
              item-title="common_code_name"
              item-value="common_code_id"
            />
          </v-col>
          <v-col cols="2">
            <y-input
              v-model="payload.sales_order.buyer.customer_name"
              readonly
              :clearable="false"
              label="Customer Name"
            />
          </v-col>
          <v-col cols="2">
            <y-input
              readonly
              :clearable="false"
              v-model="payload.sales_order.brand.customer_name"
              label="Brand Name"
            />
          </v-col>
          <v-col cols="2">
            <y-input
              :clearable="false"
              readonly
              v-model="payload.sales_order.sales_order_customer_po_number"
              label="Customer PO No."
            />
          </v-col>
          <v-col cols="2">
            <y-date-picker
              :clearable="false"
              readonly
              v-model="payload.sales_order.sales_order_date"
              label="Order Date"
            />
          </v-col>
          <v-col cols="2">
            <y-date-picker
              :clearable="false"
              readonly
              v-model="payload.sales_order.sales_order_delivery_date"
              label="Delivery Date"
            />
          </v-col>
          <v-col cols="2">
            <infinite-autocomplete
              v-model="payload.sales_order.order_type_id"
              endpoint="/api/v1/master/common-codes?common_category_code=ORDERTYPE"
              label="Order Type"
              item-title="common_code_name"
              item-value="common_code_id"
              class="mb-[-12px]"
              :clearable="false"
              readonly
            />
          </v-col>
          <v-col cols="2">
            <y-input
              v-model="payload.worksheet_number"
              label="WO No."
              readonly
              :clearable="false"
            />
          </v-col>
          <v-col cols="2">
            <y-date-picker
              v-model="payload.worksheet_date"
              label="WO Date"
              readonly
              :clearable="false"
            />
          </v-col>
          <v-col cols="2">
            <dropdown-common-code
              v-model="payload.sales_order.work_place_id"
              label="Workplace"
              category-code="WORKPLACE"
              readonly
              :clearable="false"
            />
          </v-col>
          <v-col cols="2">
            <y-input
              v-model="payload.worksheet_machine_number"
              label="Machine No."
            />
          </v-col>
          <v-col cols="2">
            <y-input v-model="payload.worksheet_shift" label="Shift" />
          </v-col>
        </v-row>
      </template>
    </y-card>
  </v-form>

  <y-card title="Product Information">
    <template #content>
      <y-row>
        <y-col cols="12">
          <y-table
            :thead="headers"
            style="min-height: 200px; max-height: 60vh; height: auto"
          >
            <template #tbody>
              <template v-if="payload.worksheet_details.length > 0">
                <tr v-for="(d, i) in payload.worksheet_details" :key="i">
                  <td class="whitespace-nowrap">
                    {{ i + 1 }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_buyer_style }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.product.product_code }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.product.product_name }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.product.product_unit }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_print_info }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_plastic }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_thick }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_width }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_gusset }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_length }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_flap }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_under_gusset }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_seal_tape ? "YES" : "NO" }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_print }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_con_kg }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_qty }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{
                      (d.so_detail?.so_detail_qty ?? 0) *
                      (d.so_detail?.so_detail_con_kg ?? 0)
                    }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ "-" }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{
                      (d.so_detail?.so_detail_con_kg ?? 0) *
                      (d.so_detail?.so_detail_qty ?? 0)
                    }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_attachment }}
                  </td>
                  <td class="whitespace-nowrap">
                    {{ d.so_detail?.so_detail_remark }}
                  </td>
                  <td class="whitespace-nowrap">
                    <div class="flex justify-between gap-3">
                      <v-btn icon="mdi-close" density="compact" elevation="0" />
                      <v-btn
                        icon="mdi-content-copy"
                        density="compact"
                        elevation="0"
                        :disabled="!!d.so_detail_id"
                      />
                      <v-btn
                        icon="mdi-pencil"
                        density="compact"
                        elevation="0"
                        :disabled="!!d.so_detail_id"
                      />
                    </div>
                  </td>
                </tr>
              </template>
              <template v-else>
                <tr>
                  <td colspan="12" class="text-center">No Data</td>
                </tr>
              </template>
            </template>
          </y-table>
        </y-col>
      </y-row>
      <!-- <v-data-table-server
        class="mb-2 border border-zinc-300"
        density="compact"
        sticky
        :header-props="{
          class:
            'bg-primary text-white whitespace-nowrap border border-zinc-30 h-12',
        }"
        :row-props="{
          class: 'whitespace-nowrap border-b border-zinc-200',
        }"
        :cell-props="{
          class: 'border-x border-zinc-200 px-2 py-2',
        }"
        fixed-header
        :headers="headers"
        :items="payload.worksheet_details"
      >
        <template #[`item.plastic_type`]="{ item }">
        </template>
      </v-data-table-server> -->
    </template>
  </y-card>
</template>
