
import { Suspense } from "react";
import CancelPaymentContent from "./CancelPaymentContent";

export default function PaymentCancelPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[75vh] items-center justify-center">
          <p className="text-slate-500">Loading payment details...</p>
        </div>
      }
    >
      <CancelPaymentContent />
    </Suspense>
  );
}
