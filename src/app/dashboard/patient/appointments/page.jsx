
"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import Link from "next/link";

import {
  CalendarDays,
  Clock3,
  Stethoscope,
  ArrowRight,
  AlertTriangle,
  Loader2,
} from "lucide-react";

function getTodayDate() {
  const date = new Date();

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function AppointmentCard({ appointment, onCancel }) {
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

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="font-semibold text-navy">
          {appointment.doctorName}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {appointment.department}
        </p>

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
            statusStyles[appointment.status] ||
            "bg-slate-100 text-slate-600"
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

        {appointment.status === "Pending" &&
          appointment.paymentStatus === "Unpaid" && (
            <Link
              href="/dashboard/patient/payments"
              className="rounded-lg bg-coral px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#f05252]"
            >
              Go to Payments
            </Link>
          )}

        <p className="text-xs text-slate-500">{appointment.mode}</p>

        {canCancel && (
          <button
            type="button"
            onClick={() => onCancel(appointment)}
            className="rounded-lg border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
          >
            Cancel Appointment
          </button>
        )}
      </div>
    </div>
  );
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

export default function PatientAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [isCancelling, setIsCancelling] = useState(false);

  useEffect(() => {
  let ignore = false;

  const loadAppointments = async () => {
    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Unable to authenticate your request.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/patient/appointments`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load appointments.");
      }

      if (!ignore) {
        setAppointments(result.appointments || []);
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

  loadAppointments();

  return () => {
    ignore = true;
  };
}, []);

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

setAppointments((currentAppointments) =>
  currentAppointments.map((appointment) =>
    appointment._id === selectedAppointment._id
      ? { ...appointment, status: "Cancelled" }
      : appointment,
  ),
);

setSelectedAppointment(null);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsCancelling(false);
    }
  };

  const today = getTodayDate();

  const upcomingAppointments = appointments.filter(
    (appointment) =>
      ["Pending", "Confirmed", "In-Progress"].includes(
        appointment.status,
      ) && appointment.date >= today,
  );

  const recentAppointments = appointments.filter((appointment) =>
    ["Completed", "Cancelled"].includes(appointment.status),
  );

  return (
    <section className="min-h-full bg-soft-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-semibold text-coral">
            PATIENT PORTAL
          </p>

          <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
            My Appointments
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View and manage your upcoming and previous consultations.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-600">
            {error}
          </div>
        )}

        {/* Upcoming Appointments */}
        <div className="rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
            <h2 className="font-bold text-navy sm:text-lg">
              Upcoming Consultations
            </h2>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Your next scheduled doctor appointments.
            </p>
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
                />
              ))
            ) : (
              <EmptyState
                icon={CalendarDays}
                title="No upcoming consultations"
                description="You haven't booked any upcoming appointments yet."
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
