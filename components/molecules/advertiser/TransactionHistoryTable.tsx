"use client";

import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import Badge from "@/components/atoms/Badge";
import { TableCell, TableRow } from "@/components/atoms/table";
import ReusableTable from "@/components/molecules/table/ReusableTable";
import { TableColumn } from "@/components/molecules/table/types";
import { Button } from "@/components/ui/button";
import { PaymentGateway, PaymentStatus } from "@/constants/enums";
import { parseTransactionHistoryQuery } from "@/features/advertiser/validators";
import { getApiError } from "@/lib/api-error";
import { formatPaisa } from "@/lib/currency";
import { Transaction } from "@/lib/interfaces";
import { useGetTransactionHistoryQuery } from "@/lib/service/advertisre-api";
import { cn } from "@/lib/utils";

const STATUS: Record<PaymentStatus, { label: string; styleClass: string }> = {
  [PaymentStatus.SUCCESS]: {
    label: "Success",
    styleClass:
      "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20",
  },
  [PaymentStatus.PENDING]: {
    label: "Pending",
    styleClass: "bg-amber-500/10 text-amber-500 border border-amber-500/20",
  },
  [PaymentStatus.CANCELLED]: {
    label: "Cancelled",
    styleClass: "bg-red-500/10 text-red-500 border border-red-500/20",
  },
};

const GATEWAY_NAMES: Record<PaymentGateway, string> = {
  [PaymentGateway.RAZORPAY]: "Razorpay",
  [PaymentGateway.STRIPE]: "Stripe",
};

const COLUMNS: TableColumn[] = [
  { name: "Date", field: "createdAt", sortable: true },
  { name: "Amount", field: "amount", sortable: true },
  {
    name: "Paid with",
    field: "paymentGateway",
    filterOptions: [
      { label: "All", value: "" },
      ...Object.values(PaymentGateway).map((value) => ({
        label: GATEWAY_NAMES[value],
        value,
      })),
    ],
  },
  {
    name: "Status",
    field: "status",
    filterOptions: [
      { label: "All", value: "" },
      ...Object.values(PaymentStatus).map((value) => ({
        ...STATUS[value],
        value,
      })),
    ],
  },
  { name: "Payment ID" },
];

const TransactionHistoryTable = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const queryArgs = useMemo(
    () => parseTransactionHistoryQuery(new URLSearchParams(searchParams)),
    [searchParams],
  );
  const { data, error, isLoading, isFetching, refetch } =
    useGetTransactionHistoryQuery(queryArgs);

  // A new sort or filter changes what each page holds, so start at page 1.
  const updateParams = (updates: Record<string, string>) => {
    const params = new URLSearchParams(searchParams);
    params.delete("page");
    Object.entries(updates).forEach(([key, value]) =>
      value ? params.set(key, value) : params.delete(key),
    );
    router.push(`${pathname}?${params}`, { scroll: false });
  };

  const handleSort = (field: string) => {
    const isDescending =
      queryArgs.sortBy === field && queryArgs.order === "desc";
    updateParams({ sortBy: field, order: isDescending ? "asc" : "desc" });
  };

  const renderRow = (transaction: Transaction) => (
    <TableRow key={transaction.id}>
      <TableCell className="whitespace-nowrap py-4">
        {new Date(transaction.createdAt).toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short",
        })}
      </TableCell>
      <TableCell className="whitespace-nowrap font-medium">
        {formatPaisa(transaction.amount)}
      </TableCell>
      <TableCell>{GATEWAY_NAMES[transaction.paymentGateway]}</TableCell>
      <TableCell>
        <Badge {...STATUS[transaction.status]} />
      </TableCell>
      <TableCell className="font-mono text-xs text-muted-foreground">
        {transaction.gatewayPaymentId ?? "—"}
      </TableCell>
    </TableRow>
  );

  if (error) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center gap-3 rounded-xl border px-6 py-16 text-center"
      >
        <p className="text-sm text-red-500">
          {getApiError(error, "Could not load your transactions").message}
        </p>
        <Button
          type="button"
          variant="outline"
          className="w-auto"
          disabled={isFetching}
          onClick={refetch}
        >
          Try again
        </Button>
      </div>
    );
  }

  const isFiltered = !!queryArgs.status || !!queryArgs.paymentGateway;
  const isPastEnd = queryArgs.page > 1 && data?.transactions.length === 0;

  return (
    <div
      aria-busy={isFetching}
      className={cn("transition-opacity", isFetching && "opacity-60")}
    >
      <ReusableTable
        columns={COLUMNS}
        data={data?.transactions ?? []}
        renderRow={renderRow}
        isLoading={isLoading}
        emptyMessage={
          isPastEnd
            ? "There are no transactions on this page."
            : isFiltered
              ? "No transactions match these filters."
              : "No transactions yet. Add money to get started."
        }
        queryArgs={{ ...queryArgs }}
        onSort={handleSort}
        onFilter={(field, value) => updateParams({ [field]: value })}
        totalPages={data?.pagination.totalPages}
      />
      {isPastEnd && (
        <Button
          type="button"
          variant="outline"
          className="mx-auto mt-4 flex w-auto"
          onClick={() => updateParams({})}
        >
          Go to first page
        </Button>
      )}
    </div>
  );
};

export default TransactionHistoryTable;
