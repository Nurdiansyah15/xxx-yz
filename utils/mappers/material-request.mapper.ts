import type { MaterialRequestPayload } from "~/types/inventories/material-request.type";

export default () => {
  return "Hello Util";
};

export const toMaterialRequestPayload = (
  data: MaterialRequestPayload
): Record<string, unknown> => {
  return {
    approval_id: data.approval_id ?? null,
    req_material_date: data.req_material_date ?? null,
    req_material_due_date: data.req_material_due_date ?? null,
    req_material_no: data.req_material_no ?? null,
    req_material_remark: data.req_material_remark ?? null,
    req_material_staff: data.req_material_staff ?? null,
    req_material_to: data.req_material_to ?? null,
    status_id: data.status_id ?? null,
    work_place_id: data.work_place_id ?? null,

    // 🚀 mapping detail
    req_material_detail: (data.req_material_detail || []).map((d) => ({
      item_id: d.item_id ?? null,
      product_id: d.product_id ?? 0,
      req_material_detail_balance: d.req_material_detail_balance ?? 0,
      req_material_detail_con_qty: d.req_material_detail_con_qty ?? 0,
      req_material_detail_qty: d.req_material_detail_qty ?? 0,
      req_material_detail_remarks: d.req_material_detail_remarks ?? null,
      req_material_detail_sort: d.req_material_detail_sort ?? 0,
      req_material_id: d.req_material_id ?? null,
      req_material_reff_no: d.req_material_reff_no ?? "",
      sales_order_id: d.sales_order_id ?? 0,
      so_detail_id: d.so_detail_id ?? 0,
    })),
  };
};
