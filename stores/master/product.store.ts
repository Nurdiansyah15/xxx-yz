import type { ApiResponse } from "~/types";
import type {
  Product,
  ProductBOM,
  ProductBOMPayload,
  // ProductBOMs,
  ProductParam,
  ProductPayload,
  Products,
} from "~/types/master/product.types";
import { useCommonCodeStore } from "./common-code.store";

export const useProductStore = defineStore("product", () => {
  const commonCodeStore = useCommonCodeStore();
  const api = useApi();
  const toast = useToast();
  const loading = ref(false);
  const productId = ref(0);
  const endpoint = "/api/v1/master/products";
  const deletedBOMIds = ref<number[]>([]);
  const defaultParams = {
    type_id: null,
    category_id: null,
    group_id: null,
    sub_group_id: null,
    hs_code_id: null,
    product_code: null,
    product_name: null,
    unit_id: null,
    currency_id: null,
    plastic_type_id: null,
    product_seal_tape: null,
    product_zipper: null,
    product_double: null,
    product_print: null,
    is_product_active: null,
    search: "",
    limit: 10,
    page: 1,
  };
  // const defaultPayloadProduct = {
  //   category_id: null,
  //   currency_id: null,
  //   group_id: null,
  //   hs_code_id: null,
  //   plastic_type_id: null,
  //   product_code: null,
  //   product_description: null,
  //   product_name: null,
  //   sub_group_id: null,
  //   type_id: null,
  //   unit_id: null,
  //   unit_convert_id: null,
  //   product_price: 0,
  //   product_plastic: 0,
  //   product_tape_price: 0,
  //   product_double: true,
  //   product_seal_tape: true,
  //   product_zipper: true,
  //   is_product_active: true,
  //   product_bom: [],
  // };
  const payloadProduct = ref<ProductPayload>({
    category_id: null,
    currency_id: null,
    group_id: null,
    hs_code_id: null,
    plastic_type_id: null,
    product_code: null,
    product_description: null,
    product_name: null,
    sub_group_id: null,
    type_id: null,
    unit_id: null,
    unit_convert_id: null,
    product_price: 0,
    product_plastic: 0,
    product_tape_price: 0,
    product_double: true,
    product_seal_tape: true,
    product_zipper: true,
    is_product_active: true,
    product_bom: [],
  });
  const products = ref<Products>({
    status: "success",
    status_code: 200,
    message: "success",
    data: [],
    meta: {
      current_page: 1,
      per_page: 10,
      total: 0,
      total_pages: 0,
    },
  });
  // const payloadProduct = ref<ProductPayload>(defaultPayloadProduct);
  // const payloadBOM = ref<ProductBOMPayload[]>([]);
  const params = ref<ProductParam>(defaultParams);

  const getAllProducts = async () => {
    loading.value = true;

    await api
      .get<Products>(endpoint, cleanFilter(params.value))
      .then((res) => (products.value = res))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const getProductById = async (id: number | string) => {
    loading.value = true;
    // payloadProduct.value = defaultPayloadProduct;

    await api
      .get<ApiResponse<Product>>(`${endpoint}/${id}`)
      .then(async (res) => {
        console.log("getProductById", res.data);

        const product_bom_payload: ProductBOMPayload[] =
          res.data.product_bom.map((bom: ProductBOM) => ({
            bom_id: bom.bom_id,
            item_id: bom.item_id,
            unit_id: bom.unit_id,
            bom_percent: bom.bom_percent,
            unit_convert_id: bom.unit_convert_id,
            item_code: bom.item.item_code,
            item_description: bom.item.item_description || null,
            item_name: bom.item.item_name,
            item_price_buy: bom.item.item_price_buy,
            item_unit: bom?.unit?.common_code_name || "-",
          }));

        payloadProduct.value = {
          category_id: res.data.category_id,
          currency_id: res.data.currency_id,
          group_id: res.data.group_id,
          hs_code_id: res.data.hs_code_id,
          plastic_type_id: res.data.plastic_type_id,
          product_name: res.data.product_name,
          product_code: res.data.product_code,
          product_description: res.data.product_description,
          product_double: res.data.product_double,
          product_price: res.data.product_price,
          sub_group_id: res.data.sub_group_id,
          type_id: res.data.type_id,
          unit_id: res.data.unit_id,
          unit_convert_id: null,
          product_plastic: res.data?.product_plastic || 0,
          product_tape_price: res.data?.product_tape_price || 0,
          is_product_active: res.data.is_product_active,
          product_seal_tape: res.data.product_seal_tape,
          product_zipper: res.data.product_zipper,
          product_unit: res?.data?.unit?.common_code_name,
          product_plastic_type: res?.data?.plastic_type?.common_code_name,
          product_bom: product_bom_payload,
        };
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const saveProduct = async () => {
    loading.value = true;

    // // gabungkan BOM langsung ke payloadProduct
    // payloadProduct.value.product_bom = payloadBOM.value.map((b) => ({
    //   bom_percent: b.bom_percent,
    //   item_id: b.item_id,
    //   unit_id: b.unit_id ?? payloadProduct.value.unit_id,
    //   unit_convert_id:
    //     b.unit_convert_id ?? payloadProduct.value.unit_convert_id,
    // }));

    // console.log(
    //   "🚀 Final Payload",
    //   JSON.stringify(payloadProduct.value, null, 2)
    // );

    await api
      .post<ApiResponse<{ product_id: number; id: number }>>(endpoint, {
        data: payloadProduct.value,
      })
      .then(async (res) => {
        await nextTick();

        toast.success(
          "Success",
          res?.message || "Product updated successfully"
        );

        navigateTo("/master/products");
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const updateProduct = async (id: number | string) => {
    loading.value = true;

    await api
      .put<ApiResponse<null>>(`${endpoint}/${id}`, {
        data: payloadProduct.value,
      })
      .then(async (res) => {
        toast.success(
          "Success",
          res?.message || "Product updated successfully"
        );

        navigateTo("/master/products");
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const deleteProduct = async (id: number | string) => {
    loading.value = true;

    await api
      .del<ApiResponse<null>>(`${endpoint}/${id}`)
      .then((res) =>
        toast.success("Success", res?.message || "Product deleted successfully")
      )
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const clear = async () => {
    loading.value = true;
    params.value = {
      type_id: null,
      category_id: null,
      group_id: null,
      sub_group_id: null,
      hs_code_id: null,
      product_code: null,
      product_name: null,
      unit_id: null,
      currency_id: null,
      plastic_type_id: null,
      product_seal_tape: null,
      product_zipper: null,
      product_double: null,
      product_print: null,
      is_product_active: null,
      search: "",
      limit: 10,
      page: 1,
    };

    await api
      .get<Products>(endpoint)
      .then((res) => (products.value = res))
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const clearParams = async () => {
    loading.value = true;
    params.value = {
      type_id: null,
      category_id: null,
      group_id: null,
      sub_group_id: null,
      hs_code_id: null,
      product_code: null,
      product_name: null,
      unit_id: null,
      currency_id: null,
      plastic_type_id: null,
      product_seal_tape: null,
      product_zipper: null,
      product_double: null,
      product_print: null,
      is_product_active: null,
      search: "",
      limit: 10,
      page: 1,
    };
  };

  // const getProductBOMById = async (id: number | string) => {
  //   loading.value = true;

  //   await api
  //     .get<ProductBOMs>(`${endpoint}/${id}/product-boms`)
  //     .then((res) => {
  //       payloadBOM.value = res.data.map((b: ProductBOM) => {
  //         return {
  //           bom_id: b.bom_id,
  //           bom_percent: b.bom_percent,
  //           item_id: b.item_id,
  //           unit_convert_id: b.unit_convert_id,
  //           unit_id: b.unit_id,
  //           item_name: b.bom_item.item_name,
  //           item_code: b.bom_item.item_code,
  //           item_description: b.bom_item.item_description || null,
  //           item_price_buy: b.bom_item.item_price_buy,
  //           item_unit: b?.bom_unit?.common_code_name || "-",
  //         };
  //       });

  //       payloadProduct.value.unit_convert_id =
  //         payloadBOM.value[0]?.unit_convert_id;
  //     })
  //     .catch((err) =>
  //       toast.error(
  //         "Error",
  //         err?.message || err?.response?.data?.message || "Something went wrong"
  //       )
  //     )
  //     .finally(() => (loading.value = false));
  // };

  // const saveProduct = async () => {
  //   loading.value = true;

  //   console.log("form valid", JSON.stringify(payloadProduct.value, null, 2));

  //   await api
  //     .post<ApiResponse<{ product_id: number; id: number }>>(endpoint, {
  //       data: payloadProduct.value,
  //     })
  //     .then(async (res) => {
  //       productId.value = res?.data?.product_id || res.data?.id || 0;

  //       if (productId.value <= 0) {
  //         toast.error("Error", res?.message || "Something went wrong");
  //       }

  //       payloadBOM.value.forEach(async (b) => {
  //         await saveProductBOM(productId.value, {
  //           item_id: b.item_id,
  //           unit_id: payloadProduct.value.unit_id,
  //           unit_convert_id: payloadProduct.value.unit_convert_id,
  //           bom_percent: b.bom_percent,
  //         });
  //       });

  //       await nextTick();

  //       toast.success(
  //         "Success",
  //         res?.message || "Product updated successfully"
  //       );

  //       navigateTo("/master/products");
  //     })
  //     .catch((err) =>
  //       toast.error(
  //         "Error",
  //         err?.message || err?.response?.data?.message || "Something went wrong"
  //       )
  //     )
  //     .finally(() => (loading.value = false));
  // };

  const saveProductBOM = async (
    id: number,
    payload: Pick<
      ProductBOMPayload,
      "item_id" | "unit_id" | "unit_convert_id" | "bom_percent"
    >
  ) => {
    loading.value = true;

    await api
      .post<ApiResponse<null>>(`${endpoint}/${id}/product-boms`, {
        data: payload,
      })
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Product BOM created successfully"
        );
      })
      .catch(async (err) => {
        await nextTick();

        deleteProductBOM(id);

        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        );
      })
      .finally(() => (loading.value = false));
  };

  const updateProductBOM = async (
    productId: number | string,
    BOMId: number | string,
    payload: Pick<
      ProductBOMPayload,
      "item_id" | "unit_id" | "unit_convert_id" | "bom_percent"
    >
  ) => {
    loading.value = true;

    await api
      .put<ApiResponse<null>>(
        `${endpoint}/${productId}/product-boms/${BOMId}`,
        { data: payload }
      )
      .then((res) => {
        toast.success(
          "Success",
          res?.message || "Product BOM updated successfully"
        );
      })
      .catch((err) =>
        toast.error(
          "Error",
          err?.message || err?.response?.data?.message || "Something went wrong"
        )
      )
      .finally(() => (loading.value = false));
  };

  const deleteProductBOM = async (id: number | string) => {
    loading.value = true;

    await api
      .del<ApiResponse<null>>(`${endpoint}/${id}/product-boms`)
      .then((res) =>
        toast.success(
          "Success",
          res?.message || "Product BOM deleted successfully"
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

  const getMultiProductById = async (ids: number[]) => {
    loading.value = true;
    const products: Product[] = [];

    ids.forEach(async (id) => {
      await api
        .get<ApiResponse<Product>>(`${endpoint}/${id}`)
        .then((res) => products.push(res.data))
        .catch((err) =>
          toast.error(
            "Error",
            err?.message ||
              err?.response?.data?.message ||
              "Something went wrong"
          )
        )
        .finally(() => (loading.value = false));
    });

    return products;
  };

  const getProductByIdData = async (id: number) => {
    loading.value = true;

    const res = await api.get<ApiResponse<Product>>(`${endpoint}/${id}`);

    await nextTick();

    return res.data;
  };

  return {
    endpoint,
    products,
    payloadProduct,
    // payloadBOM,
    loading,
    params,
    getAllProducts,
    getProductById,
    saveProduct,
    updateProduct,
    deleteProduct,
    clear,
    clearParams,
    // getProductBOMById,
    // saveProductBOM,
    // updateProductBOM,
    // deleteProductBOM,
    // getAllProductBOMs,
    productId,
    deletedBOMIds,
    getMultiProductById,
    getProductByIdData,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useProductStore, import.meta.hot));
}
