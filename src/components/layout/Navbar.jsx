
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  HeartPulse,
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  LayoutDashboard,
  UserRound,
  Users,
  LogOut,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { toast } from "sonner";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Find Specialists", href: "/doctors" },
  { name: "Clinics & Departments", href: "/departments" },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "AI Health Assistant", href: "/ai-assistant" },
];

export default function Navbar() {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const role = user?.role || "User";

  const dashboardPath =
    role === "Admin"
      ? "/dashboard/admin"
      : role === "Operator"
        ? "/dashboard/operator"
        : "/dashboard/patient";

  const roleLabel = role === "User" ? "Patient" : role;

  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      const { error } = await authClient.signOut();

      if (error) {
        toast.error(error.message || "Logout failed. Please try again.");
        return;
      }

      setIsDropdownOpen(false);
      setIsOpen(false);

      toast.success("Logged out successfully.");

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  const closeMenus = () => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

  const renderUserAvatar = (size = "size-9") => {
    if (user?.image) {
      return (
        <Image
          src={user.image}
          alt={user.name || "User"}
          className={`${size} rounded-full object-cover`}
          width={100}
          height={100}
        />
      );
    }

    return (
      <span
        className={`flex ${size} items-center justify-center rounded-full bg-navy text-sm font-semibold text-white`}
      >
        {initials || "U"}
      </span>
    );
  };

  const renderUserLinks = () => (
    <>
      <Link
        href={dashboardPath}
        onClick={closeMenus}
        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-deep-slate transition hover:bg-soft-white hover:text-coral"
      >
        <LayoutDashboard size={18} />
        Dashboard
      </Link>

      {role === "Operator" && (
        <Link
          href="/dashboard/operator/patients"
          onClick={closeMenus}
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-deep-slate transition hover:bg-soft-white hover:text-coral"
        >
          <Users size={18} />
          Schedule Queue
        </Link>
      )}

      <Link
        href="/profile"
        onClick={closeMenus}
        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-deep-slate transition hover:bg-soft-white hover:text-coral"
      >
        <UserRound size={18} />
        Profile Settings
      </Link>

      <div className="my-2 border-t border-slate-100" />

      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoggingOut}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50 disabled:opacity-60"
      >
        <LogOut size={18} />
        {isLoggingOut ? "Signing out..." : "Logout"}
      </button>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5"
          onClick={closeMenus}
        >
          <span className="flex size-11 items-center justify-center rounded-xl bg-navy text-ice">
            <HeartPulse size={25} strokeWidth={2.2} />
          </span>

          <span className="text-2xl font-bold tracking-tight text-navy">
            Medi<span className="text-coral">Sync</span>
            <span className="ml-0.5 text-coral">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-deep-slate transition-colors hover:text-coral"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 xl:flex">
          {isPending ? (
            <div className="h-10 w-28 animate-pulse rounded-xl bg-slate-100" />
          ) : user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 transition hover:bg-soft-white"
                aria-expanded={isDropdownOpen}
              >
                {renderUserAvatar()}

                <span className="text-left">
                  <span className="block max-w-28 truncate text-sm font-semibold text-navy">
                    {user.name}
                  </span>

                  <span className="mt-1 inline-block rounded-full bg-coral/10 px-2 py-0.5 text-xs font-semibold text-coral">
                    {roleLabel}
                  </span>
                </span>

                <ChevronDown size={17} className="text-slate-500" />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 top-full mt-3 w-60 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl">
                  {renderUserLinks()}
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-slate-100"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-coral px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#f45d5d]"
              >
                Register
                <ArrowUpRight size={17} />
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex size-10 items-center justify-center rounded-lg border border-slate-200 text-navy xl:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 shadow-lg xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMenus}
                className="rounded-lg px-3 py-3 text-sm font-medium text-deep-slate transition-colors hover:bg-soft-white hover:text-coral"
              >
                {link.name}
              </Link>
            ))}

            <div className="mt-3 border-t border-slate-100 pt-4">
              {isPending ? (
                <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
              ) : user ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-3 px-3 py-2">
                    {renderUserAvatar("size-10")}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-navy">
                        {user.name}
                      </p>

                      <span className="mt-1 inline-block rounded-full bg-coral/10 px-2 py-0.5 text-xs font-semibold text-coral">
                        {roleLabel}
                      </span>
                    </div>
                  </div>

                  {renderUserLinks()}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/login"
                    onClick={closeMenus}
                    className="rounded-xl border border-navy px-4 py-3 text-center text-sm font-semibold text-navy"
                  >
                    Login
                  </Link>

                  <Link
                    href="/register"
                    onClick={closeMenus}
                    className="rounded-xl bg-coral px-4 py-3 text-center text-sm font-semibold text-white"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
