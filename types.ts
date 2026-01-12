
export interface InvoiceItem {
  id: string;
  description: string;
  hsnSac: string;
  quantity: number;
  unit: string;
  rate: number;
  amount: number;
}

export interface InvoiceDetails {
  invoiceNo: string;
  dated: string;
  deliveryNote: string;
  paymentTerms: string;
  supplierRef: string;
  otherRef: string;
  buyerOrderNo: string;
  buyerOrderDate: string;
  despatchThrough: string;
  destination: string;
}

export interface BuyerDetails {
  name: string;
  address: string;
  gstin: string;
  pan: string;
  state: string;
  stateCode: string;
}

export interface SellerDetails {
  name: string;
  title: string;
  mobile: string;
  address: string;
  gstin: string;
  pan: string;
  email?: string;
  bankName?: string;
  accountNo?: string;
  branchIfsc?: string;
}

export interface InvoiceData {
  seller: SellerDetails;
  buyer: BuyerDetails;
  details: InvoiceDetails;
  items: InvoiceItem[];
  gstRate: number; // Single side rate, e.g., 9 for 18% total
}
