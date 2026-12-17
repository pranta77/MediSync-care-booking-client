
import {
  Search,
  CalendarCheck,
  CreditCard,
  Stethoscope,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Find a Doctor",
    description:
      "Search for verified specialists by medical department, location, or specialty.",
    icon: Search,
    color: "bg-sky-100 text-sky-600",
  },
  {
    number: "02",
    title: "Pick Your Slot",
    description:
      "Explore available consultation slots and choose a time that works for you.",
    icon: CalendarCheck,
    color: "bg-orange-100 text-orange-600",
  },
  {
    number: "03",
    title: "Instant Payment",
    description:
      "Confirm your appointment with a secure and convenient online payment.",
    icon: CreditCard,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    number: "04",
    title: "Get Consultation",
    description:
      "Meet your specialist online or in person and receive professional care.",
    icon: Stethoscope,
    color: "bg-rose-100 text-rose-600",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#101B35] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#BFE8F5]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-[#FF6B6B]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BFE8F5]/20 bg-[#BFE8F5]/10 px-4 py-2 text-sm font-medium text-[#BFE8F5]">
            <CheckCircle2 size={16} />
            Simple & Convenient
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your Healthcare Journey,
            <span className="block text-[#BFE8F5]">Made Simple</span>
          </h2>

          <p className="mt-4 leading-7 text-slate-300">
            Getting professional healthcare should be easy. Follow four simple
            steps to connect with the right specialist.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition duration-300 hover:-translate-y-2 hover:border-[#BFE8F5]/40 hover:bg-white/[0.08]"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${step.color}`}
                  >
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="text-4xl font-bold text-white/10">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {step.title}
                </h3>

                <p className="mt-3 min-h-20 text-sm leading-7 text-slate-300">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <div className="absolute -right-4 top-11 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#263653] text-[#BFE8F5] lg:flex">
                    <ArrowRight size={16} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
