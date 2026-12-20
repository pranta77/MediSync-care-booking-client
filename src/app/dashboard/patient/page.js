"use client";

import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import Link from "next/link";

import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Stethoscope,
  ReceiptText,
  AlertTriangle,
  Loader2,
  Download,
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

function getTodayDate() {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
      <div className="mb-4 rounded-2xl bg-[#EAF4FA] p-4">
        <Icon size={30} className="text-deep-slate" />
      </div>

      <h3 className="text-lg font-semibold text-navy">{title}</h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        {description}
      </p>

      {action && (
        <Link
          href="/doctors"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-deep-slate"
        >
          {action}
          <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}

function AppointmentCard({
  appointment,
  onCancel,
  isCancelling,
  onPay,
  isPaying,
}) {
  const statusStyles = {
    Pending: "bg-amber-50 text-amber-700",
    Confirmed: "bg-blue-50 text-blue-700",
    "In-Progress": "bg-cyan-50 text-cyan-700",
    Completed: "bg-emerald-50 text-emerald-700",
    Cancelled: "bg-rose-50 text-rose-700",
  };

  const formattedDate = new Date(
    `${appointment.date}T00:00:00`,
  ).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const canCancel =
    appointment.status === "Pending" &&
    appointment.date >= getTodayDate() &&
    appointment.paymentStatus !== "Paid";

  const canPay =
    appointment.status === "Pending" && appointment.paymentStatus === "Unpaid";

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="font-semibold text-navy">{appointment.doctorName}</h3>

        <p className="mt-1 text-sm text-slate-500">{appointment.department}</p>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={14} />
            {formattedDate}
          </span>

          <span className="flex items-center gap-1.5">
            <Clock3 size={14} />
            {appointment.startTime} - {appointment.endTime}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-col sm:items-end">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            statusStyles[appointment.status] || "bg-slate-100 text-slate-600"
          }`}
        >
          {appointment.status}
        </span>

        <p className="text-sm font-bold text-navy">
          ৳{appointment.consultationFee}
        </p>
        {appointment.paymentStatus && (
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              appointment.paymentStatus === "Paid"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {appointment.paymentStatus}
          </span>
        )}

        {canPay && (
          <button
            type="button"
            onClick={() => onPay(appointment)}
            disabled={isPaying}
            className="rounded-lg bg-coral px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#f05252] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPaying ? "Processing..." : "Pay Now"}
          </button>
        )}

        <p className="text-xs text-slate-500">{appointment.mode}</p>

        {canCancel && (
          <button
            type="button"
            onClick={() => onCancel(appointment)}
            disabled={isCancelling}
            className="rounded-lg border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel Appointment
          </button>
        )}
      </div>
    </div>
  );
}

export default function PatientDashboardPage() {
  const [summary, setSummary] = useState({
    totalAppointments: 0,
    upcoming: 0,
    completed: 0,
    cancelled: 0,
  });

  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isCancelling, setIsCancelling] = useState(false);
  const [isPayingId, setIsPayingId] = useState(null);
  const [payments, setPayments] = useState([]);
  const [isPaymentsLoading, setIsPaymentsLoading] = useState(true);

  // Fetch dashboard information
  const fetchDashboardData = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) setIsLoading(true);

      setError("");

      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Unable to authenticate your request.");
      }

      const headers = {
        Authorization: `Bearer ${data.token}`,
      };

      const [summaryResponse, appointmentsResponse, paymentsResponse] =
        await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/patient/summary`, {
            headers,
          }),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/patient/appointments`, {
            headers,
          }),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/payments/history`, {
            headers,
          }),
        ]);

      const summaryResult = await summaryResponse.json();
      const appointmentsResult = await appointmentsResponse.json();
      const paymentsResult = await paymentsResponse.json();

      if (!summaryResponse.ok || !summaryResult.success) {
        throw new Error(
          summaryResult.message || "Failed to load dashboard summary.",
        );
      }

      if (!appointmentsResponse.ok || !appointmentsResult.success) {
        throw new Error(
          appointmentsResult.message || "Failed to load appointments.",
        );
      }

      if (!paymentsResponse.ok || !paymentsResult.success) {
        throw new Error(
          paymentsResult.message || "Failed to load payment history.",
        );
      }

      setSummary(summaryResult.summary);
      setAppointments(appointmentsResult.appointments || []);
      setPayments(paymentsResult.payments || []);
    } catch (error) {
      setError(error.message);
    } finally {
      if (showLoading) setIsLoading(false);
      setIsPaymentsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadDashboard = async () => {
      if (!isMounted) return;

      await fetchDashboardData();
    };

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, [fetchDashboardData]);

  // Cancel appointment
  const handleCancelAppointment = async () => {
    if (!selectedAppointment) return;

    try {
      setIsCancelling(true);

      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Unable to authenticate your request.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/patient/appointments/${selectedAppointment._id}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to cancel appointment.");
      }

      toast.success("Appointment cancelled successfully!");

      setSelectedAppointment(null);

      await fetchDashboardData(false);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsCancelling(false);
    }
  };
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

      window.location.href = result.checkoutUrl;
    } catch (error) {
      toast.error(error.message);
      setIsPayingId(null);
    }
  };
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
  const today = getTodayDate();

  const upcomingAppointments = appointments.filter(
    (appointment) =>
      ["Pending", "Confirmed", "In-Progress"].includes(appointment.status) &&
      appointment.date >= today,
  );

  const recentAppointments = appointments.filter((appointment) =>
    ["Completed", "Cancelled"].includes(appointment.status),
  );

  return (
    <section className="min-h-screen bg-soft-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Dashboard Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-coral">PATIENT PORTAL</p>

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

        {/* Upcoming Consultations */}
        <div className="mt-8 rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
            <div>
              <h2 className="font-bold text-navy sm:text-lg">
                Upcoming Consultations
              </h2>

              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Your next scheduled doctor appointments.
              </p>
            </div>

            <CalendarDays className="text-deep-slate" size={22} />
          </div>

          <div className="space-y-4 p-5 sm:p-6">
            {isLoading ? (
              <p className="py-8 text-center text-sm text-slate-500">
                Loading your appointments...
              </p>
            ) : upcomingAppointments.length > 0 ? (
              upcomingAppointments.map((appointment) => (
                <AppointmentCard
                  key={appointment._id}
                  appointment={appointment}
                  onCancel={setSelectedAppointment}
                  isCancelling={isCancelling}
                  onPay={handlePayment}
                  isPaying={isPayingId === appointment._id}
                />
              ))
            ) : (
              <EmptyState
                icon={CalendarDays}
                title="No upcoming consultations"
                description="You haven't booked any upcoming appointments yet. Find a specialist and schedule your first consultation."
                action="Explore Specialists"
              />
            )}
          </div>
        </div>

        {/* Recent Appointments */}
        <div className="mt-8 rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
            <h2 className="font-bold text-navy sm:text-lg">
              Recent Appointments
            </h2>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              View your previous consultation records.
            </p>
          </div>

          <div className="space-y-4 p-5 sm:p-6">
            {isLoading ? (
              <p className="py-8 text-center text-sm text-slate-500">
                Loading appointment history...
              </p>
            ) : recentAppointments.length > 0 ? (
              recentAppointments.map((appointment) => (
                <AppointmentCard
                  key={appointment._id}
                  appointment={appointment}
                />
              ))
            ) : (
              <EmptyState
                icon={Stethoscope}
                title="No appointment history"
                description="Your completed and cancelled appointments will appear here."
              />
            )}
          </div>
        </div>

        {/* Payment History */}
        <div className="mt-8 rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
            <h2 className="font-bold text-[#101B35] sm:text-lg">
              Payment History
            </h2>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Track your consultation payments and download receipts.
            </p>
          </div>

          <div className="p-5 sm:p-6">
            {isPaymentsLoading ? (
              <div className="flex justify-center py-10">
                <Loader2 className="animate-spin text-[#101B35]" size={28} />
              </div>
            ) : payments.length === 0 ? (
              <EmptyState
                icon={ReceiptText}
                title="No payment records"
                description="Your payment transactions will appear here after booking a consultation."
              />
            ) : (
              <div className="space-y-4">
                {payments.map((payment) => (
                  <div
                    key={payment._id}
                    className="flex flex-col gap-4 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#101B35]">
                          ৳{Number(payment.amount).toLocaleString("en-BD")}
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
                        onClick={() => handleDownloadReceipt(payment)}
                        className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#101B35] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#263653]"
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

      {/* Cancellation Confirmation Dialog */}
      {selectedAppointment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 px-4 py-6 backdrop-blur-sm"
          onClick={() => {
            if (!isCancelling) setSelectedAppointment(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-dialog-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <AlertTriangle size={25} />
            </div>

            <h2
              id="cancel-dialog-title"
              className="text-xl font-bold text-navy"
            >
              Cancel Appointment?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Are you sure you want to cancel your appointment with{" "}
              <span className="font-semibold text-navy">
                {selectedAppointment.doctorName}
              </span>
              ? This action will release your reserved consultation slot.
            </p>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={isCancelling}
                onClick={() => setSelectedAppointment(null)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Keep Appointment
              </button>

              <button
                type="button"
                disabled={isCancelling}
                onClick={handleCancelAppointment}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isCancelling ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Cancelling...
                  </>
                ) : (
                  "Yes, Cancel"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
