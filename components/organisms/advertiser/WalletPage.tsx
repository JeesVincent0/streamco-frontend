"use client";

import { useEffect, useState } from "react";
import { History } from "lucide-react";

import WalletNavBar from "@/components/molecules/advertiser/WalletNavBar";
import AddMoneyDialog from "@/components/organisms/advertiser/AddMoneyDialog";
import GlobalErrorDialog from "@/components/organisms/GlobalActionDialog";
import AdminHeaderTemplate from "@/components/templates/admin/AdminHeaderTemplate";
import { ErrorCode } from "@/constants/enums";
import { ADVERTISER_ROUTES } from "@/constants/routers";
import { stripeReturnSchema } from "@/features/advertiser/validators";
import { useWalletTopUp } from "@/hooks/use-wallet-top-up";
import { getApiError } from "@/lib/api-error";
import { useGetWalletQuery } from "@/lib/service/advertisre-api";

const WalletPage = () => {
  const { data: wallet, error, isFetching, refetch } = useGetWalletQuery();
  const topUp = useWalletTopUp();
  const { errorCode, verify } = topUp;
  const [isAddMoneyOpen, setIsAddMoneyOpen] = useState(false);

  const walletError = error
    ? getApiError(error, "Could not load your balance")
    : undefined;
  const blockedCode = [walletError?.code, errorCode].find(
    (code): code is ErrorCode =>
      code === ErrorCode.USER_SUSPENDED || code === ErrorCode.USER_NOT_EXISTS,
  );

  // Back from a Stripe bank redirect.
  useEffect(() => {
    const { search, pathname } = window.location;
    const query = Object.fromEntries(new URLSearchParams(search));
    if (!("payment_intent_client_secret" in query)) return;

    // Keep the client secret out of the address bar and browser history.
    window.history.replaceState(null, "", pathname);

    const result = stripeReturnSchema.safeParse(query);
    if (!result.success) return;

    // `redirect_status` only picks the wording; the server decides the result.
    void verify(
      { paymentId: result.data.paymentId },
      result.data.redirect_status === "failed",
    );
  }, [verify]);

  return (
    <AdminHeaderTemplate text="Wallet" url={ADVERTISER_ROUTES.HOME.WALLET}>
      <WalletNavBar
        wallet={wallet}
        isFetching={isFetching}
        errorMessage={walletError?.message}
        onRefresh={refetch}
        onAddMoney={() => setIsAddMoneyOpen(true)}
      />

      {blockedCode ? (
        <GlobalErrorDialog errorCode={blockedCode} />
      ) : (
        <AddMoneyDialog
          isOpen={isAddMoneyOpen}
          onOpenChange={setIsAddMoneyOpen}
          topUp={topUp}
        />
      )}

      {/* Transaction history goes here */}
      <section className="flex flex-col items-center gap-2 rounded-lg border border-dashed px-6 py-16 text-center">
        <History className="size-8 text-neutral-400" aria-hidden />
        <h2 className="font-semibold">Transaction history</h2>
        <p className="text-sm text-neutral-500">Coming soon</p>
      </section>
    </AdminHeaderTemplate>
  );
};

export default WalletPage;
