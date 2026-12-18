"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogPortal,
  DialogTitle,
} from "@/components/atoms/dialog";
import StripeCheckoutForm from "@/components/molecules/advertiser/StripeCheckoutForm";
import TopUpResult from "@/components/molecules/advertiser/TopUpResult";
import WalletTopUpForm from "@/components/molecules/advertiser/WalletTopUpForm";
import { Spinner } from "@/components/ui/spinner";
import type { useWalletTopUp } from "@/hooks/use-wallet-top-up";
import { TopUpRequest } from "@/lib/interfaces";

interface Props {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  topUp: ReturnType<typeof useWalletTopUp>;
}

const AddMoneyDialog = ({ isOpen, onOpenChange, topUp }: Props) => {
  const { stage, start, verify, reset } = topUp;
  const [isPaying, setIsPaying] = useState(false);
  // Refills the form when the user comes back from a checkout.
  const [lastRequest, setLastRequest] = useState<TopUpRequest>();

  const isStripe = stage.step === "stripe";
  const isBusy =
    stage.step === "starting" || stage.step === "verifying" || isPaying;

  // Step aside for Razorpay's own popup, which a modal would make unclickable.
  // Any other step past the form is always shown, also after a bank redirect.
  const isVisible = stage.step === "form" ? isOpen : stage.step !== "razorpay";

  const close = () => {
    if (isBusy) return;
    onOpenChange(false);
    setLastRequest(undefined);
    reset();
  };

  const handleStart = (request: TopUpRequest) => {
    setLastRequest(request);
    return start(request);
  };

  const renderStep = () => {
    switch (stage.step) {
      case "stripe":
        return (
          <StripeCheckoutForm
            stripe={stage.stripe}
            payment={stage.payment}
            onPayingChange={setIsPaying}
            onConfirmed={() => void verify({ paymentId: stage.payment.id })}
            onCancel={reset}
          />
        );

      case "verifying":
        return (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <Spinner className="size-8" />
            <p className="text-sm text-neutral-500">
              Confirming your payment, please do not close this page...
            </p>
          </div>
        );

      case "result": {
        const { outcome, request } = stage;
        return (
          <TopUpResult
            outcome={outcome}
            onCheckAgain={request && (() => void verify(request))}
            onClose={close}
            onNewTopUp={() => {
              onOpenChange(true);
              reset();
            }}
          />
        );
      }

      default:
        return (
          <WalletTopUpForm
            isBusy={stage.step !== "form"}
            initialRequest={lastRequest}
            onSubmit={handleStart}
          />
        );
    }
  };

  return (
    <Dialog
      open={isVisible}
      onOpenChange={(open) => !open && close()}
      // Stripe opens bank verification (3DS) outside this dialog, and a modal
      // dialog would block clicks on it.
      modal={!isStripe}
    >
      {isStripe && (
        <DialogPortal>
          <div aria-hidden className="fixed inset-0 z-50 bg-black/50" />
        </DialogPortal>
      )}
      <DialogContent
        // Above the Stripe backdrop: it mounts later, so at the same z-index it
        // would cover the card fields.
        className="z-60 max-h-[calc(100dvh-2rem)] overflow-y-auto"
        showCloseButton={!isBusy}
        // A stray click must not throw away a payment in progress.
        onInteractOutside={(event) => {
          if (stage.step !== "form") event.preventDefault();
        }}
      >
        <DialogHeader>
          <DialogTitle>Add money</DialogTitle>
          <DialogDescription>
            Top up your wallet with Razorpay or Stripe.
          </DialogDescription>
        </DialogHeader>

        {renderStep()}

        <p className="flex items-center justify-center gap-1.5 text-xs text-neutral-500">
          <ShieldCheck className="size-4 shrink-0" aria-hidden />
          Card and bank details go directly to the payment provider, never to
          Streamco.
        </p>
      </DialogContent>
    </Dialog>
  );
};

export default AddMoneyDialog;
