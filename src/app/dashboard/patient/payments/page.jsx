"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

import {
  ReceiptText,
  Download,
  Loader2,
  CreditCard,
  CalendarDays,
} from "lucide-react";

export default function PatientPaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [unpaidAppointments, setUnpaidAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPayingId, setIsPayingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const loadPaymentData = async () => {
      try {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
          throw new Error("Unable to authenticate your request.");
        }

        const headers = {
          Authorization: `Bearer ${data.token}`,
        };

        const [paymentsResponse, appointmentsResponse] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payments/history`, {
            headers,
          }),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/patient/appointments`, {
            headers,
          }),
        ]);

        const paymentsResult = await paymentsResponse.json();
        const appointmentsResult = await appointmentsResponse.json();

        if (!paymentsResponse.ok || !paymentsResult.success) {
          throw new Error(
            paymentsResult.message || "Failed to load payment history.",
          );
        }

        if (!appointmentsResponse.ok || !appointmentsResult.success) {
          throw new Error(
            appointmentsResult.message || "Failed to load appointments.",
          );
        }

        if (ignore) return;

        setPayments(paymentsResult.payments || []);

        setUnpaidAppointments(
          (appointmentsResult.appointments || []).filter(
            (appointment) =>
              appointment.status === "Pending" &&
              appointment.paymentStatus === "Unpaid",
          ),
        );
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

    loadPaymentData();

    return () => {
      ignore = true;
    };
  }, []);

  // Stripe Checkout
  const handlePayment = async (appointment) => {
    try {
      setIsPayingId(appointment._id);

      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Unable to authenticate your request.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/payments/create-checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify({
            appointmentId: appointment._id,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to create payment session.");
      }
      if (!result.checkoutUrl) {
        throw new Error("Payment checkout URL was not received.");
      }

      window.location.assign(result.checkoutUrl);
    } catch (error) {
      toast.error(error.message);
      setIsPayingId(null);
    }
  };

  // Download Payment Receipt
  const handleDownloadReceipt = (payment) => {
    const receipt = `
MediSync - Payment Receipt
--------------------------
Transaction ID: ${payment.transactionId}
Booking Reference: ${payment.bookingReference}
Amount: ${payment.currency} ${payment.amount}
Payment Status: ${payment.paymentStatus}
Payment Date: ${new Date(payment.timestamp).toLocaleString()}
Paid At: ${
      payment.paidAt ? new Date(payment.paidAt).toLocaleString() : "Not paid"
    }
Payment Intent: ${payment.paymentIntentId || "N/A"}
--------------------------
Thank you for using MediSync.
`;

    const blob = new Blob([receipt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `MediSync-Receipt-${payment._id}.txt`;
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="min-h-full bg-soft-white">
      <div className="mx-auto max-w-7xl">
        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-coral">PATIENT PORTAL</p>

          <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
            Payment History
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your consultation payments and download receipts.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
            {error}
          </div>
        )}

        {/* Unpaid Appointments */}
        <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
            <div>
              <h2 className="font-bold text-navy sm:text-lg">
                Pending Payments
              </h2>

              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Complete payment for your unpaid consultations.
              </p>
            </div>

            <CreditCard className="text-deep-slate" size={22} />
          </div>

          <div className="space-y-4 p-5 sm:p-6">
            {isLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="animate-spin text-navy" size={28} />
              </div>
            ) : unpaidAppointments.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                You have no pending payments.
              </p>
            ) : (
              unpaidAppointments.map((appointment) => (
                <div
                  key={appointment._id}
                  className="flex flex-col gap-4 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-navy">
                      {appointment.doctorName}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {appointment.department}
                    </p>

                    <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                      <CalendarDays size={14} />
                      {new Date(
                        `${appointment.date}T00:00:00`,
                      ).toLocaleDateString("en-BD", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-col sm:items-end">
                    <p className="font-bold text-navy">
                      ৳
                      {Number(appointment.consultationFee).toLocaleString(
                        "en-BD",
                      )}
                    </p>

                    <button
                      type="button"
                      onClick={() => handlePayment(appointment)}
                      disabled={isPayingId === appointment._id}
                      className="inline-flex items-center gap-2 rounded-lg bg-coral px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#f05252] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isPayingId === appointment._id ? (
                        <>
                          <Loader2 size={15} className="animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <CreditCard size={15} />
                          Pay Now
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Payment History */}
        <div className="mt-8 rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
            <div>
              <h2 className="font-bold text-navy sm:text-lg">
                Transaction Records
              </h2>

              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Review your consultation payment transactions.
              </p>
            </div>

            <ReceiptText className="text-deep-slate" size={22} />
          </div>

          <div className="p-5 sm:p-6">
            {isLoading ? (
              <div className="flex justify-center py-10">
                <Loader2 className="animate-spin text-navy" size={28} />
              </div>
            ) : payments.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
                <div className="mb-4 rounded-2xl bg-[#EAF4FA] p-4">
                  <ReceiptText size={30} className="text-deep-slate" />
                </div>

                <h3 className="text-lg font-semibold text-navy">
                  No payment records
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                  Your payment transactions will appear here after booking a
                  consultation.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {payments.map((payment) => (
                  <div
                    key={payment._id}
                    className="flex flex-col gap-4 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-navy">
                          {payment.currency}{" "}
                          {Number(payment.amount).toLocaleString("en-BD")}
                        </span>

                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            payment.paymentStatus === "Paid"
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-700"
                          }`}
                        >
                          {payment.paymentStatus}
                        </span>
                      </div>

                      <p className="mt-2 break-all text-xs text-slate-500">
                        Transaction: {payment.transactionId}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Date: {new Date(payment.timestamp).toLocaleString()}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Booking ID: {payment.bookingReference}
                      </p>
                    </div>

                    {payment.paymentStatus === "Paid" && (
                      <button
                        type="button"
                        onClick={() => handleDownloadReceipt(payment)}
                        className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-deep-slate"
                      >
                        <Download size={16} />
                        Download Receipt
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
