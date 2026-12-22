
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  RefreshCw,
  Loader2,
  Users,
  Search,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [updatingUserId, setUpdatingUserId] = useState(null);
  const [search, setSearch] = useState("");

  const fetchUsers = useCallback(async () => {
    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication failed. Please sign in again.");
      }

      const response = await fetch(`${API_URL}/api/admin/users`, {
        headers: {
          Authorization: `Bearer ${data.token}`,
        },
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load users.");
      }

      setUsers(result.users);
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
        fetchUsers();
      }
    });

    return () => {
      isMounted = false;
    };
  }, [fetchUsers]);

  const handleRoleChange = async (userId, role) => {
    const previousUser = users.find((user) => user._id === userId);

    if (!previousUser || previousUser.role === role) return;

    setUpdatingUserId(userId);

    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication failed. Please sign in again.");
      }

      const response = await fetch(
        `${API_URL}/api/admin/users/${userId}/role`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify({ role }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update user role.");
      }

      setUsers((prev) =>
        prev.map((user) =>
          user._id === userId ? { ...user, role } : user
        )
      );

      toast.success(result.message);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUpdatingUserId(null);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchUsers();
  };

  const filteredUsers = users.filter((user) =>
    `${user.name || ""} ${user.email || ""} ${user.role || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalPatients = users.filter((user) => user.role === "User").length;
  const totalOperators = users.filter(
    (user) => user.role === "Operator"
  ).length;
  const totalAdmins = users.filter((user) => user.role === "Admin").length;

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
            User Management
          </h1>

          <p className="mt-2 text-sm text-deep-slate/70">
            View registered users and manage their account roles.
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
          Refresh Users
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Users",
            value: users.length,
            icon: Users,
            color: "bg-[#BFE8F5]/50",
          },
          {
            label: "Patients",
            value: totalPatients,
            icon: UserRound,
            color: "bg-green-50",
          },
          {
            label: "Operators",
            value: totalOperators,
            icon: Stethoscope,
            color: "bg-blue-50",
          },
          {
            label: "Administrators",
            value: totalAdmins,
            icon: ShieldCheck,
            color: "bg-orange-50",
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
            <h2 className="font-bold text-navy">All Registered Users</h2>
            <p className="mt-1 text-xs text-deep-slate/60">
              {filteredUsers.length} of {users.length} users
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
              placeholder="Search by name, email or role..."
              className="w-full rounded-xl border border-ice bg-soft-white py-3 pl-11 pr-4 text-sm text-navy outline-none transition placeholder:text-deep-slate/50 focus:border-navy focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* User Cards */}
      {filteredUsers.length === 0 ? (
        <div className="rounded-2xl border border-ice bg-white px-5 py-16 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-ice/50 text-navy">
            <Users size={30} />
          </div>

          <h3 className="mt-4 font-bold text-navy">No users found</h3>

          <p className="mt-2 text-sm text-deep-slate/70">
            Try another search or check back later.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 xl:grid-cols-2">
          {filteredUsers.map((user) => (
            <div
              key={user._id}
              className="overflow-hidden rounded-2xl border border-ice bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* User Profile */}
              <div className="flex items-start gap-4 p-5 sm:p-6">
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || "User"}
                    width={200}
                    height={200}
                    className="h-16 w-16 shrink-0 rounded-2xl border border-ice object-cover sm:h-20 sm:w-20"
                  />
                ) : (
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-ice text-2xl font-bold text-navy sm:h-20 sm:w-20">
                    {user.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <h3 className="wrap-break-word text-lg font-bold text-navy">
                    {user.name || "Unnamed User"}
                  </h3>

                  <p className="mt-1 break-all text-sm text-deep-slate/70">
                    {user.email}
                  </p>

                  <p className="mt-3 text-xs text-deep-slate/60">
                    Registered:{" "}
                    {user.createdAt
                      ? new Date(user.createdAt).toLocaleDateString("en-GB")
                      : "Not available"}
                  </p>
                </div>
              </div>

              {/* Role and Account Status */}
              <div className="border-t border-ice bg-soft-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      user.role === "Admin"
                        ? "bg-orange-100 text-orange-700"
                        : user.role === "Operator"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                    }`}
                  >
                    {user.role}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      user.isActive === false
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {user.isActive === false ? "Suspended" : "Active"}
                  </span>
                </div>

                {/* Role Management */}
                <div className="mt-5">
                  <label
                    htmlFor={`role-${user._id}`}
                    className="mb-2 block text-sm font-semibold text-navy"
                  >
                    Manage User Role
                  </label>

                  <select
                    id={`role-${user._id}`}
                    value={user.role || "User"}
                    disabled={updatingUserId === user._id}
                    onChange={(e) =>
                      handleRoleChange(user._id, e.target.value)
                    }
                    className="w-full rounded-xl border border-ice bg-white px-4 py-3 text-sm font-medium text-navy outline-none transition focus:border-navy disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <option value="User">Patient (User)</option>
                    <option value="Operator">Doctor (Operator)</option>
                    <option value="Admin">Admin</option>
                  </select>

                  {updatingUserId === user._id && (
                    <p className="mt-2 flex items-center gap-2 text-xs text-deep-slate/70">
                      <Loader2 size={14} className="animate-spin" />
                      Updating role...
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
