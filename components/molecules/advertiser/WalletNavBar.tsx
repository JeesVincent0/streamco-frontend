import { Plus, RefreshCw } from "lucide-react";
import { Skeleton } from "@/components/atoms/skeleton";
import { Button } from "@/components/ui/button";
import { formatPaisa } from "@/lib/currency";
import { Wallet } from "@/lib/interfaces";
import { cn } from "@/lib/utils";

interface Props {
  wallet?: Wallet;
  isFetching: boolean;
  errorMessage?: string;
  onRefresh: () => void;
  onAddMoney: () => void;
}

const WalletNavBar = ({
  wallet,
  isFetching,
  errorMessage,
  onRefresh,
  onAddMoney,
}: Props) => {
  return (
    // Cancels the page padding, so the bar spans the full width and sits (and
    // sticks) right below the page header.
    <section
      aria-label="Wallet balance"
      className="sticky top-33 z-10 -mx-10 -mt-5 mb-5 flex items-center justify-between gap-4 border-b bg-background/95 px-4 py-3 backdrop-blur md:px-10"
    >
      <div aria-live="polite">
        <p className="text-xs text-neutral-500">Wallet balance</p>
        <div className="flex min-h-8 items-center gap-1">
          {errorMessage ? (
            <p role="alert" className="text-sm text-red-500">
              {errorMessage}
            </p>
          ) : wallet ? (
            <p className="text-xl font-semibold">
              {formatPaisa(wallet.balance)}
            </p>
          ) : (
            <Skeleton className="h-6 w-28" />
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Refresh balance"
            disabled={isFetching}
            onClick={onRefresh}
          >
            <RefreshCw className={cn(isFetching && "animate-spin")} />
          </Button>
        </div>
      </div>

      <Button type="button" className="w-auto" onClick={onAddMoney}>
        <Plus /> Add money
      </Button>
    </section>
  );
};

export default WalletNavBar;
