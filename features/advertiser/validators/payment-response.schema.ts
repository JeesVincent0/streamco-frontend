import { z } from "zod";
import { PaymentGateway, PaymentStatus } from "@/constants/enums";
import { TopUpRequest } from "@/lib/interfaces";

const paymentIdSchema = z.uuid({ version: "v4" });

const topUpBase = {
  id: paymentIdSchema,
  amount: z.number().int().positive(),
  currency: z.literal("INR"),
  status: z.literal(PaymentStatus.PENDING),
};

const razorpayPaymentSchema = z.object({
  ...topUpBase,
  paymentGateway: z.literal(PaymentGateway.RAZORPAY),
  gatewayOrderId: z.string().regex(/^order_[A-Za-z0-9]+$/),
  checkout: z.object({
    keyId: z.string().regex(/^rzp_(test|live)_[A-Za-z0-9]+$/),
  }),
});

const stripePaymentSchema = z.object({
  ...topUpBase,
  paymentGateway: z.literal(PaymentGateway.STRIPE),
  gatewayOrderId: z.string().regex(/^pi_[A-Za-z0-9]+$/),
  checkout: z.object({
    clientSecret: z.string().min(1),
    // Only a publishable key may ever reach Stripe.js, never `sk_...`.
    publishableKey: z.string().regex(/^pk_(test|live)_[A-Za-z0-9]+$/),
  }),
});

export type RazorpayPayment = z.infer<typeof razorpayPaymentSchema>;
export type StripePayment = z.infer<typeof stripePaymentSchema>;

/**
 * Checks the top-up before any checkout opens: the user must be asked to pay
 * exactly what they entered, with the gateway they picked.
 */
export const parseTopUpPayment = (data: unknown, request: TopUpRequest) =>
  z
    .discriminatedUnion("paymentGateway", [
      razorpayPaymentSchema,
      stripePaymentSchema,
    ])
    .refine(
      (payment) =>
        payment.amount === request.amount &&
        payment.paymentGateway === request.paymentGateway,
      { message: "Payment does not match the request" },
    )
    .refine(
      (payment) =>
        payment.paymentGateway !== PaymentGateway.STRIPE ||
        payment.checkout.clientSecret.startsWith(
          `${payment.gatewayOrderId}_secret_`,
        ),
      { message: "Client secret does not match the payment" },
    )
    .parse(data);

export const parsePaymentStatus = (data: unknown, paymentId: string) =>
  z
    .object({ id: z.literal(paymentId), status: z.enum(PaymentStatus) })
    .parse(data).status;

/** What Razorpay checkout hands back, for the order we opened it with. */
export const parseRazorpayResult = (data: unknown, orderId: string) =>
  z
    .object({
      razorpay_order_id: z.literal(orderId),
      razorpay_payment_id: z.string().regex(/^pay_[A-Za-z0-9]{1,40}$/),
      razorpay_signature: z.string().regex(/^[a-f0-9]{64}$/),
    })
    .parse(data);

/** Query string of `/advertiser/wallet` after a Stripe bank redirect. */
export const stripeReturnSchema = z.object({
  paymentId: paymentIdSchema,
  redirect_status: z.string(),
});
