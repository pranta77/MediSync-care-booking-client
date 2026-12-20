
"use client";

import { useEffect, useState } from "react";
import {
  CalendarCheck,
  CalendarDays,
  CheckCircle,
  Wallet,
  Star,
  MessageSquare,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function OperatorDashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        setError("");

        // Get the logged-in user's JWT
        const { data } = await authClient.token();

        if (!data?.token) {
          throw new Error("Authentication failed. Please log in again.");
        }

        // Fetch operator analytics
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/analytics/operator`,
          {
            headers: {
              Authorization: `Bearer ${data.token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load analytics.");
        }

        setAnalytics(result.analytics);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const stats = [
    {
      title: "Total Appointments",
      value: analytics?.totalAppointments,
      icon: CalendarCheck,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Today's Appointments",
      value: analytics?.todayAppointments,
      icon: CalendarDays,
      color: "text-teal-600",
      bg: "bg-teal-50",
    },
    {
      title: "Completed Appointments",
      value: analytics?.completedAppointments,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Total Revenue",
      value: `৳${Number(analytics?.totalRevenue || 0).toLocaleString("en-BD")}`,
      icon: Wallet,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <p className="text-deep-slate">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="font-medium text-red-600">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-midnight-navy px-5 py-2 text-sm text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  const monthlyAppointments = analytics.monthlyAppointments || [];
  const maxAppointments = Math.max(
    ...monthlyAppointments.map((item) => item.totalAppointments),
    1
  );

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-midnight-navy sm:text-3xl">
          Welcome to your Dashboard
        </h1>
        <p className="mt-2 text-sm text-deep-slate">
          Manage your schedule, patients, and consultations from here.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}
              >
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>

              <p className="mt-5 text-sm text-deep-slate">
                {stat.title}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-midnight-navy">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Monthly Appointments and Reviews */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-bold text-midnight-navy">
            Monthly Appointments
          </h2>
          <p className="mt-1 text-sm text-deep-slate">
            Your appointment activity over the last six months.
          </p>

          {monthlyAppointments.length === 0 ? (
            <div className="flex h-48 items-center justify-center">
              <p className="text-sm text-deep-slate">
                No monthly appointment data available.
              </p>
            </div>
          ) : (
            <div className="mt-8 space-y-5">
              {monthlyAppointments.map((item) => (
                <div key={item.month}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-deep-slate">
                      {new Date(
                        `${item.month}-01T00:00:00`
                      ).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    <span className="font-semibold text-midnight-navy">
                      {item.totalAppointments}
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-teal-500"
                      style={{
                        width: `${(item.totalAppointments / maxAppointments) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Doctor Reviews */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-midnight-navy">
            Patient Feedback
          </h2>
          <p className="mt-1 text-sm text-deep-slate">
            Your overall patient ratings.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <div className="rounded-xl bg-orange-50 p-3">
              <Star className="h-7 w-7 fill-orange-400 text-orange-400" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-midnight-navy">
                {Number(analytics.averageRating || 0).toFixed(1)}
              </h3>
              <p className="text-sm text-deep-slate">
                Average Rating
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
            <MessageSquare className="h-5 w-5 text-teal-600" />
            <p className="text-sm text-deep-slate">
              Total Reviews:{" "}
              <span className="font-semibold text-midnight-navy">
                {analytics.totalReviews}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
