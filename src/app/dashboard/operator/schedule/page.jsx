"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  Plus,
  Pencil,
  Trash2,
  X,
  RefreshCw,
  CheckCircle,
  Users,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const initialForm = {
  date: "",
  startTime: "",
  endTime: "",
  consultationFee: "",
  mode: "Online",
};
// Get JWT token
  const getToken = async () => {
    const { data } = await authClient.token();

    if (!data?.token) {
      throw new Error("Authentication failed. Please log in again.");
    }

    return data.token;
  };
export default function OperatorSchedulePage() {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [slotToDelete, setSlotToDelete] = useState(null);

  const [form, setForm] = useState(initialForm);
  const [filter, setFilter] = useState("All");

  

  // Load operator's schedule
 const fetchSlots = useCallback(async () => {
  try {
    setLoading(true);

    const token = await getToken();

    const response = await fetch(`${API_URL}/api/slots/my-slots`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to load schedule.");
    }

    setSlots(result.slots || []);
  } catch (error) {
    toast.error(error.message);
  } finally {
    setLoading(false);
  }
}, []);

 useEffect(() => {
  let cancelled = false;

  Promise.resolve().then(() => {
    if (!cancelled) {
      fetchSlots();
    }
  });

  return () => {
    cancelled = true;
  };
}, [fetchSlots]);

  // Open form for creating a slot
  const handleAddSlot = () => {
    setEditingSlot(null);
    setForm(initialForm);
    setShowForm(true);
  };

  // Open form for editing a slot
  const handleEditSlot = (slot) => {
    setEditingSlot(slot);

    setForm({
      date: slot.date,
      startTime: slot.startTime,
      endTime: slot.endTime,
      consultationFee: slot.consultationFee,
      mode: slot.mode,
    });

    setShowForm(true);
  };

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Create or update slot
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const token = await getToken();

      const url = editingSlot
        ? `${API_URL}/api/slots/${editingSlot._id}`
        : `${API_URL}/api/slots`;

      const response = await fetch(url, {
        method: editingSlot ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
  ...form,
  consultationFee: Number(form.consultationFee),
}),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to save slot.");
      }

      toast.success(result.message);

      setShowForm(false);
      setEditingSlot(null);
      setForm(initialForm);

      await fetchSlots();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  // Delete slot
  const handleDeleteSlot = async () => {
    if (!slotToDelete) return;

    try {
      const token = await getToken();

      const response = await fetch(`${API_URL}/api/slots/${slotToDelete._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete slot.");
      }

      toast.success(result.message);
      setSlotToDelete(null);

      await fetchSlots();
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Schedule statistics
  const totalSlots = slots.length;
  const availableSlots = slots.filter(
    (slot) => slot.status === "Available",
  ).length;
  const bookedSlots = slots.filter((slot) => slot.status === "Booked").length;

  // Filter slots
  const filteredSlots =
    filter === "All" ? slots : slots.filter((slot) => slot.status === filter);

  const stats = [
    {
      title: "Total Slots",
      value: totalSlots,
      icon: CalendarDays,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      title: "Available Slots",
      value: availableSlots,
      icon: CheckCircle,
      color: "text-teal-600",
      bg: "bg-teal-50",
    },
    {
      title: "Booked Slots",
      value: bookedSlots,
      icon: Users,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-midnight-navy sm:text-3xl">
            Manage Schedule
          </h1>
          <p className="mt-2 text-sm text-deep-slate">
            Create, update, and manage your consultation availability.
          </p>
        </div>

        <button
          onClick={handleAddSlot}
          className="flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-deep-slate"
        >
          <Plus size={18} />
          Add New Slot
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}
              >
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>

              <p className="mt-4 text-sm text-deep-slate">{stat.title}</p>

              <h2 className="mt-1 text-2xl font-bold text-midnight-navy">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Schedule Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-midnight-navy">
              Your Consultation Slots
            </h2>
            <p className="mt-1 text-sm text-deep-slate">
              Manage your available and booked appointments.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-teal-500"
            >
              <option value="All">All Slots</option>
              <option value="Available">Available</option>
              <option value="Booked">Booked</option>
            </select>

            <button
              onClick={fetchSlots}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-deep-slate transition hover:bg-slate-50"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-60 items-center justify-center">
            <p className="text-sm text-deep-slate">Loading your schedule...</p>
          </div>
        ) : filteredSlots.length === 0 ? (
          <div className="flex min-h-60 flex-col items-center justify-center px-5 text-center">
            <CalendarDays className="mb-3 h-12 w-12 text-slate-300" />

            <h3 className="font-semibold text-midnight-navy">
              No consultation slots found
            </h3>

            <p className="mt-1 text-sm text-deep-slate">
              Add a new slot to make your schedule available to patients.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-187.5 text-left">
              <thead className="bg-slate-50 text-xs uppercase text-deep-slate">
                <tr>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Time</th>
                  <th className="px-5 py-4">Fee</th>
                  <th className="px-5 py-4">Mode</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredSlots.map((slot) => (
                  <tr key={slot._id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <p className="font-medium text-midnight-navy">
                        {slot.date}
                      </p>
                      <p className="text-xs text-deep-slate">
                        {slot.doctorName}
                      </p>
                    </td>

                    <td className="px-5 py-4 text-sm text-deep-slate">
                      <div className="flex items-center gap-2">
                        <Clock size={15} />
                        {slot.startTime} - {slot.endTime}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-midnight-navy">
                      ৳{Number(slot.consultationFee).toLocaleString("en-BD")}
                    </td>

                    <td className="px-5 py-4 text-sm text-deep-slate">
                      {slot.mode}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          slot.status === "Available"
                            ? "bg-teal-50 text-teal-700"
                            : "bg-orange-50 text-orange-700"
                        }`}
                      >
                        {slot.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        {slot.status === "Available" ? (
                          <>
                            <button
                              onClick={() => handleEditSlot(slot)}
                              title="Edit slot"
                              className="rounded-lg bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              onClick={() => setSlotToDelete(slot)}
                              title="Delete slot"
                              className="rounded-lg bg-red-50 p-2 text-red-600 transition hover:bg-red-100"
                            >
                              <Trash2 size={16} />
                            </button>
                          </>
                        ) : (
                          <span className="text-xs text-deep-slate">
                            No actions
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-ice bg-soft-white p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-midnight-navy">
                  {editingSlot ? "Update Schedule" : "Add New Slot"}
                </h2>
                <p className="mt-1 text-sm text-deep-slate">
                  Enter your consultation availability.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-midnight-navy">
                  Consultation Date
                </label>

                <input
                  type="date"
                  name="date"
                  min={getToday()}
                  value={form.date}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-midnight-navy">
                    Start Time
                  </label>

                  <input
                    type="time"
                    name="startTime"
                    value={form.startTime}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-midnight-navy">
                    End Time
                  </label>

                  <input
                    type="time"
                    name="endTime"
                    value={form.endTime}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-midnight-navy">
                  Consultation Fee (BDT)
                </label>

                <input
                  type="number"
                  name="consultationFee"
                  value={form.consultationFee}
                  onChange={handleChange}
                  min="1"
                  step="1"
                  placeholder="Enter consultation fee"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-midnight-navy">
                  Consultation Mode
                </label>

                <select
                  name="mode"
                  value={form.mode}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-500"
                >
                  <option value="Online">Online</option>
                  <option value="In-Person">In-Person</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-deep-slate hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-deep-slate disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingSlot
                      ? "Update Slot"
                      : "Create Slot"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {slotToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
              <Trash2 className="text-red-600" size={22} />
            </div>

            <h2 className="text-lg font-bold text-midnight-navy">
              Delete Consultation Slot?
            </h2>

            <p className="mt-2 text-sm text-deep-slate">
              Are you sure you want to delete the slot on{" "}
              <span className="font-semibold">{slotToDelete.date}</span> from{" "}
              <span className="font-semibold">
                {slotToDelete.startTime} to {slotToDelete.endTime}
              </span>
              ?
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setSlotToDelete(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-deep-slate hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteSlot}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
