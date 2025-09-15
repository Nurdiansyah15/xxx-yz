<template>
  <main>
    <master-tab />

    <page-header
      title="Company Profile"
      subtitle="Fill all company profile information data"
      :actions="[
        {
          label: 'Save',
          icon: 'mdi-content-save',
          color: 'success',
          click: onSave,
          roles: ['super_admin'],
          permission: { module: 'master', action: 'create' },
        },
        {
          label: 'Cancel',
          icon: 'mdi-arrow-left',
          color: 'grey',
        },
      ]"
    />

    <v-row>
      <v-col cols="12">
        <y-card title="Company Profile" class="mt-2">
          <template #content>
            <v-form>
              <y-row>
                <v-col cols="12">
                  <y-row>
                    <y-col cols="1">
                      <v-img
                        cover
                        class="rounded"
                        :src="
                          logoPreview ||
                          'https://cdn.vuetifyjs.com/images/parallax/material.jpg'
                        "
                        width="100"
                        height="60"
                      />
                    </y-col>
                    <y-col cols="5">
                      <!-- <y-file-input
                        v-model="company.company_logo"
                        accept="image/*"
                        label="Company Logo"
                        class="mt-2"
                      /> -->
                      <!-- :multiple="false" -->
                      <v-file-input
                        accept="image/*"
                        label="Company Logo"
                        class="mt-2"
                        @update:model-value="onFileChange"
                      />
                    </y-col>
                  </y-row>
                </v-col>
                <y-col cols="3">
                  <y-input
                    v-model="company.company_name"
                    label="Company Name"
                  />
                </y-col>
                <y-col cols="3">
                  <y-input v-model="company.company_city" label="City" />
                </y-col>
                <y-col cols="3">
                  <y-input v-model="company.company_phone" label="Phone 1" />
                </y-col>
                <y-col cols="3">
                  <y-input v-model="company.company_phone2" label="Phone 2" />
                </y-col>
                <y-col cols="3">
                  <y-input
                    v-model="company.company_email"
                    label="Email"
                    type="email"
                  />
                </y-col>
                <y-col cols="3">
                  <y-input
                    v-model="company.company_npwp"
                    label="NPWP"
                    type="number"
                  />
                </y-col>
                <y-col cols="3">
                  <y-input
                    v-model="company.company_president"
                    label="President Name"
                  />
                </y-col>
                <y-col cols="3">
                  <y-input
                    v-model="company.company_president_mail"
                    label="President Mail"
                  />
                </y-col>
                <y-col cols="3">
                  <y-input v-model="company.company_website" label="Website" />
                </y-col>
                <y-col cols="9">
                  <y-input v-model="company.company_address" label="Address" />
                </y-col>
              </y-row>
            </v-form>
          </template>
        </y-card>
      </v-col>

      <v-col cols="12" class="mt-[-10px]">
        <y-card title="Detail Information">
          <template #content>
            <div
              class="bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-start overflow-hidden border-b dark:border-zinc-500 shadow-sm"
            >
              <div
                class="py-2 px-4 w-auto text-zinc-700 dark:text-zinc-200"
                :class="{
                  'bg-primary hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 dark:text-zinc-200 text-white rounded-l':
                    tabDetail === 'bank',
                  'hover:bg-gray-300 dark:hover:bg-gray-600':
                    tabDetail !== 'bank',
                }"
              >
                <button class="cursor-pointer" @click="tabDetail = 'bank'">
                  Bank
                </button>
              </div>
              <div
                class="py-2 px-4 text-zinc-700 dark:text-zinc-200 w-auto"
                :class="{
                  'bg-primary hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 dark:text-zinc-200 text-white':
                    tabDetail === 'branch',
                  'hover:bg-gray-300 dark:hover:bg-gray-600':
                    tabDetail !== 'branch',
                }"
              >
                <button class="cursor-pointer" @click="tabDetail = 'branch'">
                  Branch
                </button>
              </div>
              <div
                class="py-2 px-4 text-zinc-700 dark:text-zinc-200 w-auto"
                :class="{
                  'bg-primary hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 dark:text-zinc-200 text-white rounded-r':
                    tabDetail === 'ceisa',
                  'hover:bg-gray-300 dark:hover:bg-gray-600':
                    tabDetail !== 'ceisa',
                }"
              >
                <button class="cursor-pointer" @click="tabDetail = 'ceisa'">
                  Ceisa
                </button>
              </div>
            </div>

            <div class="mt-2">
              <template v-if="tabDetail === 'bank'">
                <div
                  class="flex justify-between gap-2 transition-all ease-in-out duration-500"
                >
                  <h5 class="text-base text-zinc-600 dark:text-zinc-300">
                    Bank Information
                  </h5>
                  <v-btn
                    prepend-icon="mdi-bank"
                    density="compact"
                    :color="
                      theme.global.current.value.dark
                        ? 'grey-darken-2'
                        : 'grey-lighten-2'
                    "
                    elevation="0"
                    @click="addBank"
                  >
                    Add Bank
                  </v-btn>
                </div>
                <y-table
                  height="27vh"
                  class="mt-2"
                  :thead="[
                    '#',
                    'Bank Name',
                    'Bank Book Number',
                    'Bank Book Name',
                    'Currency',
                    'Swift Code',
                    'Action',
                  ]"
                >
                  <template #tbody>
                    <template v-if="companyBanks.length > 0">
                      <tr v-for="(b, i) in companyBanks" :key="i">
                        <td>{{ i + 1 }}</td>
                        <td>
                          <y-autocomplete
                            v-model="b.bank_id"
                            :items="listBank"
                            item-title="name"
                            item-value="id"
                            class="my-2"
                          />
                        </td>
                        <td>
                          <y-input v-model="b.company_bank_book_name" />
                        </td>
                        <td>
                          <y-input v-model="b.company_bank_book_no" />
                        </td>
                        <td>
                          <y-autocomplete
                            v-model="b.currency_id"
                            :items="listCurrency"
                            item-title="name"
                            item-value="id"
                          />
                        </td>
                        <td>
                          <y-input v-model="b.company_bank_swift" />
                        </td>
                        <td>
                          <v-btn
                            icon="mdi-close"
                            size="small"
                            elevation="0"
                            @click="removeBank(i)"
                          />
                        </td>
                      </tr>
                    </template>
                    <template v-else>
                      <tr>
                        <td colspan="7" class="text-center">No Data</td>
                      </tr>
                    </template>
                  </template>
                </y-table>
              </template>

              <template v-if="tabDetail === 'branch'">
                <div
                  class="flex justify-between gap-2 transition-all ease-in-out duration-500"
                >
                  <h5 class="text-base text-zinc-600 dark:text-zinc-300">
                    Branch Information
                  </h5>
                  <v-btn
                    prepend-icon="mdi-source-branch-plus"
                    density="compact"
                    :color="
                      theme.global.current.value.dark
                        ? 'grey-darken-2'
                        : 'grey-lighten-2'
                    "
                    elevation="0"
                    @click="addBranch"
                  >
                    Add Branch
                  </v-btn>
                </div>
                <y-table
                  height="27vh"
                  class="mt-2"
                  :thead="[
                    '#',
                    'Branch Name',
                    'Address',
                    'City',
                    'Phone 1',
                    'Phone 2',
                    'Email',
                    'NPWP',
                    'Website',
                    'PIC Name',
                    'PIC Mail',
                    'Workplace',
                    'Action',
                  ]"
                >
                  <template #tbody>
                    <template v-if="companyBranches.length > 0">
                      <template v-for="(b, i) in companyBranches" :key="i">
                        <tr>
                          <td>{{ i + 1 }}</td>
                          <td>
                            <y-input
                              v-model="b.branch_name"
                              class="my-2"
                              :required="true"
                              label="Branch Name"
                            />
                          </td>
                          <td>
                            <y-input
                              v-model="b.branch_address"
                              class="my-2"
                              label="Address"
                            />
                          </td>
                          <td>
                            <y-input
                              v-model="b.branch_city"
                              class="my-2"
                              label="City"
                            />
                          </td>
                          <td>
                            <y-input
                              v-model="b.branch_phone"
                              class="my-2"
                              label="Phone"
                            />
                          </td>
                          <td>
                            <y-input
                              v-model="b.branch_phone2"
                              class="my-2"
                              label="Phone 2"
                            />
                          </td>
                          <td>
                            <y-input
                              v-model="b.branch_email"
                              class="my-2"
                              label="Email"
                            />
                          </td>
                          <td>
                            <y-input
                              v-model="b.branch_npwp"
                              class="my-2"
                              label="NPWP"
                            />
                          </td>
                          <td>
                            <y-input
                              v-model="b.branch_website"
                              class="my-2"
                              label="Website"
                            />
                          </td>
                          <td>
                            <y-input
                              v-model="b.branch_pic_mail"
                              class="my-2"
                              label="PIC Mail"
                            />
                          </td>
                          <td>
                            <y-input
                              v-model="b.branch_pic_name"
                              class="my-2"
                              label="PIC Name"
                            />
                          </td>
                          <td>
                            <dropdown-common-code
                              v-model="workplace"
                              label="Workplace"
                              item-value="id"
                              category-code="WORKPLACE"
                              :rules="workplaceRules"
                            />
                          </td>
                          <td>
                            <v-btn
                              icon="mdi-close"
                              size="small"
                              elevation="0"
                              @click="removeBranch(i)"
                            />
                          </td>
                        </tr>
                      </template>
                    </template>
                    <template v-else>
                      <tr>
                        <td colspan="12" class="text-center">
                          <p>No Data</p>
                        </td>
                      </tr>
                    </template>
                  </template>
                </y-table>
              </template>

              <template v-if="tabDetail === 'ceisa'">
                <div>
                  <h5 class="text-base mb-3 text-zinc-600 dark:text-zinc-300">
                    Ceisa Information
                  </h5>

                  <y-row>
                    <y-col cols="3">
                      <y-input
                        v-model="company.company_ceisa_nib"
                        label="NIB"
                      />
                    </y-col>
                    <y-col cols="3">
                      <y-input
                        v-model="company.company_ceisa_user_name"
                        label="Username"
                      />
                    </y-col>
                    <y-col cols="3">
                      <y-password
                        v-model="company.company_ceisa_password"
                        label="Password"
                      />
                    </y-col>
                    <y-col cols="3">
                      <y-password
                        v-model="company.company_ceisa_api_key"
                        label="API Key"
                      />
                    </y-col>
                    <y-col cols="3">
                      <y-input
                        v-model="company.company_ceisa_prefix"
                        label="Prefix (4 digits)"
                        maxlength="4"
                      />
                    </y-col>
                  </y-row>
                </div>
              </template>
            </div>
          </template>
        </y-card>
      </v-col>
    </v-row>
  </main>
</template>

<script setup lang="ts">
import { useCommonCodeStore } from "~/stores/master/common-code.store";
import { useCompanyStore } from "~/stores/master/company.store";
import type { CommonCode } from "~/types/master/common-code.types";

const { required } = useValidationRules();
const tabDetail = ref<"bank" | "branch" | "ceisa">("bank");
const companyStore = useCompanyStore();
const commonCodeStore = useCommonCodeStore();
const theme = useTheme();
const listCurrency = ref<CommonCode[]>([]);
const listBank = ref<CommonCode[]>([]);
const workplace = ref<CommonCode | null>(null);
const workplaceRules = [required("Workplace")];
const logoPreview = ref<string | null>(null);
const logo = ref<File | null>(null);

const {
  company,
  companyBanks,
  deletedCompanyBankIds,
  companyBranches,
  deletedCompanyBranchIds,
} = storeToRefs(companyStore);

// watch(
//   () => logo.value,
//   (val) => {
//     if (val) {
//       const reader = new FileReader();
//       reader.onload = () => {
//         logoPreview.value = reader.result as string;
//       };
//       reader.readAsDataURL(val);
//     }
//   }
// );
watch(
  () => company.value.company_logo,
  (val) => {
    if (typeof val === "string") {
      logoPreview.value = val;
    }
  },
  { immediate: true }
);

function onFileChange(file: File | File[] | null) {
  if (!file) {
    company.value.company_logo = null;
    logoPreview.value = null;
    return;
  }

  const selectedFile = Array.isArray(file) ? file[0] : file;
  company.value.company_logo = selectedFile;
  logoPreview.value = URL.createObjectURL(selectedFile);
  
}

const onSave = async () => {
  if (companyBanks.value.length > 0) {
    companyBanks.value.forEach(async (b) => {
      // for updated company bank
      if (b.company_bank_id && b.bank_id && b.currency_id) {
        await companyStore.updateCompanyBank(b.company_bank_id, {
          bank_id: b.bank_id,
          company_bank_book_name: b.company_bank_book_name,
          company_bank_book_no: b.company_bank_book_no,
          company_bank_swift: b.company_bank_swift,
          currency_id: b.currency_id,
          is_company_bank_active: true,
        });
      }

      // for new company bank
      if (!b.company_bank_id && b.bank_id && b.currency_id) {
        await companyStore.saveCompanyBank({
          bank_id: b?.bank_id || 0,
          company_bank_book_name: b.company_bank_book_name,
          company_bank_book_no: b.company_bank_book_no,
          company_bank_swift: b.company_bank_swift,
          currency_id: b?.currency_id || 0,
          is_company_bank_active: true,
        });
      }
    });
  }

  if (companyBranches.value.length > 0) {
    companyBranches.value.forEach(async (b) => {
      if (b.branch_id) {
        await companyStore.updateCompanyBranch(b.branch_id, {
          branch_id: b.branch_id,
          branch_address: b.branch_address,
          branch_city: b.branch_city,
          branch_email: b.branch_email,
          branch_name: b.branch_name,
          branch_npwp: b.branch_npwp,
          branch_phone: b.branch_phone,
          branch_website: b.branch_website,
          branch_phone2: b.branch_phone2,
          branch_pic_mail: b.branch_pic_mail,
          branch_pic_name: b.branch_pic_name,
          branch_pic_phone: b.branch_pic_phone,
          is_branch_active: true,
          work_place_id: b.work_place_id,
        });
      }

      if (!b.branch_id) {
        await companyStore.saveCompanyBranch({
          branch_id: null,
          branch_address: b.branch_address,
          branch_city: b.branch_city,
          branch_email: b.branch_email,
          branch_name: b.branch_name,
          branch_npwp: b.branch_npwp,
          branch_phone: b.branch_phone,
          branch_phone2: b.branch_phone2,
          branch_pic_mail: b.branch_pic_mail,
          branch_pic_name: b.branch_pic_name,
          branch_pic_phone: b.branch_pic_phone,
          branch_website: b.branch_website,
          is_branch_active: true,
          work_place_id: b.work_place_id,
        });
      }
    });
  }

  if (deletedCompanyBankIds.value.length > 0) {
    deletedCompanyBankIds.value.forEach(
      async (id) => await companyStore.deleteCompanyBank(id)
    );
  }

  if (deletedCompanyBranchIds.value.length > 0) {
    deletedCompanyBranchIds.value.forEach(
      async (id) => await companyStore.deleteCompanyBranch(id)
    );
  }

  // if (logo.value) {
  //   company.value.company_logo = logo.value;
  // } else {
  //   company.value.company_logo = null;
  // }

  await companyStore.updateCompany();

  await nextTick();

  logo.value = null;
  companyBanks.value = [];
  companyBranches.value = [];
  deletedCompanyBankIds.value = [];

  await Promise.all([
    companyStore.getCompany(),
    companyStore.getCompanyBank(),
    companyStore.getCompanyBranch(),
  ]);

  await nextTick();

  setPreviewImage();
};

const setPreviewImage = () => {
  if (company.value?.company_logo) {
    const logo = company.value.company_logo;

    if (typeof logo === "string") {
      logoPreview.value = logo;
    } else if (logo instanceof File) {
      logoPreview.value = URL.createObjectURL(logo);
    }
  } else {
    logoPreview.value =
      "https://cdn.vuetifyjs.com/images/parallax/material.jpg";
  }
};

const addBank = () => {
  companyBanks.value.push({
    company_bank_id: null,
    company_id: company.value.company_id,
    bank_id: null,
    company_bank_book_no: "",
    company_bank_book_name: "",
    currency_id: null,
    company_bank_swift: "",
    is_company_bank_active: true,
  });
};

const addBranch = () => {
  companyBranches.value.push({
    branch_id: null,
    branch_address: "",
    branch_city: "",
    branch_email: "",
    branch_name: "",
    branch_npwp: "",
    branch_phone: "",
    branch_phone2: "",
    branch_pic_mail: "",
    branch_pic_name: "",
    branch_pic_phone: "",
    branch_website: "",
    is_branch_active: true,
    work_place_id: null,
  });
};

const removeBank = (i: number) => {
  if (companyBanks.value[i]?.company_bank_id) {
    deletedCompanyBankIds.value.push(companyBanks.value[i].company_bank_id);
  }

  companyBanks.value.splice(i, 1);
};

const removeBranch = (i: number) => {
  if (companyBranches.value[i]?.branch_id) {
    deletedCompanyBankIds.value.push(companyBranches.value[i].branch_id);
  }

  companyBranches.value.splice(i, 1);
};

// function onCancel() {
//   console.log('cancel')
// }

onMounted(async () => {
  companyBanks.value = [];
  companyBranches.value = [];
  deletedCompanyBankIds.value = [];

  await Promise.all([
    companyStore.getCompany(),
    companyStore.getCompanyBank(),
    companyStore.getCompanyBranch(),
  ]);

  commonCodeStore.filter.common_category_code = "CURRENCY";
  await commonCodeStore.getCommonCodes();
  listCurrency.value = commonCodeStore.codes;

  commonCodeStore.filter.common_category_code = "BANK";
  await commonCodeStore.getCommonCodes();
  listBank.value = commonCodeStore.codes;

  await nextTick();

  setPreviewImage();
});
</script>
