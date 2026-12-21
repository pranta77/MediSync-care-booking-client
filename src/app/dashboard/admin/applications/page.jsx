
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  Loader2,
  FileText,
  Stethoscope,
  MapPin,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Search,
  ExternalLink,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [processingId, setProcessingId] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [isRejecting, setIsRejecting] = useState(false);

  const fetchApplications = useCallback(async () => {
    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication failed. Please sign in again.");
      }

      const response = await fetch(
        `${API_URL}/api/doctors/admin/applications`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to load doctor applications."
        );
      }

      setApplications(result.applications || []);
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
        fetchApplications();
      }
    });

    return () => {
      isMounted = false;
    };
  }, [fetchApplications]);

  const handleReview = async (application, status) => {
    if (status === "rejected" && !rejectionReason.trim()) {
      toast.error("Please provide a rejection reason.");
      return;
    }

    try {
      setProcessingId(application._id);

      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication failed. Please sign in again.");
      }

      const response = await fetch(
        `${API_URL}/api/doctors/admin/applications/${application._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify({
            status,
            ...(status === "rejected" && {
              rejectionReason: rejectionReason.trim(),
            }),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to review application.");
      }

      setApplications((prev) =>
        prev.filter((item) => item._id !== application._id)
      );

      setSelectedApplication(null);
      setRejectionReason("");
      setIsRejecting(false);

      toast.success(result.message);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setProcessingId(null);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchApplications();
  };

  const filteredApplications = applications.filter((application) =>
    `${application.fullName} ${application.email} ${application.specialization} ${application.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#101B35]" />
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] text-[#FF6B6B]">
            ADMINISTRATION
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#101B35] sm:text-3xl">
            Doctor Applications
          </h1>

          <p className="mt-2 text-sm text-[#263653]/70">
            Review medical credentials and approve or reject doctor listings.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#101B35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263653] disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={isRefreshing ? "animate-spin" : ""}
          />
          Refresh Applications
        </button>
      </div>

      {/* Summary and Search */}
      <div className="rounded-2xl border border-[#BFE8F5] bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <Clock size={24} />
            </div>

            <div>
              <p className="text-sm text-[#263653]/70">
                Pending Applications
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#101B35]">
                {applications.length}
              </h2>
            </div>
          </div>

          <div className="relative w-full sm:max-w-md">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#263653]/50"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search doctor applications..."
              className="w-full rounded-xl border border-[#BFE8F5] bg-[#F5F8FC] py-3 pl-11 pr-4 text-sm text-[#101B35] outline-none transition focus:border-[#101B35] focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* Applications */}
      {filteredApplications.length === 0 ? (
        <div className="rounded-2xl border border-[#BFE8F5] bg-white px-5 py-16 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#BFE8F5]/50 text-[#101B35]">
            <Stethoscope size={30} />
          </div>

          <h3 className="mt-4 font-bold text-[#101B35]">
            {applications.length === 0
              ? "No pending applications"
              : "No applications found"}
          </h3>

          <p className="mt-2 text-sm text-[#263653]/70">
            {applications.length === 0
              ? "New doctor applications will appear here when submitted."
              : "Try searching with another name or specialization."}
          </p>
        </div>
      ) : (
        <div className="grid gap-5 xl:grid-cols-2">
          {filteredApplications.map((application) => (
            <div
              key={application._id}
              className="overflow-hidden rounded-2xl border border-[#BFE8F5] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Doctor Information */}
              <div className="flex items-start gap-4 p-5 sm:p-6">
                {application.profileImage ? (
                  <img
                    src={application.profileImage}
                    alt={application.fullName}
                    className="h-16 w-16 shrink-0 rounded-2xl border border-[#BFE8F5] object-cover sm:h-20 sm:w-20"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#BFE8F5] text-2xl font-bold text-[#101B35] sm:h-20 sm:w-20">
                    {application.fullName?.charAt(0) || "D"}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-bold text-[#101B35]">
                      {application.fullName}
                    </h3>

                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                      Pending
                    </span>
                  </div>

                  <p className="mt-1 break-all text-sm text-[#263653]/70">
                    {application.email}
                  </p>

                  <p className="mt-3 font-semibold text-[#FF6B6B]">
                    {application.specialization}
                  </p>

                  <div className="mt-2 flex items-center gap-1.5 text-xs text-[#263653]/70">
                    <MapPin size={14} />
                    {application.location || "Location not provided"}
                  </div>
                </div>
              </div>

              {/* Application Details */}
              <div className="border-t border-[#BFE8F5] px-5 py-4 sm:px-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-[#263653]/60">Department</p>
                    <p className="mt-1 text-sm font-semibold text-[#101B35]">
                      {application.department || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#263653]/60">Qualification</p>
                    <p className="mt-1 text-sm font-semibold text-[#101B35]">
                      {application.qualification || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#263653]/60">Experience</p>
                    <p className="mt-1 text-sm font-semibold text-[#101B35]">
                      {application.experience ?? 0} years
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#263653]/60">
                      Consultation Fee
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#101B35]">
                      ৳
                      {Number(
                        application.consultationFee || 0
                      ).toLocaleString("en-BD")}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#263653]/60">Clinic</p>
                    <p className="mt-1 text-sm font-semibold text-[#101B35]">
                      {application.clinicName || "Not provided"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#263653]/60">Applied On</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#101B35]">
                      <CalendarDays size={14} />
                      {formatDate(application.createdAt)}
                    </p>
                  </div>
                </div>

                {/* License Information */}
                <div className="mt-5 rounded-xl border border-[#BFE8F5] bg-[#F5F8FC] p-4">
                  <p className="text-xs font-semibold text-[#263653]/70">
                    Medical License
                  </p>

                  <p className="mt-1 text-sm font-semibold text-[#101B35]">
                    {application.licenseNumber || "Not provided"}
                  </p>

                  {application.licenseDocumentUrl ? (
                    <a
                      href={application.licenseDocumentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#101B35] transition hover:text-[#FF6B6B]"
                    >
                      <FileText size={17} />
                      View License Document
                      <ExternalLink size={14} />
                    </a>
                  ) : (
                    <p className="mt-2 text-xs text-red-600">
                      License document not submitted.
                    </p>
                  )}
                </div>

                {/* Bio */}
                {application.bio && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-[#263653]/70">
                      Professional Bio
                    </p>
                    <p className="mt-1 text-sm leading-6 text-[#263653]">
                      {application.bio}
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => handleReview(application, "approved")}
                    disabled={processingId === application._id}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {processingId === application._id ? (
                      <Loader2 size={17} className="animate-spin" />
                    ) : (
                      <CheckCircle2 size={17} />
                    )}
                    Approve Application
                  </button>

                  <button
                    onClick={() => {
                      setSelectedApplication(application);
                      setIsRejecting(true);
                      setRejectionReason("");
                    }}
                    disabled={processingId === application._id}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                  >
                    <XCircle size={17} />
                    Reject Application
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Rejection Dialog */}
      {isRejecting && selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#101B35]/60 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="text-xl font-bold text-[#101B35]">
              Reject Application
            </h2>

            <p className="mt-2 text-sm text-[#263653]/70">
              Provide a reason for rejecting{" "}
              <span className="font-semibold text-[#101B35]">
                {selectedApplication.fullName}
              </span>
              's application.
            </p>

            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              rows={4}
              placeholder="Enter the rejection reason..."
              className="mt-5 w-full resize-none rounded-xl border border-[#BFE8F5] bg-[#F5F8FC] p-3 text-sm text-[#101B35] outline-none transition focus:border-[#101B35]"
            />

            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => {
                  setIsRejecting(false);
                  setSelectedApplication(null);
                  setRejectionReason("");
                }}
                disabled={processingId === selectedApplication._id}
                className="rounded-xl border border-[#BFE8F5] px-5 py-3 text-sm font-semibold text-[#263653] hover:bg-[#F5F8FC] disabled:opacity-60"
              >
                Cancel
              </button>

              <button
                onClick={() =>
                  handleReview(selectedApplication, "rejected")
                }
                disabled={
                  !rejectionReason.trim() ||
                  processingId === selectedApplication._id
                }
                className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {processingId === selectedApplication._id && (
                  <Loader2 size={16} className="animate-spin" />
                )}
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
