export interface QuoteItem {
  productId: string;
  quantity: number;
}

export interface QuoteRequest {
  customerName: string;
  phone: string;
  email?: string;
  deliverySuburb: string;
  deliveryRequired: boolean;
  items: QuoteItem[];
  tlbHireRequested?: boolean;
  tlbStartDate?: string;
  notes?: string;
}
