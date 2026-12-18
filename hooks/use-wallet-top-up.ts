"use client";

import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import type { Stripe } from "@stripe/stripe-js";
import { loadStripe } from "@stripe/stripe-js/pure";

import { PaymentGateway, PaymentStatus } from "@/constants/enums";
import {
  parsePaymentStatus,
  parseRazorpayResult,
  parseTopUpPayment,
  RazorpayPayment,
  StripePayment,
} from "@/features/advertiser/validators";
import { getApiError } from "@/lib/api-error";
import { TopUpRequest, VerifyPaymentRequest } from "@/lib/interfaces";
import { loadRazorpay } from "@/lib/razorpay";
import {
  useTopUpWalletMutation,
  useVerifyPaymentMutation,
} from "@/lib/service/advertisre-api";

/**
 * `DECLINED`: the bank sent the user back without paying.
 * `UNCONFIRMED`: we could not check. Money may have been taken, so this must
 * never be shown as a failed payment.
 */
export type TopUpOutcome = PaymentStatus | "DECLINED" | "UNCONFIRMED";

export type TopUpStage =
  | { step: "form" }
  | { step: "starting" }
  | { step: "razorpay" }
  | { step: "stripe"; payment: StripePayment; stripe: Stripe }
  | { step: "verifying" }
  | { step: "result"; outcome: TopUpOutcome; request?: VerifyPaymentRequest };

const START_ERROR = "Could not start the payment, please try again";

export const useWalletTopUp = () => {
  const [stage, setStage] = useState<TopUpStage>({ step: "form" });
  const [errorCode, setErrorCode] = useState<string>();
  // State updates too late to stop a fast double click, and every top-up
  // call creates a new payment.
  const isStarting = useRef(false);

  const [topUpWallet] = useTopUpWalletMutation();
  const [verifyPayment] = useVerifyPaymentMutation();

  const reset = useCallback(() => setStage({ step: "form" }), []);

  /** Only the server decides if a payment succeeded. */
  const verify = useCallback(
    async (request: VerifyPaymentRequest, wasDeclined = false) => {
      setStage({ step: "verifying" });

      try {
        const data = await verifyPayment(request).unwrap();
        const status = parsePaymentStatus(data, request.paymentId);
        const outcome =
          wasDeclined && status === PaymentStatus.PENDING ? "DECLINED" : status;
        setStage({ step: "result", outcome, request });
      } catch (error) {
        setErrorCode(getApiError(error).code);
        setStage({ step: "result", outcome: "UNCONFIRMED", request });
      }
    },
    [verifyPayment],
  );

  const openRazorpay = (
    Razorpay: Awaited<ReturnType<typeof loadRazorpay>>,
    payment: RazorpayPayment,
  ) => {
    let isPaid = false;

    new Razorpay({
      key: payment.checkout.keyId,
      order_id: payment.gatewayOrderId,
      amount: payment.amount,
      currency: payment.currency,
      name: "Streamco",
      description: "Wallet top-up",
      theme: { color: "#FF7701" },
      handler: (response) => {
        isPaid = true;
        try {
          const result = parseRazorpayResult(response, payment.gatewayOrderId);
          void verify({
            paymentId: payment.id,
            razorpayPaymentId: result.razorpay_payment_id,
            razorpaySignature: result.razorpay_signature,
          });
        } catch {
          setStage({ step: "result", outcome: "UNCONFIRMED" });
        }
      },
      modal: {
        ondismiss: () => {
          if (isPaid) return;
          reset();
          toast.info(
            "Checkout closed. If you already paid, your balance will update automatically.",
          );
        },
      },
    }).open();

    setStage({ step: "razorpay" });
  };

  const start = async (request: TopUpRequest) => {
    if (isStarting.current) return;
    isStarting.current = true;
    setStage({ step: "starting" });

    try {
      if (request.paymentGateway === PaymentGateway.RAZORPAY) {
        // Load checkout first: if it is blocked, no payment is created.
        const Razorpay = await loadRazorpay();
        const data = await topUpWallet(request).unwrap();
        const payment = parseTopUpPayment(data, request);
        openRazorpay(Razorpay, payment as RazorpayPayment);
      } else {
        const data = await topUpWallet(request).unwrap();
        const payment = parseTopUpPayment(data, request) as StripePayment;
        const stripe = await loadStripe(payment.checkout.publishableKey);
        if (!stripe) throw new Error("Stripe.js is not available");
        setStage({ step: "stripe", payment, stripe });
      }
    } catch (error) {
      const { code, message } = getApiError(error, START_ERROR);
      setErrorCode(code);
      setStage({ step: "form" });
      toast.error(message);
    } finally {
      isStarting.current = false;
    }
  };

  return { stage, errorCode, start, verify, reset };
};
