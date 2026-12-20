
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Users,
  Wallet,
  CalendarCheck,
  Stethoscope,
  RefreshCw,
  TrendingUp,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function AdminDashboardPage() {
  const [analytics, setAnalytics] = useState({
    totalUsers: 0,
    totalRevenue: 0,
    activeAppointments: 0,
    topSpecialties: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchAnalytics = useCallback(async (showLoading = true) => {
    if (showLoading) setIsLoading(true);
    setError("");

    try {
      const { data, error: tokenError } = await authClient.token();

      if (tokenError || !data?.token) {
        throw new Error("Authentication failed. Please sign in again.");
      }

      const response = await fetch(`${API_URL}/api/analytics/admin`, {
        headers: {
          Authorization: `Bearer ${data.token}`,
        },
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load admin analytics.");
      }

      setAnalytics(result.analytics);
    } catch (error) {
      setError(error.message);
      toast.error(error.message);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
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

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchAnalytics(false);
  };

  const stats = [
    {
      label: "Total Users",
      value: analytics.totalUsers,
      icon: Users,
      description: "Registered platform users",
    },
    {
      label: "Platform Revenue",
      value: `৳${Number(analytics.totalRevenue).toLocaleString("en-BD")}`,
      icon: Wallet,
      description: "Total paid transactions",
    },
    {
      label: "Active Appointments",
      value: analytics.activeAppointments,
      icon: CalendarCheck,
      description: "Ongoing and upcoming bookings",
    },
    {
      label: "Top Specialties",
      value: analytics.topSpecialties.length,
      icon: Stethoscope,
      description: "Available doctor departments",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#101B35]" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-[#FF6B6B]">
            ADMINISTRATION
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[#101B35] sm:text-3xl">
            Admin Overview
          </h1>
          <p className="mt-2 text-sm text-[#263653]">
            Monitor your MediSync healthcare platform.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#101B35] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#263653] disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={isRefreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-[#FF6B6B]/30 bg-[#FF6B6B]/10 p-4 text-sm text-[#101B35]">
          <AlertCircle size={20} className="shrink-0 text-[#FF6B6B]" />
          <span>{error}</span>
          <button
            onClick={handleRefresh}
            className="ml-auto font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#BFE8F5] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#BFE8F5]/50 text-[#101B35]">
                  <Icon size={23} />
                </div>
                <TrendingUp size={18} className="text-[#263653]/50" />
              </div>

              <p className="mt-5 text-sm font-medium text-[#263653]">
                {stat.label}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#101B35]">
                {stat.value}
              </h2>
              <p className="mt-2 text-xs text-[#263653]/70">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Top Specialties */}
      <section className="rounded-2xl border border-[#BFE8F5] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-[#101B35]">
            Top Specialties
          </h2>
          <p className="mt-1 text-sm text-[#263653]">
            Departments ranked by approved and active doctors.
          </p>
        </div>

        {analytics.topSpecialties.length === 0 ? (
          <div className="rounded-xl bg-[#F5F8FC] px-4 py-10 text-center">
            <Stethoscope
              size={32}
              className="mx-auto text-[#263653]/50"
            />
            <p className="mt-3 font-semibold text-[#101B35]">
              No specialties available yet
            </p>
            <p className="mt-1 text-sm text-[#263653]">
              Approved and active doctors will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {analytics.topSpecialties.map((specialty, index) => (
              <div
                key={specialty.specialty || index}
                className="flex items-center justify-between gap-4 rounded-xl bg-[#F5F8FC] p-4"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#BFE8F5] text-sm font-bold text-[#101B35]">
                    {index + 1}
                  </span>
                  <span className="font-semibold text-[#101B35]">
                    {specialty.specialty || "Other"}
                  </span>
                </div>

                <span className="text-sm font-semibold text-[#263653]">
                  {specialty.totalDoctors} doctors
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
