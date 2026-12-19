
"use client";

import { XCircle, ArrowLeft, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function CancelPaymentContent() {
  const searchParams = useSearchParams();
  const appointmentId = searchParams.get("appointment_id");

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-soft-white px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-sm">
        <XCircle size={65} className="mx-auto text-rose-500" />

        <h1 className="mt-6 text-2xl font-bold text-navy">
          Payment Cancelled
        </h1>

        <p className="mt-4 text-sm leading-6 text-slate-500">
          Your payment was not completed. Your appointment remains unpaid.
          You can return to your dashboard and try again.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>

          {appointmentId && (
            <Link
             href="/dashboard/patient"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-navy transition hover:bg-slate-50"
            >
              <RefreshCw size={17} />
              Try Again
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
