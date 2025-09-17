// Query Params
export type SalesInvoiceQueryParams = {
  so_customer_id?: number | null;
  so_brand_id?: number | null;
  so_work_place_id?: number | null;
  date_type?:
    | "sales_invoice_date"
    | "sales_order_date"
    | "sales_order_delivery_date"
    | null;
  date_from?: string | null;
  date_to?: string | null;
  currency_id?: number | null;
  status_id?: number | null;
  sales_invoice_number?: string | null;
  sales_invoice_exchange_rate?: number | null;
  search?: string | null;
  page?: number;
  limit?: number;
  sort?: string;
  order?: "asc" | "desc";
};

// Create
export type SalesInvoicePayload = {
  sales_order_id: number;
  packing_id?: number | null;
  currency_id: number;
  pph_id?: number | null;
  payment_term_id?: number | null;
  customer_id?: number | null;
  brand_id?: number | null;
  work_place_id?: number | null;
  bank_id?: number | null;
  bank_book_number?: string | null;
  bank_book_name?: string | null;
  is_sales_invoice_use_vat: boolean;
  sales_invoice_exchange_rate: number;
  sales_invoice_date: string;
  sales_invoice_ship_to?: string | null;
  sales_invoice_details: SalesInvoiceDetailPayload[];
};

export type SalesInvoiceDetailPayload = {
  sales_invoice_id: number;
  packing_detail_id?: number | null;
  so_detail_id: number;
  sales_invoice_detail_qty: number;
  sales_invoice_detail_price: number;
  sales_invoice_detail_remarks?: string | null;
  static_payload?: StaticPayload;
};

export type StaticPayload = {
  product_code: string;
  product_name: string;
  unit_name: string;
  so_detail_print_info: string | null;
  so_detail_thick: number | null;
  so_detail_width: number | null;
  so_detail_gusset: number | null;
  so_detail_length: number | null;
  so_detail_flap: number | null;
  so_detail_under_gusset: number | null;
  so_detail_seal_tape: boolean | null;
  so_detail_print: number | null;
  so_detail_qty: number | null;
  so_detail_buyer_style: string | null;
  so_customer_po_number?: string | null;
  reff_number?: string | null;
  packing_number?: string | null;
  packing_date?: string | null;
  packing_detail_qty?: number;
  so_detail_price_sales?: number;
};

// Summaries
export type AllSalesInvoiceResponse = {
  sales_invoice_id: number;
  sales_invoice_status: string;
  sales_invoice_number: string;
  sales_invoice_date: string;
  sales_invoice_total_qty: number;
  sales_invoice_currency: string;
  sales_invoice_exchange_rate: number;
  is_sales_invoice_use_vat: boolean;
  sales_invoice_vat_total: number;
  sales_invoice_sub_total_price: number;
  sales_invoice_total_price: number;
  so_customer_name: string;
  so_brand_name?: string | null;
  so_work_place_name?: string | null;
};

// Details Response
export type AllSalesInvoiceDetailResponse = {
  sales_invoice_id: number;
  sales_invoice_status: string;
  sales_invoice_number: string;
  sales_invoice_date: string;
  sales_invoice_total_qty: number;
  sales_invoice_currency: string;
  sales_invoice_exchange_rate: number;
  is_sales_invoice_use_vat: boolean;
  sales_invoice_vat_total: number;
  sales_invoice_sub_total_price: number;
  sales_invoice_total_price: number;
  so_customer_name: string;
  so_brand_name?: string | null;
  so_work_place_name?: string | null;
  sales_invoice_detail_id: number;
  so_detail_product_id: number;
  so_detail_product_code: string;
  so_detail_product_name: string;
  so_detail_product_unit: string;
  sales_invoice_detail_qty: number;
  sales_invoice_detail_price: number;
  sales_invoice_detail_remarks?: string | null;
};

// Widget
export type SalesInvoiceWidgetResponse = {
  sales_invoice_total: number;
  sales_invoice_total_price: number;
  paid_total: number;
  paid_total_price: number;
  unpaid_total: number;
  unpaid_total_price: number;
};

// Response
export type SalesInvoiceResponse = {
  sales_invoice_id: number;
  status_id: number;
  sales_order_id: number;
  packing_id?: number | null;
  currency_id: number;
  vat_id?: number | null;
  pph_id?: number | null;
  payment_term_id?: number | null;
  is_sales_invoice_use_vat: boolean;
  sales_invoice_exchange_rate: number;
  sales_invoice_number: string;
  sales_invoice_date: string;
  sales_invoice_ship_to?: string | null;
  sales_invoice_total_qty: number;
  sales_invoice_discount: number;
  sales_invoice_vat_percent: number;
  sales_invoice_vat_total: number;
  sales_invoice_pph_percent: number;
  sales_invoice_pph_total: number;
  sales_invoice_sub_total_price: number;
  sales_invoice_total_price: number;
  sales_invoice_details: SalesInvoiceDetailResponse[];
};

export type SalesInvoiceDetailResponse = {
  sales_invoice_detail_id: number;
  sales_invoice_id: number;
  packing_detail_id?: number | null;
  so_detail_id: number;
  sales_invoice_detail_reff_qty?: number | null;
  sales_invoice_detail_qty: number;
  sales_invoice_detail_price: number;
  sales_invoice_detail_balance: number;
  sales_invoice_detail_total_price: number;
  sales_invoice_detail_remarks?: string | null;
};

// Update
export type SalesInvoiceUpdateDto = {
  sales_order_id: number;
  packing_id?: number | null;
  currency_id: number;
  pph_id?: number | null;
  payment_term_id?: number | null;
  is_sales_invoice_use_vat: boolean;
  sales_invoice_exchange_rate: number;
  sales_invoice_date: string;
  sales_invoice_ship_to?: string | null;
  sales_invoice_details: SalesInvoiceDetailUpdateDto[];
};

export type SalesInvoiceDetailUpdateDto = {
  sales_invoice_detail_id?: number | null;
  sales_invoice_id: number;
  packing_detail_id?: number | null;
  so_detail_id: number;
  sales_invoice_detail_qty: number;
  sales_invoice_detail_price: number;
  sales_invoice_detail_remarks?: string | null;
};

// Empty struct
export type SalesInvoiceBookResponseDto = Record<string, never>;
