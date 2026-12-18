
"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { HeartPulse } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const role = user?.role || "User";

  const dashboardPath =
    role === "Admin"
      ? "/dashboard/admin"
      : role === "Operator"
        ? "/dashboard/operator"
        : "/dashboard/patient";

  const isWrongDashboard =
    (pathname.startsWith("/dashboard/admin") && role !== "Admin") ||
    (pathname.startsWith("/dashboard/operator") && role !== "Operator") ||
    (pathname.startsWith("/dashboard/patient") && role !== "User");

  useEffect(() => {
    if (isPending) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (pathname === "/dashboard") {
      router.replace(dashboardPath);
      return;
    }

    if (isWrongDashboard) {
      router.replace(dashboardPath);
    }
  }, [
    isPending,
    user,
    pathname,
    dashboardPath,
    isWrongDashboard,
    router,
  ]);

  if (isPending || !user || pathname === "/dashboard" || isWrongDashboard) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-soft-white">
        <div className="text-center">
          <HeartPulse
            size={42}
            className="mx-auto animate-pulse text-coral"
          />
          <p className="mt-4 text-sm font-medium text-deep-slate">
            Verifying your access...
          </p>
        </div>
      </div>
    );
  }

  return children;
}
