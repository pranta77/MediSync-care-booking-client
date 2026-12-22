
"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";

import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  XCircle,
  Stethoscope,
} from "lucide-react";

const overviewCards = [
  {
    title: "Total Appointments",
    key: "totalAppointments",
    description: "All your appointments",
    icon: CalendarDays,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Upcoming",
    key: "upcoming",
    description: "Your scheduled visits",
    icon: Clock3,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    title: "Completed",
    key: "completed",
    description: "Successfully completed",
    icon: CheckCircle2,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Cancelled",
    key: "cancelled",
    description: "Cancelled appointments",
    icon: XCircle,
    color: "bg-rose-50 text-rose-600",
  },
];

export default function PatientDashboardPage() {
  const [summary, setSummary] = useState({
    totalAppointments: 0,
    upcoming: 0,
    completed: 0,
    cancelled: 0,
  });

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
  let ignore = false;

  const loadSummary = async () => {
    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Unable to authenticate your request.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/patient/summary`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load dashboard summary.",
        );
      }

      if (!ignore) {
        setSummary(result.summary);
      }
    } catch (error) {
      if (!ignore) {
        setError(error.message);
      }
    } finally {
      if (!ignore) {
        setIsLoading(false);
      }
    }
  };

  loadSummary();

  return () => {
    ignore = true;
  };
}, []);

  return (
    <section className="min-h-full bg-soft-white">
      <div className="mx-auto max-w-7xl">
        {/* Dashboard Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-coral">
              PATIENT PORTAL
            </p>

            <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
              Patient Dashboard
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your appointments and healthcare activities.
            </p>
          </div>

          <Link
            href="/doctors"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-deep-slate"
          >
            <Stethoscope size={18} />
            Find a Specialist
          </Link>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
            {error}
          </div>
        )}

        {/* Overview Cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overviewCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {card.title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-navy">
                      {isLoading ? "..." : summary[card.key]}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${card.color}`}>
                    <Icon size={23} />
                  </div>
                </div>

                <p className="mt-3 text-xs text-slate-400">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
