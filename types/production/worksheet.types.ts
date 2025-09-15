import type { Product } from "../master/product.types";
import type { SalesOrder, SalesOrderDetail } from "../sales/sales.types";

// === RESPONSE ===
export interface WorksheetResponse {
  worksheet_id: number;
  work_place_id: number;
  sales_order_id: number;
  status_id: number;
  worksheet_number: string;
  worksheet_date: string;
  worksheet_schedule_from?: string | null;
  worksheet_schedule_to?: string | null;
  worksheet_machine_number?: string | null;
  worksheet_shift?: string | null;
  worksheet_remarks?: string | null;
  worksheet_details: WorksheetDetailResponse[];
}

export interface WorksheetDetailResponse {
  worksheet_detail_id: number;
  worksheet_id: number;
  so_detail_id: number;
}

// === DTO for Update ===
export interface UpdateWorksheetDto {
  [key: string]: unknown;
  work_place_id: number;
  sales_order_id: number;
  sales_order: SalesOrder;
  status_id: number;
  worksheet_number?: string | null;
  worksheet_date?: string | null;
  worksheet_schedule_from?: string | null;
  worksheet_schedule_to?: string | null;
  worksheet_machine_number?: string | null;
  worksheet_shift?: string | null;
  worksheet_remarks?: string | null;
  worksheet_details: UpdateWorksheetDetailDto[];
}

export interface UpdateWorksheetDetailDto {
  worksheet_detail_id?: number;
  worksheet_id: number;
  so_detail_id: number;
  so_detail?: SalesOrderDetail | null;
  product: {
    product_id?: number;
    product_name?: string;
    product_code?: string;
    product_unit?: string;
  };
}

// === LIST RESPONSE ===
export interface AllWorksheetsResponse {
  worksheet_id: number;
  worksheet_status: string;
  worksheet_so_date: string;
  worksheet_so_delivery_date: string;
  worksheet_so_customer_name: string;
  worksheet_so_customer_po_no?: string | null;
  worksheet_so_quantity: number;
  worksheet_schedule_from: string;
  worksheet_schedule_to: string;
}

// === QUERY PARAMS ===
export interface WorksheetQueryParams {
  [key: string]: unknown;
  page?: number;
  limit?: number;
  search?: string | null;
  date_type?:
    | "worksheet_schedule_from"
    | "worksheet_schedule_to"
    | "sales_order_delivery_date"
    | "sales_order_date"
    | null;
  date_from?: string | null; // format: YYYY-MM-DD
  date_to?: string | null; // format: YYYY-MM-DD
  worksheet_so_customer_po_no?: string | null;
  worksheet_so_customer_name?: string | null;
}
