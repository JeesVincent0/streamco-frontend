"use client";

import { FormEvent, useState } from "react";
import { useTheme } from "next-themes";
import type { Stripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { ADVERTISER_ROUTES } from "@/constants/routers";
import { StripePayment } from "@/features/advertiser/validators";
import { formatPaisa } from "@/lib/currency";

interface FormProps {
  payment: StripePayment;
  onPayingChange: (isPaying: boolean) => void;
  onConfirmed: () => void;
  onCancel: () => void;
}

const CheckoutForm = ({
  payment,
  onPayingChange,
  onConfirmed,
  onCancel,
}: FormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isReady, setIsReady] = useState(false);
  const [isPaying, setIsPayingState] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>();

  const setIsPaying = (value: boolean) => {
    setIsPayingState(value);
    onPayingChange(value);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!stripe || !elements || isPaying) return;

    setIsPaying(true);
    setErrorMessage(undefined);

    const returnUrl = new URL(
      ADVERTISER_ROUTES.HOME.WALLET,
      window.location.origin,
    );
    returnUrl.searchParams.set("paymentId", payment.id);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: { return_url: returnUrl.toString() },
        // Cards finish here; only bank redirects leave the page.
        redirect: "if_required",
      });

      // "Unexpected state" means it was already paid or has expired: the
      // server knows which.
      if (!error || error.code === "payment_intent_unexpected_state") {
        setIsPaying(false);
        onConfirmed();
        return;
      }

      setErrorMessage(
        error.message ?? "The payment did not go through, please try again",
      );
    } catch {
      // The request may have reached Stripe, so ask the server.
      setIsPaying(false);
      onConfirmed();
      return;
    }

    setIsPaying(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement
        onReady={() => setIsReady(true)}
        onLoadError={() =>
          setErrorMessage(
            "The payment form could not be loaded, go back and try again",
          )
        }
      />

      {errorMessage && (
        <p role="alert" className="text-sm text-red-500">
          {errorMessage}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row">
        <Button
          type="button"
          variant="outline"
          className="sm:w-auto"
          disabled={isPaying}
          onClick={onCancel}
        >
          Back
        </Button>
        <Button
          type="submit"
          className="sm:flex-1"
          disabled={!stripe || !isReady || isPaying}
        >
          {isPaying ? (
            <>
              <Spinner /> Processing...
            </>
          ) : (
            `Pay ${formatPaisa(payment.amount)}`
          )}
        </Button>
      </div>
    </form>
  );
};

interface Props extends FormProps {
  stripe: Stripe;
}

const StripeCheckoutForm = ({ stripe, ...props }: Props) => {
  const { resolvedTheme } = useTheme();

  return (
    <Elements
      stripe={stripe}
      options={{
        clientSecret: props.payment.checkout.clientSecret,
        appearance: {
          theme: resolvedTheme === "dark" ? "night" : "stripe",
          variables: { colorPrimary: "#FF7701" },
        },
      }}
    >
      <CheckoutForm {...props} />
    </Elements>
  );
};

export default StripeCheckoutForm;
