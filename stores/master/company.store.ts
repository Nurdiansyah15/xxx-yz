import type {
  CompanyBankPayload,
  CompanyBranch,
  CompanyBranchPayload,
  RawCompany,
  RawCompanyBank,
} from "~/types/master/company.types";
import type { ApiResponse } from "~/types";

export const useCompanyStore = defineStore("company", () => {
  const endpoint = "/api/v1/master/company";
  const company = ref<RawCompany>({
    company_id: 0,
    company_name: "",
    company_address: null,
    company_city: null,
    company_phone: "",
    company_phone2: "",
    company_email: null,
    company_npwp: null,
    company_website: null,
    company_president: null,
    company_president_mail: null,
    company_logo: null,
    is_company_active: true,
    company_ceisa_nib: null,
    company_ceisa_user_name: null,
    company_ceisa_password: null,
    company_ceisa_api_key: null,
    company_ceisa_prefix: null,
    created_at: "",
    updated_at: "",
  });
  const companyBanks = ref<RawCompanyBank[]>([]);
  const companyBranches = ref<CompanyBranch[]>([]);
  const toast = useToast();
  const api = useApi();
  const loading = ref(false);
  const deletedCompanyBankIds = ref<number[]>([]);
  const deletedCompanyBranchIds = ref<number[]>([]);

  const getCompany = async (): Promise<void> => {
    loading.value = true;

    await api
      .get<ApiResponse<RawCompany>>(endpoint)
      .then((res) => (company.value = res.data))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getCompanyBank = async (): Promise<void> => {
    loading.value = true;

    await api
      .get<ApiResponse<RawCompanyBank[]>>(endpoint + "/banks")
      .then((res) => (companyBanks.value = res.data))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const updateCompany = async (): Promise<void> => {
    loading.value = true;
    

    if (company.value) {
      await api
        .put<ApiResponse<RawCompany>, RawCompany>(endpoint, {
          data: company.value,
          isMultipart: true,
        })
        .then((res) =>
          toast.success(
            "Success",
            res?.message || "Company updated successfully"
          )
        )
        .catch((err) =>
          toast.error(
            "Error",
            err?.message ||
              err?.response?.data?.message ||
              "Something went wrong"
          )
        )
        .finally(() => (loading.value = false));
    }
  };

  const updateCompanyBank = async (
    id: number,
    payload: CompanyBankPayload
  ): Promise<void> => {
    loading.value = true;

    await api
      .put<ApiResponse<null>, CompanyBankPayload>(`${endpoint}/banks/${id}`, {
        data: payload,
      })
      .then(() => toast.success("Success", "Company bank updated successfully"))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const saveCompanyBank = async (
    payload: CompanyBankPayload
  ): Promise<void> => {
    loading.value = true;

    await api
      .post<ApiResponse<null>, CompanyBankPayload>(`${endpoint}/banks`, {
        data: payload,
      })
      .then((res) =>
        toast.success(
          "Success",
          res?.message || "Company bank created successfully"
        )
      )
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const deleteCompanyBank = async (id: number): Promise<void> => {
    loading.value = true;

    await api
      .del<ApiResponse<null>>(`${endpoint}/banks/${id}`)
      .then((res) =>
        toast.success(
          "Success",
          res?.message || "Company bank deleted successfully"
        )
      )
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getCompanyBranch = async (): Promise<void> => {
    loading.value = true;

    await api
      .get<ApiResponse<CompanyBranch[]>>(endpoint + "/branches")
      .then((res) => (companyBranches.value = res.data))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const updateCompanyBranch = async (
    id: number,
    payload: CompanyBranchPayload
  ): Promise<void> => {
    loading.value = true;

    await api
      .put<ApiResponse<null>, CompanyBranchPayload>(
        `${endpoint}/branches/${id}`,
        { data: payload }
      )
      .then((res) =>
        toast.success(
          "Success",
          res?.message || "Company branch updated successfully"
        )
      )
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const saveCompanyBranch = async (
    payload: CompanyBranchPayload
  ): Promise<void> => {
    loading.value = true;

    await api
      .post<ApiResponse<null>, CompanyBranchPayload>(`${endpoint}/branches`, {
        data: payload,
      })
      .then((res) =>
        toast.success(
          "Success",
          res?.message || "Company branch created successfully"
        )
      )
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const deleteCompanyBranch = async (id: number): Promise<void> => {
    loading.value = true;

    await api
      .del<ApiResponse<null>>(`${endpoint}/branches/${id}`)
      .then((res) =>
        toast.success(
          "Success",
          res?.message || "Company branch deleted successfully"
        )
      )
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  return {
    company,
    loading,
    companyBanks,
    companyBranches,
    deletedCompanyBankIds,
    deletedCompanyBranchIds,
    getCompany,
    updateCompany,
    getCompanyBank,
    updateCompanyBank,
    saveCompanyBank,
    deleteCompanyBank,
    updateCompanyBranch,
    saveCompanyBranch,
    deleteCompanyBranch,
    getCompanyBranch,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useCompanyStore, import.meta.hot));
}
