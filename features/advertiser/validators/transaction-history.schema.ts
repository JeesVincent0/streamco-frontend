import { z } from "zod";
import { PaymentGateway, PaymentStatus } from "@/constants/enums";
import { TransactionHistoryQuery } from "@/lib/interfaces";

/**
 * Reads the filters from the URL, which anyone can edit. A wrong value falls
 * back to its default instead of causing a 400 from the API.
 */
const transactionHistorySchema = z.object({
  page: z.coerce.number().int().min(1).max(1_000_000).catch(1),
  limit: z.coerce.number().int().min(1).max(100).catch(10),
  sortBy: z.enum(["createdAt", "amount"]).catch("createdAt"),
  order: z.enum(["asc", "desc"]).catch("desc"),
  status: z.enum(PaymentStatus).optional().catch(undefined),
  paymentGateway: z.enum(PaymentGateway).optional().catch(undefined),
});

export const parseTransactionHistoryQuery = (
  params: URLSearchParams,
): TransactionHistoryQuery =>
  transactionHistorySchema.parse(Object.fromEntries(params));
