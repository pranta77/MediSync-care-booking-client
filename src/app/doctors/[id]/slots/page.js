"use client";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Video,
  MapPin,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Stethoscope,
} from "lucide-react";

function formatDate(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export default function DoctorSlotsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [booking, setBooking] = useState(false);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState(null);

  useEffect(() => {
    if (!id) return;

    let ignore = false;

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/slots/${id}`)
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load available slots.");
        }

        return data;
      })
      .then((data) => {
        if (ignore) return;

        const availableSlots = data.slots || [];

        setSlots(availableSlots);

        if (availableSlots.length > 0) {
          setSelectedDate(availableSlots[0].date);
        }
      })
      .catch((error) => {
        if (ignore) return;

        console.error("Slots loading error:", error);
        setError(error.message || "Something went wrong.");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  const availableDates = [...new Set(slots.map((slot) => slot.date))];

  const filteredSlots = slots.filter((slot) => slot.date === selectedDate);

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setSelectedSlot(null);
  };

  const handleContinue = async () => {
    if (!selectedSlot || booking) return;

    try {
      setBooking(true);

      // Get the JWT from Better Auth
      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please log in to book an appointment.");
      }

      // Send the selected slot to the backend
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/patient/appointments`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${tokenData.token}`,
          },
          body: JSON.stringify({
            slotId: selectedSlot._id,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to book your appointment.");
      }

      toast.success("Appointment booked successfully!");

      router.push("/dashboard/patient");
    } catch (error) {
      console.error("Appointment booking error:", error);
      toast.error(error.message || "Something went wrong.");
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Loader2 className="mx-auto mb-3 h-10 w-10 animate-spin text-coral" />
          <p className="font-medium text-deep-slate">
            Loading available appointments...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl items-center justify-center px-4">
        <div className="w-full rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
          <AlertCircle className="mx-auto mb-3 h-10 w-10 text-red-500" />
          <h2 className="text-xl font-bold text-navy">
            Unable to Load Slots
          </h2>
          <p className="mt-2 text-sm text-slate-500">{error}</p>

          <button
            onClick={() => window.location.reload()}
            className="mt-5 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-deep-slate"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl items-center justify-center px-4">
        <div className="w-full rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm">
          <CalendarDays className="mx-auto mb-3 h-10 w-10 text-slate-400" />
          <h2 className="text-xl font-bold text-navy">
            No Available Appointments
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            This doctor currently has no available appointment slots. Please
            check again later.
          </p>

          <Link
            href={`/doctors/${id}`}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-deep-slate"
          >
            <ArrowLeft size={16} />
            Back to Doctor
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-soft-white px-4 py-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <Link
          href={`/doctors/${id}`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-deep-slate transition hover:text-coral"
        >
          <ArrowLeft size={17} />
          Back to Doctor Details
        </Link>

        <div className="mb-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-ice/50 px-4 py-2 text-sm font-semibold text-navy">
            <Stethoscope size={16} />
            Appointment Booking
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Choose Your Appointment
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
            Select an available date and time slot to continue with your
            consultation booking.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Slot Selection */}
          <section className="space-y-6 lg:col-span-2">
            {/* Date Selection */}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-ice/50 p-3 text-navy">
                  <CalendarDays size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-navy">
                    Select a Date
                  </h2>
                  <p className="text-sm text-slate-500">
                    Available appointment dates
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {availableDates.map((date) => (
                  <button
                    key={date}
                    onClick={() => handleDateChange(date)}
                    className={`rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                      selectedDate === date
                        ? "border-navy bg-navy text-white"
                        : "border-slate-200 bg-white text-deep-slate hover:border-coral"
                    }`}
                  >
                    {formatDate(date)}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot Selection */}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-coral/10 p-3 text-coral">
                  <Clock size={22} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-navy">
                    Available Time Slots
                  </h2>
                  <p className="text-sm text-slate-500">
                    Choose your preferred consultation time
                  </p>
                </div>
              </div>

              {filteredSlots.length === 0 ? (
                <p className="rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-500">
                  No available slots for this date.
                </p>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {filteredSlots.map((slot) => (
                    <button
                      key={slot._id}
                      onClick={() => setSelectedSlot(slot)}
                      className={`rounded-xl border p-4 text-left transition ${
                        selectedSlot?._id === slot._id
                          ? "border-coral bg-coral/5 ring-2 ring-coral/20"
                          : "border-slate-200 hover:border-ice hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-navy">
                            {slot.startTime} - {slot.endTime}
                          </p>

                          <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                            {slot.mode === "Online" ? (
                              <Video size={15} />
                            ) : (
                              <MapPin size={15} />
                            )}

                            {slot.mode}
                          </p>
                        </div>

                        {selectedSlot?._id === slot._id && (
                          <CheckCircle2
                            size={22}
                            className="shrink-0 text-coral"
                          />
                        )}
                      </div>

                      <p className="mt-3 text-sm font-semibold text-deep-slate">
                        ৳{slot.consultationFee}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Booking Summary */}
          <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
            <h2 className="text-lg font-bold text-navy">
              Booking Summary
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Review your selected appointment.
            </p>

            <div className="my-5 border-t border-slate-100" />

            {selectedSlot ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Doctor
                  </p>
                  <p className="mt-1 font-semibold text-navy">
                    {selectedSlot.doctorName}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Department
                  </p>
                  <p className="mt-1 font-semibold text-navy">
                    {selectedSlot.department}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Date
                  </p>
                  <p className="mt-1 font-semibold text-navy">
                    {formatDate(selectedSlot.date)}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Time
                  </p>
                  <p className="mt-1 font-semibold text-navy">
                    {selectedSlot.startTime} - {selectedSlot.endTime}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Consultation Mode
                  </p>
                  <p className="mt-1 font-semibold text-navy">
                    {selectedSlot.mode}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4">
                  <p className="text-sm text-slate-500">Consultation Fee</p>
                  <p className="mt-1 text-2xl font-bold text-navy">
                    ৳{selectedSlot.consultationFee}
                  </p>
                </div>

                <button
                  onClick={handleContinue}
                  disabled={booking || !selectedSlot}
                  className="w-full rounded-xl bg-coral px-5 py-3.5 font-semibold text-white transition hover:bg-[#f45b5b] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {booking ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 size={18} className="animate-spin" />
                      Booking...
                    </span>
                  ) : (
                    "Confirm Appointment"
                  )}
                </button>

                <p className="text-center text-xs leading-5 text-slate-400">
                  Your appointment is not booked until you confirm it.
                </p>
              </div>
            ) : (
              <div className="py-8 text-center">
                <CalendarDays className="mx-auto mb-3 h-9 w-9 text-slate-300" />
                <p className="text-sm font-medium text-slate-500">
                  Select a date and time slot to see your booking summary.
                </p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
