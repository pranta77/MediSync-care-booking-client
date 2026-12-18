
import Link from "next/link";
import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  XCircle,
  CreditCard,
  ArrowRight,
  Stethoscope,
  ReceiptText,
} from "lucide-react";

const overviewCards = [
  {
    title: "Total Appointments",
    value: "0",
    description: "All your appointments",
    icon: CalendarDays,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Upcoming",
    value: "0",
    description: "Your scheduled visits",
    icon: Clock3,
    color: "bg-cyan-50 text-cyan-600",
  },
  {
    title: "Completed",
    value: "0",
    description: "Successfully completed",
    icon: CheckCircle2,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Cancelled",
    value: "0",
    description: "Cancelled appointments",
    icon: XCircle,
    color: "bg-rose-50 text-rose-600",
  },
];

function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
      <div className="mb-4 rounded-2xl bg-[#EAF4FA] p-4">
        <Icon size={30} className="text-deep-slate" />
      </div>

      <h3 className="text-lg font-semibold text-navy">{title}</h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        {description}
      </p>

      {action && (
        <Link
          href="/doctors"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-deep-slate"
        >
          {action}
          <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}

export default function PatientDashboardPage() {
  return (
    <section className="min-h-screen bg-soft-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Dashboard Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-coral">
              PATIENT PORTAL
            </p>

            <h1 className="mt-2 text-2xl font-bold text-navy sm:text-3xl">
              Patient Dashboard
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your appointments and healthcare activities.
            </p>
          </div>

          <Link
            href="/doctors"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-deep-slate"
          >
            <Stethoscope size={18} />
            Find a Specialist
          </Link>
        </div>

        {/* Overview Cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overviewCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {card.title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-navy">
                      {card.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${card.color}`}>
                    <Icon size={23} />
                  </div>
                </div>

                <p className="mt-3 text-xs text-slate-400">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Upcoming Consultations */}
        <div className="mt-8 rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
            <div>
              <h2 className="font-bold text-navy sm:text-lg">
                Upcoming Consultations
              </h2>

              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Your next scheduled doctor appointments.
              </p>
            </div>

            <CalendarDays className="text-deep-slate" size={22} />
          </div>

          <EmptyState
            icon={CalendarDays}
            title="No upcoming consultations"
            description="You haven't booked any appointments yet. Find a specialist and schedule your first consultation."
            action="Explore Specialists"
          />
        </div>

        {/* Recent Appointments */}
        <div className="mt-8 rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
            <h2 className="font-bold text-navy sm:text-lg">
              Recent Appointments
            </h2>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              View your previous consultation records.
            </p>
          </div>

          <EmptyState
            icon={Stethoscope}
            title="No appointment history"
            description="Your completed and cancelled appointments will appear here."
          />
        </div>

        {/* Payment History */}
        <div className="mt-8 rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
            <h2 className="font-bold text-navy sm:text-lg">
              Payment History
            </h2>

            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Track your consultation payments and receipts.
            </p>
          </div>

          <EmptyState
            icon={ReceiptText}
            title="No payment records"
            description="Your payment transactions and downloadable receipts will appear here after booking."
          />
        </div>

      </div>
    </section>
  );
}
