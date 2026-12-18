
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Clock,
  GraduationCap,
  MapPin,
  Star,
  Stethoscope,
  UserRound,
  Wallet,
} from "lucide-react";
import Image from "next/image";

export default function DoctorDetailsPage() {
  const { id } = useParams();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  

  
useEffect(() => {
  if (!id) return;

  let ignore = false;

  fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/doctors/${id}`)
    .then(async (response) => {
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load doctor details.");
      }

      return data;
    })
    .then((data) => {
      if (ignore) return;

      setDoctor(data.doctor);
      setError("");
    })
    .catch((error) => {
      if (ignore) return;

      console.error("Doctor details error:", error);
      setDoctor(null);
      setError(error.message || "Something went wrong.");
    })
    .finally(() => {
      if (!ignore) {
        setLoading(false);
      }
    });

  return () => {
    ignore = true;
  };
}, [id]);


  if (loading) {
    return (
      <main className="min-h-screen bg-soft-white px-4 py-24">
        <div className="mx-auto max-w-5xl animate-pulse space-y-6">
          <div className="h-8 w-40 rounded-lg bg-slate-200" />
          <div className="h-72 rounded-3xl bg-slate-200" />
          <div className="h-40 rounded-3xl bg-slate-200" />
        </div>
      </main>
    );
  }

  if (error || !doctor) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-soft-white px-4">
        <div className="max-w-md text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <Stethoscope size={30} />
          </div>

          <h1 className="text-2xl font-bold text-navy">
            Doctor Not Found
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            {error || "This doctor profile is unavailable."}
          </p>

          <Link
            href="/doctors"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-deep-slate"
          >
            <ArrowLeft size={17} />
            Browse Doctors
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-soft-white px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl">
        {/* Back Navigation */}
        <Link
          href="/doctors"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-navy"
        >
          <ArrowLeft size={17} />
          Back to Specialists
        </Link>

        {/* Doctor Profile */}
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="h-2 bg-coral" />

          <div className="grid gap-8 p-6 sm:p-9 md:grid-cols-[220px_1fr] md:items-center">
            {/* Doctor Image */}
            <div className="flex justify-center md:justify-start">
              {doctor.profileImage ? (
                <Image
                  src={doctor.profileImage}
                  alt={doctor.fullName}
                  width={200}
                  height={200}
                  className="h-44 w-44 rounded-3xl object-cover ring-4 ring-ice/60"
                />
              ) : (
                <div className="flex h-44 w-44 items-center justify-center rounded-3xl bg-navy text-5xl font-bold text-white">
                  {doctor.fullName
                    .split(" ")
                    .map((word) => word[0])
                    .slice(0, 2)
                    .join("")}
                </div>
              )}
            </div>

            {/* Doctor Information */}
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-ice/50 px-3 py-1 text-xs font-semibold text-navy">
                  {doctor.department}
                </span>

                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <BadgeCheck size={14} />
                  Verified Specialist
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                {doctor.fullName}
              </h1>

              <p className="mt-2 text-lg font-medium text-slate-500">
                {doctor.specialization}
              </p>

              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <GraduationCap size={18} className="text-coral" />
                  {doctor.qualification}
                </span>

                <span className="flex items-center gap-2">
                  <Clock size={18} className="text-coral" />
                  {doctor.experience} Years Experience
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={18} className="text-coral" />
                  {doctor.location}
                </span>

                <span className="flex items-center gap-2">
                  <Star size={18} className="fill-amber-400 text-amber-400" />
                  {doctor.averageRating || "New"} ({doctor.totalReviews || 0} Reviews)
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Details and Booking */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
          {/* About Doctor */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-navy">
              About the Specialist
            </h2>

            <p className="mt-4 text-sm leading-8 text-slate-600">
              {doctor.bio || "No biography is available for this specialist yet."}
            </p>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <h3 className="flex items-center gap-2 font-bold text-navy">
                <MapPin size={19} className="text-coral" />
                Clinic Information
              </h3>

              <p className="mt-3 font-semibold text-slate-700">
                {doctor.clinicName || "Clinic information unavailable"}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                {doctor.location}
              </p>
            </div>
          </section>

          {/* Booking Card */}
          <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Consultation Fee
            </p>

            <div className="mt-2 flex items-center gap-2">
              <Wallet size={23} className="text-coral" />

              <span className="text-3xl font-bold text-navy">
                ৳{doctor.consultationFee.toLocaleString("en-BD")}
              </span>
            </div>

            <p className="mt-2 text-xs text-slate-400">
              Per consultation
            </p>

            <div className="my-6 space-y-4 border-y border-slate-100 py-5">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <CalendarDays size={18} className="text-coral" />
                Appointment scheduling available
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-600">
                <UserRound size={18} className="text-coral" />
                Verified healthcare professional
              </div>
            </div>

            <Link
              href={`/doctors/${doctor._id}/slots`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-coral px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#f45454]"
            >
              Book Appointment
              <ArrowRight size={18} />
            </Link>

            <p className="mt-4 text-center text-xs leading-5 text-slate-400">
              Choose an available consultation slot to continue.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
