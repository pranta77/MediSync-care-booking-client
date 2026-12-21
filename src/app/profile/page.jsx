
"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import {
  UserRound,
  Mail,
  ShieldCheck,
  Camera,
  Save,
  Loader2,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

export default function ProfileSettingsPage() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setImage(user.image || "");
    }
  }, [user?.id]);

  const role =
    user?.role === "User" ? "Patient" : user?.role || "User";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      return toast.error("Please enter your full name.");
    }

    setIsSaving(true);

    try {
      const result = await authClient.updateUser({
        name: name.trim(),
        image: image.trim() || null,
      });

      if (result.error) {
        throw new Error(result.error.message || "Profile update failed.");
      }

      toast.success("Your profile has been updated successfully.");
    } catch (error) {
      toast.error(error.message || "Something went wrong.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#FF6B6B]" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 pb-10">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#FF6B6B]">
            <UserRound size={16} />
            Account Management
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-[#101B35] sm:text-3xl dark:text-white">
            Profile Settings
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Manage your personal information and account details.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-full border border-[#BFE8F5] bg-[#BFE8F5]/40 px-3 py-1.5 text-xs font-semibold text-[#101B35] dark:bg-[#BFE8F5]/10 dark:text-[#BFE8F5]">
          <CheckCircle2 size={14} />
          Account Active
        </div>
      </div>

      {/* Profile Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#101B35] p-6 text-white shadow-lg sm:p-8">
        <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-[#BFE8F5]/10" />
        <div className="absolute -bottom-28 right-36 h-64 w-64 rounded-full border-[35px] border-[#BFE8F5]/10" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="relative h-24 w-24 shrink-0">
            {image ? (
              <img
                src={image}
                alt="Profile"
                className="h-24 w-24 rounded-2xl border-4 border-[#BFE8F5]/30 object-cover shadow-lg"
              />
            ) : (
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-[#BFE8F5]/30 bg-[#BFE8F5]/15 text-[#BFE8F5]">
                <UserRound size={42} />
              </div>
            )}

            <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#101B35] bg-[#FF6B6B] text-white">
              <Camera size={15} />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-[#BFE8F5]">
              Welcome to MediSync
            </p>

            <h2 className="mt-1 truncate text-2xl font-bold">
              {user.name || "Your Profile"}
            </h2>

            <p className="mt-1 truncate text-sm text-slate-300">
              {user.email}
            </p>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#BFE8F5]/20 bg-[#BFE8F5]/10 px-3 py-1 text-xs font-semibold text-[#BFE8F5]">
              <ShieldCheck size={14} />
              {role} Account
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Edit Profile */}
        <div className="overflow-hidden rounded-2xl border border-[#BFE8F5]/70 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="border-b border-[#BFE8F5]/50 px-6 py-5 dark:border-slate-800">
            <h3 className="text-lg font-bold text-[#101B35] dark:text-white">
              Personal Information
            </h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Update your profile details below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 p-6">
            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#101B35] dark:text-slate-300">
                Full Name
              </label>

              <div className="relative">
                <UserRound className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#101B35]/40" />

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="w-full rounded-xl border border-[#BFE8F5] bg-[#F5F8FC] py-3 pl-12 pr-4 text-sm text-[#101B35] outline-none transition placeholder:text-slate-400 focus:border-[#FF6B6B] focus:ring-4 focus:ring-[#FF6B6B]/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#101B35] dark:text-slate-300">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#101B35]/40" />

                <input
                  type="email"
                  value={user.email || ""}
                  disabled
                  className="w-full cursor-not-allowed rounded-xl border border-[#BFE8F5]/60 bg-slate-100 py-3 pl-12 pr-4 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-800"
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Your registered email address cannot be changed here.
              </p>
            </div>

            {/* Profile Image */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#101B35] dark:text-slate-300">
                Profile Image URL
              </label>

              <div className="relative">
                <Camera className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#101B35]/40" />

                <input
                  type="url"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="https://example.com/your-photo.jpg"
                  className="w-full rounded-xl border border-[#BFE8F5] bg-[#F5F8FC] py-3 pl-12 pr-4 text-sm text-[#101B35] outline-none transition placeholder:text-slate-400 focus:border-[#FF6B6B] focus:ring-4 focus:ring-[#FF6B6B]/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Add an image URL to update your profile picture.
              </p>
            </div>

            {/* Save Button */}
            <div className="flex justify-end border-t border-[#BFE8F5]/50 pt-5 dark:border-slate-800">
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF6B6B] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#FF6B6B]/20 transition hover:-translate-y-0.5 hover:bg-[#F25560] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {isSaving ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Save size={17} />
                )}

                {isSaving ? "Saving Changes..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>

        {/* Account Details */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#BFE8F5]/70 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <h3 className="font-bold text-[#101B35] dark:text-white">
              Account Overview
            </h3>

            <div className="mt-5 space-y-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#BFE8F5]/50 text-[#101B35]">
                  <UserRound size={19} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Account Name</p>
                  <p className="mt-1 truncate text-sm font-semibold text-[#101B35] dark:text-slate-200">
                    {user.name || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#BFE8F5]/50 text-[#101B35]">
                  <Mail size={19} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Email Address</p>
                  <p className="mt-1 break-all text-sm font-semibold text-[#101B35] dark:text-slate-200">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#BFE8F5]/50 text-[#101B35]">
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Account Role</p>
                  <p className="mt-1 text-sm font-semibold text-[#101B35] dark:text-slate-200">
                    {role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Security Info */}
          <div className="rounded-2xl border border-[#BFE8F5] bg-[#BFE8F5]/30 p-5 dark:border-slate-700 dark:bg-slate-800">
            <div className="flex items-center gap-2 text-[#101B35] dark:text-[#BFE8F5]">
              <ShieldCheck size={19} />
              <h3 className="text-sm font-bold">
                Your Account is Protected
              </h3>
            </div>

            <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-400">
              Your account information is managed securely through MediSync.
              Keep your personal information up to date.
            </p>

            <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-[#FF6B6B]">
              Secure Profile
              <ArrowUpRight size={14} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
