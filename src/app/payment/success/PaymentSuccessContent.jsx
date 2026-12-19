
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import Link from "next/link";

export default function PaymentSuccessContent() {
  const searchParams = useSearchParams();

  const [status, setStatus] = useState("verifying");
  const [message, setMessage] = useState("Verifying your payment...");

  useEffect(() => {
    let isMounted = true;

    const verifyPayment = async () => {
      try {
        const sessionId = searchParams.get("session_id");

        if (!sessionId) {
          throw new Error("Payment session ID is missing.");
        }

        const { data, error } = await authClient.token();

        if (error || !data?.token) {
          throw new Error("Please log in to verify your payment.");
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/payments/verify-session`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${data.token}`,
            },
            body: JSON.stringify({ sessionId }),
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Payment verification failed."
          );
        }

        if (isMounted) {
          setStatus("success");
          setMessage("Your payment has been verified successfully!");
        }
      } catch (error) {
        if (isMounted) {
          setStatus("error");
          setMessage(error.message);
        }
      }
    };

    verifyPayment();

    return () => {
      isMounted = false;
    };
  }, [searchParams]);

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-soft-white px-4 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-sm">
        {status === "verifying" && (
          <Loader2 size={65} className="mx-auto animate-spin text-navy" />
        )}

        {status === "success" && (
          <CheckCircle2 size={65} className="mx-auto text-emerald-500" />
        )}

        {status === "error" && (
          <XCircle size={65} className="mx-auto text-rose-500" />
        )}

        <h1 className="mt-6 text-2xl font-bold text-navy">
          {status === "verifying"
            ? "Verifying Payment"
            : status === "success"
              ? "Payment Successful"
              : "Payment Verification Failed"}
        </h1>

        <p className="mt-4 text-sm leading-6 text-slate-500">
          {message}
        </p>

        {status !== "verifying" && (
          <Link
            href="/dashboard/patient"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Go to Dashboard
          </Link>
        )}
      </div>
    </section>
  );
}
