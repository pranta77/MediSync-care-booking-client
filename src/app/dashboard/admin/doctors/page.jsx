
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  Loader2,
  Stethoscope,
  Search,
  FileText,
  MapPin,
  BadgeCheck,
  ShieldCheck,
  ShieldAlert,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function AdminDoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [search, setSearch] = useState("");

  const fetchDoctors = useCallback(async () => {
    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication failed. Please sign in again.");
      }

      const response = await fetch(`${API_URL}/api/doctors/admin/all`, {
        headers: {
          Authorization: `Bearer ${data.token}`,
        },
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load doctors.");
      }

      setDoctors(result.doctors);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
  let isMounted = true;

  Promise.resolve().then(() => {
    if (isMounted) {
      fetchDoctors();
    }
  });

  return () => {
    isMounted = false;
  };
}, [fetchDoctors]);

  const handleVerification = async (doctor) => {
    const isVerified = !doctor.isVerified;

    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication failed. Please sign in again.");
      }

      const response = await fetch(
        `${API_URL}/api/doctors/admin/${doctor._id}/verification`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify({ isVerified }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update verification.");
      }

      setDoctors((prev) =>
        prev.map((item) =>
          item._id === doctor._id ? { ...item, isVerified } : item
        )
      );

      toast.success(result.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDoctorStatus = async (doctor) => {
    const isActive = !doctor.isActive;

    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication failed. Please sign in again.");
      }

      const response = await fetch(
        `${API_URL}/api/doctors/admin/${doctor._id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify({ isActive }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update doctor status.");
      }

      setDoctors((prev) =>
        prev.map((item) =>
          item._id === doctor._id ? { ...item, isActive } : item
        )
      );

      toast.success(result.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const filteredDoctors = doctors.filter((doctor) =>
    `${doctor.fullName} ${doctor.email} ${doctor.specialization} ${doctor.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchDoctors();
  };

  const activeDoctors = doctors.filter((doctor) => doctor.isActive).length;
  const pendingDoctors = doctors.filter(
    (doctor) => doctor.verificationStatus === "pending"
  ).length;
  const verifiedDoctors = doctors.filter((doctor) => doctor.isVerified).length;

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-navy" />
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-coral">
            ADMINISTRATION
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            Doctor Management
          </h1>

          <p className="mt-2 text-sm text-deep-slate/70">
            Manage doctor profiles, verification and account access.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-deep-slate disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={isRefreshing ? "animate-spin" : ""}
          />
          Refresh Doctors
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Doctors",
            value: doctors.length,
            icon: Stethoscope,
            color: "bg-[#BFE8F5]/50",
          },
          {
            label: "Active Accounts",
            value: activeDoctors,
            icon: Users,
            color: "bg-green-50",
          },
          {
            label: "Pending Reviews",
            value: pendingDoctors,
            icon: ShieldAlert,
            color: "bg-orange-50",
          },
          {
            label: "Verified Doctors",
            value: verifiedDoctors,
            icon: BadgeCheck,
            color: "bg-blue-50",
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-ice bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-deep-slate/70">
                    {stat.label}
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-navy">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color} text-navy`}
                >
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-ice bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-navy">All Doctor Profiles</h2>
            <p className="mt-1 text-xs text-deep-slate/60">
              {filteredDoctors.length} of {doctors.length} doctors
            </p>
          </div>

          <div className="relative w-full sm:max-w-md">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-deep-slate/50"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email or specialty..."
              className="w-full rounded-xl border border-ice bg-soft-white py-3 pl-11 pr-4 text-sm text-navy outline-none transition placeholder:text-deep-slate/50 focus:border-navy focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Doctor Cards */}
      {filteredDoctors.length === 0 ? (
        <div className="rounded-2xl border border-ice bg-white px-5 py-16 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-ice/50 text-navy">
            <Stethoscope size={30} />
          </div>

          <h3 className="mt-4 font-bold text-navy">
            No doctors found
          </h3>

          <p className="mt-2 text-sm text-deep-slate/70">
            Try another search or check back later.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 xl:grid-cols-2">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor._id}
              className="overflow-hidden rounded-2xl border border-ice bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Profile */}
              <div className="flex items-start gap-4 p-5 sm:p-6">
                {doctor.profileImage ? (
                  <Image
                    src={doctor.profileImage}
                    alt={doctor.fullName}
                    width={300}
                    height={30}
                    className="h-16 w-16 shrink-0 rounded-2xl border border-ice object-cover sm:h-20 sm:w-20"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-ice text-2xl font-bold text-navy sm:h-20 sm:w-20">
                    {doctor.fullName?.charAt(0) || "D"}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-navy">
                      {doctor.fullName}
                    </h3>

                    {doctor.isVerified && (
                      <BadgeCheck size={19} className="text-blue-500" />
                    )}
                  </div>

                  <p className="mt-1 break-all text-sm text-deep-slate/70">
                    {doctor.email}
                  </p>

                  <p className="mt-3 font-semibold text-coral">
                    {doctor.specialization}
                  </p>

                  <div className="mt-2 flex items-center gap-1.5 text-xs text-deep-slate/70">
                    <MapPin size={14} />
                    {doctor.location || "Location not provided"}
                  </div>
                </div>
              </div>

              {/* Doctor Details */}
              <div className="border-t border-ice px-5 py-4 sm:px-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-deep-slate/60">
                      Department
                    </p>
                    <p className="mt-1 text-sm font-semibold text-navy">
                      {doctor.department || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-deep-slate/60">
                      Qualification
                    </p>
                    <p className="mt-1 text-sm font-semibold text-navy">
                      {doctor.qualification || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-deep-slate/60">
                      Experience
                    </p>
                    <p className="mt-1 text-sm font-semibold text-navy">
                      {doctor.experience ?? 0} years
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-deep-slate/60">
                      Consultation Fee
                    </p>
                    <p className="mt-1 text-sm font-semibold text-navy">
                      ৳{Number(doctor.consultationFee || 0).toLocaleString("en-BD")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status and Actions */}
              <div className="border-t border-ice bg-soft-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-ice px-3 py-1.5 text-xs font-semibold capitalize text-navy">
                    {doctor.verificationStatus}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      doctor.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {doctor.isActive ? "Active Account" : "Suspended"}
                  </span>

                  {doctor.isVerified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-semibold text-blue-700">
                      <ShieldCheck size={13} />
                      Verified Badge
                    </span>
                  )}
                </div>

                {/* License Document */}
                <div className="mt-4">
                  {doctor.licenseDocumentUrl ? (
                    <a
                      href={doctor.licenseDocumentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition hover:text-coral"
                    >
                      <FileText size={17} />
                      View Medical License
                    </a>
                  ) : (
                    <p className="text-xs text-deep-slate/60">
                      Medical license document not provided
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {doctor.verificationStatus === "approved" && (
                    <button
                      onClick={() => handleVerification(doctor)}
                      className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                        doctor.isVerified
                          ? "border border-red-200 bg-white text-red-600 hover:bg-red-50"
                          : "bg-navy text-white hover:bg-deep-slate"
                      }`}
                    >
                      {doctor.isVerified
                        ? "Remove Verified Badge"
                        : "Verify Doctor"}
                    </button>
                  )}

                  <button
                    onClick={() => handleDoctorStatus(doctor)}
                    className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                      doctor.isActive
                        ? "border border-red-200 bg-white text-red-600 hover:bg-red-50"
                        : "bg-green-600 text-white hover:bg-green-700"
                    }`}
                  >
                    {doctor.isActive ? "Suspend Account" : "Reactivate Account"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
