"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  ChartNoAxesCombined,
  UserRound,
  ArrowLeft,
  HeartPulse,
  FileText,
} from "lucide-react";

const menuItems = [
  {
    label: "Overview",
    href: "/dashboard/operator",
    icon: LayoutDashboard,
  },
  {
    label: "Doctor Application",
    href: "/dashboard/operator/application",
    icon: FileText,
  },
  {
    label: "Manage Schedule",
    href: "/dashboard/operator/schedule",
    icon: CalendarDays,
  },
  {
    label: "Patient Queue",
    href: "/dashboard/operator/patients",
    icon: Users,
  },
  {
    label: "Analytics",
    href: "/dashboard/operator/analytics",
    icon: ChartNoAxesCombined,
  },
  // {
  //   label: "Profile Settings",
  //   href: "/dashboard/operator/profile",
  //   icon: UserRound,
  // },
];

export default function OperatorLayout({ children }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-soft-white md:flex">
      {/* Sidebar */}
      <aside className="w-full shrink-0 bg-navy md:sticky md:top-0 md:h-screen md:w-64">
        {/* Brand */}
        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="flex size-10 items-center justify-center rounded-xl bg-ice text-navy">
            <HeartPulse size={23} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">MediSync</h2>
            <p className="text-xs text-ice">Operator Dashboard</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex gap-2 overflow-x-auto p-4 md:flex-col">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard/operator" &&
                pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-ice text-navy"
                    : "text-soft-white hover:bg-deep-slate"
                }`}
              >
                <Icon size={19} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Back to Website */}
        <div className="hidden px-4 md:block">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-soft-white transition hover:bg-deep-slate"
          >
            <ArrowLeft size={19} />
            Back to Website
          </Link>
        </div>
      </aside>

      {/* Dashboard Content */}
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
