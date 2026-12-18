import { CircleCheck, CircleX, Clock, LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PaymentStatus } from "@/constants/enums";
import type { TopUpOutcome } from "@/hooks/use-wallet-top-up";
import { cn } from "@/lib/utils";

const CONTENT: Record<
  TopUpOutcome,
  { icon: LucideIcon; color: string; title: string; text: string }
> = {
  [PaymentStatus.SUCCESS]: {
    icon: CircleCheck,
    color: "text-emerald-500",
    title: "Money added",
    text: "Your top-up was successful and your balance is updated.",
  },
  [PaymentStatus.PENDING]: {
    icon: Clock,
    color: "text-amber-500",
    title: "Payment processing",
    text: "Your balance will update automatically once the payment is confirmed. Please do not pay again.",
  },
  [PaymentStatus.CANCELLED]: {
    icon: CircleX,
    color: "text-red-500",
    title: "Top-up expired",
    text: "This payment was not completed in time. Please start a new top-up.",
  },
  DECLINED: {
    icon: CircleX,
    color: "text-red-500",
    title: "Payment not completed",
    text: "Your bank did not approve this payment. You can try again.",
  },
  UNCONFIRMED: {
    icon: Clock,
    color: "text-amber-500",
    title: "We could not confirm your payment yet",
    text: "If money was taken, it will be added to your wallet automatically. Please check your balance before paying again.",
  },
};

interface Props {
  outcome: TopUpOutcome;
  onCheckAgain?: () => void;
  onClose: () => void;
  onNewTopUp: () => void;
}

const TopUpResult = ({ outcome, onCheckAgain, onClose, onNewTopUp }: Props) => {
  const { icon: Icon, color, title, text } = CONTENT[outcome];
  const isSuccess = outcome === PaymentStatus.SUCCESS;
  const canCheckAgain =
    onCheckAgain &&
    (outcome === PaymentStatus.PENDING || outcome === "UNCONFIRMED");

  return (
    <div
      role="status"
      className="flex flex-col items-center gap-3 py-4 text-center"
    >
      <Icon className={cn("size-12", color)} aria-hidden />
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="max-w-sm text-sm text-neutral-500">{text}</p>
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        {canCheckAgain && (
          <Button
            type="button"
            variant="outline"
            className="w-auto"
            onClick={onCheckAgain}
          >
            Check again
          </Button>
        )}
        <Button
          type="button"
          className="w-auto"
          onClick={isSuccess ? onClose : onNewTopUp}
        >
          {isSuccess ? "Done" : "New top-up"}
        </Button>
      </div>
    </div>
  );
};

export default TopUpResult;
