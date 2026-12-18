"use client";

import { Suspense, useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import TransactionHistoryTable from "@/components/molecules/advertiser/TransactionHistoryTable";
import WalletNavBar from "@/components/molecules/advertiser/WalletNavBar";
import AddMoneyDialog from "@/components/organisms/advertiser/AddMoneyDialog";
import GlobalErrorDialog from "@/components/organisms/GlobalActionDialog";
import AdminHeaderTemplate from "@/components/templates/admin/AdminHeaderTemplate";
import { ErrorCode } from "@/constants/enums";
import { ADVERTISER_ROUTES } from "@/constants/routers";
import { stripeReturnSchema } from "@/features/advertiser/validators";
import { useWalletTopUp } from "@/hooks/use-wallet-top-up";
import { getApiError } from "@/lib/api-error";
import { useGetWalletQuery, walletApi } from "@/lib/service/advertisre-api";
import { AppDispatch } from "@/lib/store";

const WalletPage = () => {
  const { data: wallet, error, isFetching } = useGetWalletQuery();
  const dispatch = useDispatch<AppDispatch>();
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
        onRefresh={() =>
          dispatch(walletApi.util.invalidateTags(["Wallet", "Transactions"]))
        }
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

      <section aria-labelledby="transaction-history" className="space-y-4">
        <h2 id="transaction-history" className="text-lg font-semibold">
          Transaction history
        </h2>
        {/* Required by `useSearchParams` in a production build */}
        <Suspense>
          <TransactionHistoryTable />
        </Suspense>
      </section>
    </AdminHeaderTemplate>
  );
};

export default WalletPage;
