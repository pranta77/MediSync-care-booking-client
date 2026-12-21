"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  FileText,
  Loader2,
  Pill,
  Search,
  Stethoscope,
  UserRound,
  X,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const getToken = async () => {
  const { data, error } = await authClient.token();

  if (error || !data?.token) {
    throw new Error("Authentication failed. Please sign in again.");
  }

  return data.token;
};

const statusStyles = {
  Pending: "bg-amber-100 text-amber-700",
  "In-Progress": "bg-sky-100 text-sky-700",
  Completed: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-rose-100 text-rose-700",
};

const formatDate = (date) =>
  new Date(`${date}T00:00:00`).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const formatFee = (fee) => `৳${Number(fee || 0).toLocaleString("en-BD")}`;

export default function OperatorPatientsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [actionLoading, setActionLoading] = useState("");

  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [modal, setModal] = useState("");

  const [medicalRecords, setMedicalRecords] = useState([]);
  const [isLoadingRecords, setIsLoadingRecords] = useState(false);

  const [consultationNotes, setConsultationNotes] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [instructions, setInstructions] = useState("");
  const [medicines, setMedicines] = useState([
    { name: "", dosage: "", frequency: "", duration: "" },
  ]);

  const fetchAppointments = useCallback(async () => {
    try {
      const token = await getToken();

      const response = await fetch(`${API_URL}/api/operator/appointments`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load appointments.");
      }

      setAppointments(result.appointments || []);
    } catch (error) {
      toast.error(error.message || "Unable to load patient queue.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    Promise.resolve().then(() => {
      if (!cancelled) fetchAppointments();
    });

    return () => {
      cancelled = true;
    };
  }, [fetchAppointments]);

  const filteredAppointments = useMemo(() => {
    return appointments.filter((appointment) => {
      const patientName = appointment.patient?.name || "";
      const patientEmail =
        appointment.patient?.email || appointment.patientEmail || "";

      const matchesSearch =
        patientName.toLowerCase().includes(search.toLowerCase()) ||
        patientEmail.toLowerCase().includes(search.toLowerCase()) ||
        appointment.department?.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All" || appointment.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [appointments, search, activeFilter]);

  const stats = [
    {
      label: "Total Appointments",
      value: appointments.length,
      icon: CalendarDays,
      color: "bg-[#BFE8F5] text-[#101B35]",
    },
    {
      label: "Pending",
      value: appointments.filter((item) => item.status === "Pending").length,
      icon: Clock,
      color: "bg-amber-100 text-amber-700",
    },
    {
      label: "In Progress",
      value: appointments.filter((item) => item.status === "In-Progress")
        .length,
      icon: Activity,
      color: "bg-sky-100 text-sky-700",
    },
    {
      label: "Completed",
      value: appointments.filter((item) => item.status === "Completed").length,
      icon: CheckCircle2,
      color: "bg-emerald-100 text-emerald-700",
    },
  ];

  const apiRequest = async (url, options = {}) => {
    const token = await getToken();

    const response = await fetch(`${API_URL}${url}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Something went wrong.");
    }

    return result;
  };

  // Add this function below
  const openMedicalRecords = async (appointment) => {
    setSelectedAppointment(appointment);
    setMedicalRecords([]);
    setModal("medical-records");
    setIsLoadingRecords(true);

    try {
      const result = await apiRequest(
        `/api/operator/appointments/${appointment._id}/medical-records`,
      );

      setMedicalRecords(result.medicalRecords || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoadingRecords(false);
    }
  };

  const updateAttendance = async (appointment, attendanceStatus) => {
    setActionLoading(appointment._id);

    try {
      await apiRequest(
        `/api/operator/appointments/${appointment._id}/attendance`,
        {
          method: "PATCH",
          body: JSON.stringify({ attendanceStatus }),
        },
      );

      toast.success(`Attendance marked ${attendanceStatus}.`);
      await fetchAppointments();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setActionLoading("");
    }
  };

  const updateStatus = async (appointment, status) => {
    setActionLoading(appointment._id);

    try {
      await apiRequest(`/api/operator/appointments/${appointment._id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      toast.success(`Appointment marked ${status}.`);
      await fetchAppointments();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setActionLoading("");
    }
  };

  const openNotesModal = (appointment) => {
    setSelectedAppointment(appointment);
    setConsultationNotes(appointment.consultationNotes || "");
    setModal("notes");
  };

  const saveNotes = async () => {
    if (!consultationNotes.trim()) {
      return toast.error("Please enter consultation notes.");
    }

    setActionLoading(selectedAppointment._id);

    try {
      await apiRequest(
        `/api/operator/appointments/${selectedAppointment._id}/notes`,
        {
          method: "PATCH",
          body: JSON.stringify({
            consultationNotes: consultationNotes.trim(),
          }),
        },
      );

      toast.success("Consultation notes saved.");
      setModal("");
      await fetchAppointments();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setActionLoading("");
    }
  };

  const openPrescriptionModal = (appointment) => {
    setSelectedAppointment(appointment);
    setDiagnosis("");
    setInstructions("");
    setMedicines([{ name: "", dosage: "", frequency: "", duration: "" }]);
    setModal("prescription");
  };

  const updateMedicine = (index, field, value) => {
    setMedicines((previous) =>
      previous.map((medicine, i) =>
        i === index ? { ...medicine, [field]: value } : medicine,
      ),
    );
  };

  const addMedicine = () => {
    setMedicines((previous) => [
      ...previous,
      { name: "", dosage: "", frequency: "", duration: "" },
    ]);
  };

  const removeMedicine = (index) => {
    setMedicines((previous) => previous.filter((_, i) => i !== index));
  };

  const createPrescription = async () => {
    if (!diagnosis.trim()) {
      return toast.error("Please enter a diagnosis.");
    }

    const hasEmptyMedicine = medicines.some(
      (medicine) =>
        !medicine.name.trim() ||
        !medicine.dosage.trim() ||
        !medicine.frequency.trim() ||
        !medicine.duration.trim(),
    );

    if (hasEmptyMedicine) {
      return toast.error("Complete all medicine fields.");
    }

    setActionLoading(selectedAppointment._id);

    try {
      await apiRequest(
        `/api/operator/appointments/${selectedAppointment._id}/prescription`,
        {
          method: "POST",
          body: JSON.stringify({
            diagnosis,
            medicines,
            instructions,
          }),
        },
      );

      toast.success("Digital prescription created.");
      setModal("");
      await fetchAppointments();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setActionLoading("");
    }
  };

  const downloadNotes = (appointment) => {
    if (!appointment.consultationNotes) {
      return toast.error("No consultation notes available.");
    }

    const content = [
      "MEDISYNC - CONSULTATION NOTES",
      "--------------------------------",
      `Patient: ${appointment.patient?.name || "Patient"}`,
      `Doctor: ${appointment.doctorName}`,
      `Department: ${appointment.department}`,
      `Date: ${formatDate(appointment.date)}`,
      `Time: ${appointment.startTime} - ${appointment.endTime}`,
      "",
      "CONSULTATION NOTES",
      appointment.consultationNotes,
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `consultation-notes-${appointment._id}.txt`;
    link.click();

    URL.revokeObjectURL(url);
    toast.success("Consultation notes downloaded.");
  };

  const closeModal = () => {
    if (actionLoading) return;
    setModal("");
    setSelectedAppointment(null);
  };

  return (
    <div className="min-h-screen space-y-7 bg-soft-white p-4 text-navy sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-coral">
            <Stethoscope size={17} />
            Operator Dashboard
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            My Patients Queue
          </h1>

          <p className="mt-2 text-sm text-deep-slate/70">
            Manage appointments, patient attendance, and consultations.
          </p>
        </div>

        <button
          onClick={fetchAppointments}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-deep-slate disabled:opacity-60"
        >
          <Activity size={17} />
          Refresh Queue
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-deep-slate/10 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-deep-slate/65">
                    {stat.label}
                  </p>
                  <h2 className="mt-3 text-3xl font-bold">{stat.value}</h2>
                </div>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Queue */}
      <section className="overflow-hidden rounded-2xl border border-deep-slate/10 bg-white shadow-sm">
        <div className="space-y-4 border-b border-deep-slate/10 p-5">
          <div>
            <h2 className="text-lg font-bold">Appointment Queue</h2>
            <p className="mt-1 text-sm text-deep-slate/60">
              View and manage your scheduled patient consultations.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-deep-slate/45"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search patient, email, or department..."
                className="w-full rounded-xl border border-deep-slate/15 bg-soft-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-ice focus:ring-2 focus:ring-ice/50"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Pending", "In-Progress", "Completed", "Cancelled"].map(
                (filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
                      activeFilter === filter
                        ? "bg-navy text-white"
                        : "bg-soft-white text-deep-slate/70 hover:bg-ice/50"
                    }`}
                  >
                    {filter}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3">
            <Loader2 className="animate-spin text-navy" size={32} />
            <p className="text-sm text-deep-slate/60">
              Loading patient appointments...
            </p>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
            <div className="rounded-2xl bg-ice/40 p-4">
              <CalendarDays size={30} className="text-navy" />
            </div>
            <h3 className="mt-4 font-bold">No appointments found</h3>
            <p className="mt-1 text-sm text-deep-slate/60">
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-deep-slate/10">
            {filteredAppointments.map((appointment) => {
              const isBusy = actionLoading === appointment._id;
              const patientName = appointment.patient?.name || "Patient";
              const patientEmail =
                appointment.patient?.email || appointment.patientEmail;

              return (
                <div
                  key={appointment._id}
                  className="p-5 transition hover:bg-soft-white/70"
                >
                  <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-start">
                    {/* Patient information */}
                    <div className="flex min-w-0 gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ice/60 text-navy">
                        {appointment.patient?.image ? (
                          <Image
                            src={appointment.patient.image}
                            alt={patientName}
                            width={200}
                            height={200}
                            className="h-12 w-12 rounded-full object-cover"
                          />
                        ) : (
                          <UserRound size={23} />
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-bold">{patientName}</h3>
                        <p className="mt-1 truncate text-sm text-deep-slate/60">
                          {patientEmail}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              statusStyles[appointment.status] ||
                              "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {appointment.status}
                          </span>

                          {appointment.attendanceStatus && (
                            <span className="rounded-full bg-ice/50 px-3 py-1 text-xs font-semibold text-navy">
                              {appointment.attendanceStatus}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Appointment details */}
                    <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-4 xl:min-w-120">
                      <div>
                        <p className="text-xs text-deep-slate/50">Department</p>
                        <p className="mt-1 font-semibold">
                          {appointment.department}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-deep-slate/50">Date</p>
                        <p className="mt-1 font-semibold">
                          {formatDate(appointment.date)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-deep-slate/50">Time</p>
                        <p className="mt-1 font-semibold">
                          {appointment.startTime} - {appointment.endTime}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-deep-slate/50">Fee</p>
                        <p className="mt-1 font-semibold">
                          {formatFee(appointment.consultationFee)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-deep-slate/10 pt-4">
                    {appointment.status === "Pending" && (
                      <button
                        disabled={isBusy}
                        onClick={() => updateStatus(appointment, "In-Progress")}
                        className="flex items-center gap-2 rounded-lg bg-navy px-3 py-2 text-xs font-semibold text-white transition hover:bg-deep-slate disabled:opacity-50"
                      >
                        {isBusy ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <Activity size={14} />
                        )}
                        Start Consultation
                      </button>
                    )}

                    {appointment.status === "In-Progress" && (
                      <button
                        disabled={isBusy}
                        onClick={() => updateStatus(appointment, "Completed")}
                        className="flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-50"
                      >
                        <Check size={14} />
                        Complete Consultation
                      </button>
                    )}

                    {["Pending", "In-Progress", "Completed"].includes(
                      appointment.status,
                    ) && (
                      <div className="relative">
                        <select
                          value={appointment.attendanceStatus || ""}
                          disabled={isBusy}
                          onChange={(event) =>
                            updateAttendance(appointment, event.target.value)
                          }
                          className="appearance-none rounded-lg border border-deep-slate/15 bg-white py-2 pl-3 pr-8 text-xs font-semibold outline-none focus:border-ice"
                        >
                          <option value="" disabled>
                            Mark Attendance
                          </option>
                          <option value="Present">Present</option>
                          <option value="Absent">Absent</option>
                        </select>
                        <ChevronDown
                          size={14}
                          className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                        />
                      </div>
                    )}

                    {appointment.status === "Completed" && (
                      <>
                        <button
                          onClick={() => openPrescriptionModal(appointment)}
                          className="flex items-center gap-2 rounded-lg bg-ice/60 px-3 py-2 text-xs font-semibold text-navy transition hover:bg-ice"
                        >
                          <Pill size={14} />
                          Create Prescription
                        </button>

                        <button
                          onClick={() => openNotesModal(appointment)}
                          className="flex items-center gap-2 rounded-lg border border-deep-slate/15 px-3 py-2 text-xs font-semibold text-deep-slate transition hover:bg-soft-white"
                        >
                          <FileText size={14} />
                          Consultation Notes
                        </button>

                        {appointment.consultationNotes && (
                          <button
                            onClick={() => downloadNotes(appointment)}
                            className="flex items-center gap-2 rounded-lg border border-deep-slate/15 px-3 py-2 text-xs font-semibold text-deep-slate transition hover:bg-soft-white"
                          >
                            <Download size={14} />
                            Download Notes
                          </button>
                        )}
                        <button
                          onClick={() => openMedicalRecords(appointment)}
                          className="flex items-center gap-2 rounded-lg border border-ice bg-ice/30 px-3 py-2 text-xs font-semibold text-navy transition hover:bg-ice/60"
                        >
                          <FileText size={14} />
                          Medical Records
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!loading && filteredAppointments.length > 0 && (
          <div className="border-t border-deep-slate/10 bg-soft-white/70 px-5 py-4 text-sm text-deep-slate/60">
            Showing {filteredAppointments.length} of {appointments.length}{" "}
            appointments
          </div>
        )}
      </section>

      {/* Consultation Notes Modal */}
      {modal === "notes" && selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/65 p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="mb-2 inline-flex rounded-lg bg-ice/50 p-2 text-navy">
                  <FileText size={20} />
                </div>
                <h2 className="text-xl font-bold">Consultation Notes</h2>
                <p className="mt-1 text-sm text-deep-slate/60">
                  {selectedAppointment.patient?.name || "Patient"}
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-deep-slate/60 hover:bg-soft-white"
              >
                <X size={20} />
              </button>
            </div>

            <textarea
              rows={7}
              value={consultationNotes}
              onChange={(event) => setConsultationNotes(event.target.value)}
              placeholder="Write consultation findings, advice, and follow-up instructions..."
              className="mt-6 w-full resize-y rounded-xl border border-deep-slate/15 bg-soft-white p-4 text-sm outline-none transition focus:border-ice focus:ring-2 focus:ring-ice/40"
            />

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={closeModal}
                className="rounded-xl border border-deep-slate/15 px-5 py-2.5 text-sm font-semibold"
              >
                Cancel
              </button>

              <button
                onClick={saveNotes}
                disabled={!!actionLoading}
                className="rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-deep-slate disabled:opacity-50"
              >
                {actionLoading ? "Saving..." : "Save Notes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Prescription Modal */}
      {modal === "prescription" && selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-navy/65 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="mb-2 inline-flex rounded-lg bg-ice/50 p-2 text-navy">
                  <Pill size={20} />
                </div>
                <h2 className="text-xl font-bold">Digital Prescription</h2>
                <p className="mt-1 text-sm text-deep-slate/60">
                  Patient: {selectedAppointment.patient?.name || "Patient"}
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-deep-slate/60 hover:bg-soft-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-sm font-semibold">
                Diagnosis
              </label>
              <input
                value={diagnosis}
                onChange={(event) => setDiagnosis(event.target.value)}
                placeholder="Enter diagnosis"
                className="w-full rounded-xl border border-deep-slate/15 bg-soft-white px-4 py-3 text-sm outline-none focus:border-ice"
              />
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold">Medicines</h3>
                <button
                  onClick={addMedicine}
                  className="flex items-center gap-1 rounded-lg bg-ice/50 px-3 py-2 text-xs font-semibold text-navy hover:bg-ice"
                >
                  <Plus size={15} />
                  Add Medicine
                </button>
              </div>

              {medicines.map((medicine, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-deep-slate10 bg-soft-white p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-bold">
                      Medicine {index + 1}
                    </span>

                    {medicines.length > 1 && (
                      <button
                        onClick={() => removeMedicine(index)}
                        className="rounded-lg p-2 text-rose-500 hover:bg-rose-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      ["name", "Medicine name", "Paracetamol"],
                      ["dosage", "Dosage", "500mg"],
                      ["frequency", "Frequency", "Twice daily"],
                      ["duration", "Duration", "3 days"],
                    ].map(([field, label, placeholder]) => (
                      <div key={field}>
                        <label className="mb-1.5 block text-xs font-medium text-deep-slate/70">
                          {label}
                        </label>
                        <input
                          value={medicine[field]}
                          onChange={(event) =>
                            updateMedicine(index, field, event.target.value)
                          }
                          placeholder={placeholder}
                          className="w-full rounded-lg border border-deep-slate/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-ice"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-semibold">
                Additional Instructions
              </label>
              <textarea
                rows={3}
                value={instructions}
                onChange={(event) => setInstructions(event.target.value)}
                placeholder="Diet, rest, follow-up, or other instructions..."
                className="w-full resize-y rounded-xl border border-deep-slate/15 bg-soft-white p-4 text-sm outline-none focus:border-ice"
              />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={closeModal}
                className="rounded-xl border border-deep-slate/15 px-5 py-2.5 text-sm font-semibold"
              >
                Cancel
              </button>

              <button
                onClick={createPrescription}
                disabled={!!actionLoading}
                className="rounded-xl bg-coral px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#f05252] disabled:opacity-50"
              >
                {actionLoading ? "Creating..." : "Create Prescription"}
              </button>
            </div>
          </div>
        </div>
      )}
            {/* Medical Records Modal */}
      {modal === "medical-records" && selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-navy/65 p-4">
          <div className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between">
              <div>
                <div className="mb-2 inline-flex rounded-lg bg-ice/50 p-2 text-navy">
                  <Activity size={20} />
                </div>
                <h2 className="text-xl font-bold">Patient Medical Records</h2>
                <p className="mt-1 text-sm text-deep-slate/60">
                  {selectedAppointment.patient?.name || "Patient"}
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-deep-slate/60 hover:bg-soft-white"
              >
                <X size={20} />
              </button>
            </div>

            {isLoadingRecords ? (
              <div className="flex justify-center py-12">
                <Loader2 className="animate-spin text-navy" size={28} />
              </div>
            ) : medicalRecords.length === 0 ? (
              <div className="py-12 text-center">
                <FileText size={36} className="mx-auto text-deep-slate/30" />
                <p className="mt-3 text-sm text-deep-slate/60">
                  No medical history or symptom logs available for this patient.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                {medicalRecords.map((record) => (
                  <div
                    key={record._id}
                    className="rounded-xl border border-deep-slate/10 bg-soft-white p-4 sm:p-5"
                  >
                    <p className="mb-4 text-xs text-deep-slate/50">
                      Recorded:{" "}
                      {new Date(record.createdAt).toLocaleDateString("en-BD")}
                    </p>

                    {[
                      ["Medical Conditions", record.medicalConditions],
                      ["Allergies", record.allergies],
                      ["Current Medications", record.currentMedications],
                      ["Previous Surgeries", record.previousSurgeries],
                    ].map(([label, items]) => (
                      <div key={label} className="mb-4">
                        <h3 className="text-sm font-semibold text-navy">
                          {label}
                        </h3>
                        <p className="mt-1 text-sm text-deep-slate/70">
                          {items?.length ? items.join(", ") : "None reported"}
                        </p>
                      </div>
                    ))}

                    <div>
                      <h3 className="text-sm font-semibold text-navy">
                        Symptoms
                      </h3>
                      <p className="mt-1 whitespace-pre-wrap text-sm text-deep-slate/70">
                        {record.symptoms || "No symptoms reported"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                onClick={closeModal}
                className="rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-deep-slate"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
