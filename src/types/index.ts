export interface Invoice {
  id?: number;
  invoice_number: string;
  member_name: string;
  total_amount: number;
  due_amount: number;
  date: string;
}

export type PaymentMode = "Cash" | "UPI" | "Bank" | "Cheque";

export interface Payment {
  id?: number;
  member_name: string;
  invoice_number: string;
  amount: number;
  payment_date: string;
  payment_mode: PaymentMode;
}
