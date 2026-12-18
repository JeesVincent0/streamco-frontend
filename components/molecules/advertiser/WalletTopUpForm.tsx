"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { PaymentGateway } from "@/constants/enums";
import {
  MAX_TOP_UP,
  MIN_TOP_UP,
  WalletTopUpFormValues,
  walletTopUpSchema,
} from "@/features/advertiser/validators";
import { formatPaisa, rupeesToPaisa } from "@/lib/currency";
import { TopUpRequest } from "@/lib/interfaces";

const QUICK_AMOUNTS = ["500", "1000", "5000", "10000"];

const GATEWAYS = [
  {
    value: PaymentGateway.RAZORPAY,
    name: "Razorpay",
    description: "UPI, cards, net banking and wallets",
  },
  {
    value: PaymentGateway.STRIPE,
    name: "Stripe",
    description: "Credit and debit cards",
  },
];

interface Props {
  isBusy: boolean;
  initialRequest?: TopUpRequest;
  onSubmit: (request: TopUpRequest) => Promise<void>;
}

const WalletTopUpForm = ({ isBusy, initialRequest, onSubmit }: Props) => {
  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<WalletTopUpFormValues>({
    resolver: zodResolver(walletTopUpSchema),
    defaultValues: {
      amount: initialRequest ? String(initialRequest.amount / 100) : "",
      paymentGateway: initialRequest?.paymentGateway ?? PaymentGateway.RAZORPAY,
    },
  });
  const amount = useWatch({ control, name: "amount" });

  const submit = (values: WalletTopUpFormValues) =>
    onSubmit({
      amount: rupeesToPaisa(values.amount),
      paymentGateway: values.paymentGateway,
    });

  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      <fieldset disabled={isBusy} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="top-up-amount">Amount</Label>
          <div className="relative">
            <span
              aria-hidden
              className="absolute inset-y-0 left-3 flex items-center text-neutral-500"
            >
              ₹
            </span>
            <Input
              id="top-up-amount"
              className="pl-8"
              inputMode="decimal"
              autoComplete="off"
              placeholder="0.00"
              maxLength={12}
              aria-invalid={!!errors.amount}
              aria-describedby="top-up-amount-help"
              {...register("amount")}
            />
          </div>
          <p
            id="top-up-amount-help"
            role={errors.amount ? "alert" : undefined}
            className={
              errors.amount
                ? "text-xs text-red-500"
                : "text-xs text-neutral-500"
            }
          >
            {errors.amount?.message ??
              `Between ${formatPaisa(MIN_TOP_UP)} and ${formatPaisa(MAX_TOP_UP)}`}
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_AMOUNTS.map((value) => (
              <Button
                key={value}
                type="button"
                variant={amount === value ? "secondary" : "outline"}
                size="sm"
                aria-pressed={amount === value}
                onClick={() =>
                  setValue("amount", value, {
                    shouldDirty: true,
                    shouldValidate: true,
                  })
                }
              >
                ₹{Number(value).toLocaleString("en-IN")}
              </Button>
            ))}
          </div>
        </div>

        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-medium">Pay with</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {GATEWAYS.map(({ value, name, description }) => (
              <label
                key={value}
                className="flex cursor-pointer items-start gap-3 rounded-md border p-4 has-checked:border-[#FF7701] has-focus-visible:ring-2 has-focus-visible:ring-[#FF7701]/50"
              >
                <input
                  type="radio"
                  value={value}
                  className="mt-1 accent-[#FF7701]"
                  {...register("paymentGateway")}
                />
                <span>
                  <span className="block text-sm font-medium">{name}</span>
                  <span className="block text-xs text-neutral-500">
                    {description}
                  </span>
                </span>
              </label>
            ))}
          </div>
          {errors.paymentGateway && (
            <p role="alert" className="text-xs text-red-500">
              {errors.paymentGateway.message}
            </p>
          )}
        </fieldset>

        <Button type="submit">
          {isBusy ? (
            <>
              <Spinner /> Please wait...
            </>
          ) : (
            "Continue to payment"
          )}
        </Button>
      </fieldset>
    </form>
  );
};

export default WalletTopUpForm;
