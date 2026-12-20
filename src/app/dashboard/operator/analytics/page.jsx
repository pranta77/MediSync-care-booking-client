
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  IndianRupee,
  RefreshCw,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const getToken = async () => {
  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error("Authentication failed. Please sign in again.");
  }

  return data.token;
};

const formatNumber = (value) => Number(value || 0).toLocaleString("en-BD");

const formatCurrency = (value) =>
  `৳${Number(value || 0).toLocaleString("en-BD")}`;

export default function OperatorAnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAnalytics = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      const token = await getToken();

      const response = await fetch(`${API_URL}/api/analytics/operator`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load analytics.");
      }

      setAnalytics(result.analytics);
    } catch (error) {
      toast.error(error.message || "Unable to load analytics.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    Promise.resolve().then(() => {
      if (!cancelled) fetchAnalytics();
    });

    return () => {
      cancelled = true;
    };
  }, [fetchAnalytics]);

  const stats = analytics
    ? [
        {
          label: "Total Appointments",
          value: formatNumber(analytics.totalAppointments),
          icon: CalendarDays,
          description: "All your appointments",
          iconStyle: "bg-[#BFE8F5] text-[#101B35]",
        },
        {
          label: "Today's Appointments",
          value: formatNumber(analytics.todayAppointments),
          icon: Activity,
          description: "Scheduled for today",
          iconStyle: "bg-[#FF6B6B]/15 text-[#FF6B6B]",
        },
        {
          label: "Completed Consultations",
          value: formatNumber(analytics.completedAppointments),
          icon: CheckCircle2,
          description: "Successfully completed",
          iconStyle: "bg-emerald-100 text-emerald-700",
        },
        {
          label: "Total Revenue",
          value: formatCurrency(analytics.totalRevenue),
          icon: IndianRupee,
          description: "From paid consultations",
          iconStyle: "bg-[#263653] text-white",
        },
      ]
    : [];

  const monthlyAppointments = analytics?.monthlyAppointments || [];
  const maxAppointments = Math.max(
    ...monthlyAppointments.map((item) => Number(item.totalAppointments || 0)),
    1
  );

  return (
    <div className="min-h-screen space-y-7 bg-[#F5F8FC] p-4 text-[#101B35] sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#FF6B6B]">
            <TrendingUp size={17} />
            Operator Dashboard
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Analytics & Earnings
          </h1>

          <p className="mt-2 text-sm text-[#263653]/70">
            Track your consultation performance and revenue.
          </p>
        </div>

        <button
          onClick={() => fetchAnalytics(true)}
          disabled={loading || refreshing}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#101B35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263653] disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh Analytics
        </button>
      </div>

      {loading ? (
        <div className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-2xl border border-[#263653]/10 bg-white">
          <RefreshCw size={30} className="animate-spin text-[#101B35]" />
          <p className="text-sm text-[#263653]/60">
            Loading your analytics...
          </p>
        </div>
      ) : !analytics ? (
        <div className="rounded-2xl border border-[#263653]/10 bg-white p-10 text-center">
          <Activity size={32} className="mx-auto text-[#FF6B6B]" />
          <h2 className="mt-3 font-bold">Analytics unavailable</h2>
          <p className="mt-1 text-sm text-[#263653]/60">
            Please refresh to try loading your analytics again.
          </p>
          <button
            onClick={() => fetchAnalytics(true)}
            className="mt-5 rounded-xl bg-[#101B35] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Try Again
          </button>
        </div>
      ) : (
        <>
          {/* Statistics */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#263653]/10 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#263653]/65">
                        {stat.label}
                      </p>
                      <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                        {stat.value}
                      </h2>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.iconStyle}`}>
                      <Icon size={23} />
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-[#263653]/55">
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Monthly Activity and Patient Feedback */}
          <div className="grid gap-6 xl:grid-cols-3">
            {/* Monthly chart */}
            <section className="rounded-2xl border border-[#263653]/10 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-bold">
                    Monthly Appointment Activity
                  </h2>
                  <p className="mt-1 text-sm text-[#263653]/60">
                    Your consultation volume over time.
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-[#263653]/60">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B6B]" />
                  Appointments
                </div>
              </div>

              {monthlyAppointments.length === 0 ? (
                <div className="flex min-h-64 items-center justify-center text-sm text-[#263653]/50">
                  No monthly appointment data available yet.
                </div>
              ) : (
                <div className="mt-8 flex h-64 items-end gap-3 overflow-x-auto border-b border-[#263653]/10 pb-2 sm:gap-5">
                  {monthlyAppointments.map((item, index) => {
                    const count = Number(item.totalAppointments || 0);
                    const height = Math.max(
                      (count / maxAppointments) * 100,
                      count > 0 ? 5 : 0
                    );

                    return (
                      <div
                        key={item.month || index}
                        className="flex h-full min-w-10 flex-1 flex-col items-center justify-end gap-2"
                      >
                        <span className="text-xs font-bold text-[#263653]">
                          {count}
                        </span>

                        <div className="flex h-full w-full items-end justify-center">
                          <div
                            style={{ height: `${height}%` }}
                            className="w-full max-w-12 rounded-t-lg bg-[#FF6B6B] transition-all duration-500 hover:bg-[#e95757]"
                          />
                        </div>

                        <span className="whitespace-nowrap text-xs font-medium text-[#263653]/60">
                          {item.month}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Patient Feedback */}
            <section className="rounded-2xl border border-[#263653]/10 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2">
                <div className="rounded-xl bg-[#BFE8F5]/60 p-2.5 text-[#101B35]">
                  <Star size={20} />
                </div>
                <h2 className="text-lg font-bold">Patient Feedback</h2>
              </div>

              <div className="mt-8 text-center">
                <div className="text-5xl font-bold">
                  {Number(analytics.averageRating || 0).toFixed(1)}
                </div>

                <div className="mt-3 flex justify-center gap-1 text-[#FF6B6B]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={20}
                      fill={
                        star <= Number(analytics.averageRating || 0)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  ))}
                </div>

                <p className="mt-3 text-sm text-[#263653]/60">
                  Average patient rating
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between rounded-xl bg-[#F5F8FC] p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#BFE8F5]/60 p-2 text-[#101B35]">
                    <Users size={19} />
                  </div>
                  <span className="text-sm font-semibold">
                    Total Reviews
                  </span>
                </div>

                <span className="text-xl font-bold">
                  {formatNumber(analytics.totalReviews)}
                </span>
              </div>
            </section>
          </div>

          {/* Performance Summary */}
          <section className="rounded-2xl bg-[#101B35] p-6 text-white shadow-sm sm:p-7">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#BFE8F5]">
                  <TrendingUp size={17} />
                  Performance Overview
                </div>

                <h2 className="mt-3 text-xl font-bold sm:text-2xl">
                  Keep building patient trust.
                </h2>

                <p className="mt-2 max-w-xl text-sm leading-6 text-white/65">
                  Monitor your consultations, complete appointments, and
                  maintain excellent patient care through MediSync.
                </p>
              </div>

              <div className="shrink-0 rounded-2xl border border-white/10 bg-[#263653] p-5">
                <p className="text-xs text-white/60">Completed consultations</p>
                <p className="mt-2 text-3xl font-bold text-[#BFE8F5]">
                  {formatNumber(analytics.completedAppointments)}
                </p>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
