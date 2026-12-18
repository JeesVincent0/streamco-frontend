import { PaymentGateway, PaymentStatus } from "@/constants/enums";

export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}

export interface Wallet {
  /** In paisa */
  balance: number;
  currency: string;
  /** `null` until the first successful top-up */
  updatedAt: string | null;
}

export interface TopUpRequest {
  /** In paisa */
  amount: number;
  paymentGateway: PaymentGateway;
}

export interface VerifyPaymentRequest {
  paymentId: string;
  /** Razorpay only */
  razorpayPaymentId?: string;
  /** Razorpay only */
  razorpaySignature?: string;
}

export interface Transaction {
  id: string;
  /** In paisa */
  amount: number;
  currency: string;
  paymentGateway: PaymentGateway;
  status: PaymentStatus;
  /** `null` until the payment succeeds */
  gatewayPaymentId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TransactionHistory {
  transactions: Transaction[];
  pagination: { page: number; limit: number; totalPages: number };
}

export interface TransactionHistoryQuery {
  page: number;
  limit: number;
  sortBy: "createdAt" | "amount";
  order: "asc" | "desc";
  status?: PaymentStatus;
  paymentGateway?: PaymentGateway;
}
