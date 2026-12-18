import { z } from "zod";
import { PaymentGateway } from "@/constants/enums";
import { formatPaisa, rupeesToPaisa } from "@/lib/currency";

/** In paisa. The API accepts any positive amount; these are UI limits. */
export const MIN_TOP_UP = 100;
export const MAX_TOP_UP = 5_00_000 * 100;

export const walletTopUpSchema = z.object({
  amount: z
    .string()
    .trim()
    .min(1, "Enter an amount")
    .regex(
      /^\d+(\.\d{1,2})?$/,
      "Enter a valid amount in rupees, such as 500 or 499.50",
    )
    .refine((value) => rupeesToPaisa(value) >= MIN_TOP_UP, {
      message: `Minimum top-up is ${formatPaisa(MIN_TOP_UP)}`,
    })
    .refine((value) => rupeesToPaisa(value) <= MAX_TOP_UP, {
      message: `Maximum top-up is ${formatPaisa(MAX_TOP_UP)}`,
    }),
  paymentGateway: z.enum(PaymentGateway, {
    message: "Select a payment method",
  }),
});

export type WalletTopUpFormValues = z.infer<typeof walletTopUpSchema>;
