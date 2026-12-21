
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    const handleCallback = async () => {
      try {
        const { data, error } = await authClient.getSession();

        if (cancelled) return;

        if (error || !data?.user) {
          router.replace("/login");
          return;
        }

        const role = data.user.role;

        if (role === "Operator") {
          router.replace("/dashboard/operator");
        } else {
          router.replace("/dashboard/patient");
        }
      } catch (error) {
        if (!cancelled) {
          router.replace("/login");
        }
      }
    };

    handleCallback();

    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F8FC]">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-[#101B35]" />
        <p className="text-sm font-medium text-[#263653]">
          Completing your sign in...
        </p>
      </div>
    </div>
  );
}
