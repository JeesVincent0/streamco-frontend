import { PaymentGateway } from "@/constants/enums";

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
