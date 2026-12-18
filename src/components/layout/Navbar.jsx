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
  LogOut,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";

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
        console.error("Logout failed:", error);
        return;
      }

      setIsDropdownOpen(false);
      setIsOpen(false);
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const closeMenus = () => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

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
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || "User"}
                    className="size-9 rounded-full object-cover"
                    width={300}
                    height={200}
                  />
                ) : (
                  <span className="flex size-9 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
                    {initials || "U"}
                  </span>
                )}

                <span className="text-left">
                  <span className="block max-w-28 truncate text-sm font-semibold text-navy">
                    {user.name}
                  </span>
                  <span className="block text-xs text-slate-500">
                    {roleLabel}
                  </span>
                </span>

                <ChevronDown size={17} className="text-slate-500" />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 top-full mt-3 w-60 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl">
                  <Link
                    href={dashboardPath}
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-deep-slate transition hover:bg-soft-white hover:text-coral"
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Link>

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
                Get Started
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
                    {user.image ? (
                      <image
                        src={user.image}
                        alt={user.name || "User"}
                        className="size-10 rounded-full object-cover"
                        width={300}
                        height={200}
                      />
                    ) : (
                      <span className="flex size-10 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
                        {initials || "U"}
                      </span>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-navy">
                        {user.name}
                      </p>
                      <p className="text-xs text-slate-500">{roleLabel}</p>
                    </div>
                  </div>

                  <Link
                    href={dashboardPath}
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-deep-slate hover:bg-soft-white"
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Link>

                  <Link
                    href="/profile"
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-deep-slate hover:bg-soft-white"
                  >
                    <UserRound size={18} />
                    Profile Settings
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 hover:bg-red-50 disabled:opacity-60"
                  >
                    <LogOut size={18} />
                    {isLoggingOut ? "Signing out..." : "Logout"}
                  </button>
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
                    Get Started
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
