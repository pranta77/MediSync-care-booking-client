
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  Loader2,
  Receipt,
  CheckCircle2,
  Clock,
  Wallet,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    totalTransactions: 0,
    paidTransactions: 0,
    unpaidTransactions: 0,
    totalRevenue: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchTransactions = useCallback(async () => {
    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication failed. Please sign in again.");
      }

      const response = await fetch(
        `${API_URL}/api/admin/transactions`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load transactions."
        );
      }

      setTransactions(result.transactions || []);
      setSummary({
        totalTransactions: result.totalTransactions || 0,
        paidTransactions: result.paidTransactions || 0,
        unpaidTransactions: result.unpaidTransactions || 0,
        totalRevenue: result.totalRevenue || 0,
      });
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    Promise.resolve().then(() => {
      if (isMounted) {
        fetchTransactions();
      }
    });

    return () => {
      isMounted = false;
    };
  }, [fetchTransactions]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchTransactions();
  };

  const filteredTransactions = transactions.filter((payment) => {
    const searchValue = [
      payment.transactionId,
      payment.appointmentId,
      payment.bookingReference,
      payment.patientId,
      payment.paymentIntentId,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchValue.includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      payment.paymentStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const formatAmount = (amount, currency) =>
    new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: currency || "BDT",
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "Not available";

  const statistics = [
    {
      label: "Total Transactions",
      value: summary.totalTransactions,
      icon: Receipt,
      color: "bg-[#BFE8F5]/50",
    },
    {
      label: "Total Revenue",
      value: formatAmount(summary.totalRevenue, "BDT"),
      icon: Wallet,
      color: "bg-green-50",
    },
    {
      label: "Paid Transactions",
      value: summary.paidTransactions,
      icon: CheckCircle2,
      color: "bg-blue-50",
    },
    {
      label: "Unpaid Transactions",
      value: summary.unpaidTransactions,
      icon: Clock,
      color: "bg-orange-50",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-navy" />
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-coral">
            ADMINISTRATION
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            Transaction Audit
          </h1>

          <p className="mt-2 text-sm text-deep-slate/70">
            Monitor and review all platform payment transactions.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-deep-slate disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={isRefreshing ? "animate-spin" : ""}
          />
          Refresh Transactions
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-ice bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-deep-slate/70">
                    {stat.label}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.color} text-navy`}
                >
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-ice bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-bold text-navy">
              All Transactions
            </h2>

            <p className="mt-1 text-xs text-deep-slate/60">
              Showing {filteredTransactions.length} of{" "}
              {transactions.length} transactions
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative w-full sm:w-80">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-deep-slate/50"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search transaction or patient ID..."
                className="w-full rounded-xl border border-ice bg-soft-white py-3 pl-11 pr-4 text-sm text-navy outline-none transition placeholder:text-deep-slate/50 focus:border-navy focus:bg-white"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-ice bg-soft-white px-4 py-3 text-sm font-medium text-navy outline-none focus:border-navy"
            >
              <option value="All">All Statuses</option>
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      {filteredTransactions.length === 0 ? (
        <div className="rounded-2xl border border-ice bg-white px-5 py-16 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-ice/50 text-navy">
            <Receipt size={30} />
          </div>

          <h3 className="mt-4 font-bold text-navy">
            No transactions found
          </h3>

          <p className="mt-2 text-sm text-deep-slate/70">
            Try changing your search or payment status filter.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-ice bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-262.5 text-left">
              <thead className="bg-soft-white">
                <tr className="border-b border-ice text-xs font-bold uppercase tracking-wide text-deep-slate/70">
                  <th className="px-5 py-4">Transaction</th>
                  <th className="px-5 py-4">Patient ID</th>
                  <th className="px-5 py-4">Appointment ID</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Payment Date</th>
                  <th className="px-5 py-4">Paid Date</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-ice">
                {filteredTransactions.map((payment) => (
                  <tr
                    key={payment._id}
                    className="transition hover:bg-soft-white/70"
                  >
                    <td className="px-5 py-4">
                      <p className="max-w-47.5 truncate text-sm font-semibold text-navy">
                        {payment.transactionId}
                      </p>
                      <p className="mt-1 text-xs text-deep-slate/60">
                        Stripe
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="max-w-35 truncate text-xs text-deep-slate">
                        {payment.patientId}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="max-w-35 truncate text-xs text-deep-slate">
                        {payment.appointmentId?.toString() ||
                          payment.bookingReference ||
                          "N/A"}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm font-bold text-navy">
                      {formatAmount(payment.amount, payment.currency)}
                    </td>

                    <td className="px-5 py-4 text-xs text-deep-slate">
                      {formatDate(payment.timestamp)}
                    </td>

                    <td className="px-5 py-4 text-xs text-deep-slate">
                      {formatDate(payment.paidAt)}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${
                          payment.paymentStatus === "Paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {payment.paymentStatus || "Unknown"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
