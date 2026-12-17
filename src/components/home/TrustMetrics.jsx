
import {
  ShieldCheck,
  Stethoscope,
  CalendarCheck,
  HeartHandshake,
} from "lucide-react";

const trustFeatures = [
  {
    icon: ShieldCheck,
    title: "Verified Specialists",
    description:
      "Doctor profiles go through an administrative verification process before receiving verified status.",
  },
  {
    icon: Stethoscope,
    title: "Specialized Healthcare",
    description:
      "Explore different medical departments and find specialists based on your healthcare needs.",
  },
  {
    icon: CalendarCheck,
    title: "Convenient Booking",
    description:
      "Choose available consultation slots and manage your appointments in one place.",
  },
  {
    icon: HeartHandshake,
    title: "Patient-Focused Care",
    description:
      "A simple platform designed to make connecting with healthcare professionals easier.",
  },
];

export default function TrustMetrics() {
  return (
    <section className="bg-soft-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            <span className="inline-block rounded-full bg-ice/60 px-4 py-2 text-sm font-semibold text-navy">
              Why Choose MediSync?
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
              Healthcare You Can
              <span className="block text-coral">
                Trust and Depend On
              </span>
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-slate-600">
              We bring patients and healthcare professionals together through
              a convenient, transparent, and patient-focused healthcare
              platform.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl text-navy p-5">
                <ShieldCheck className="mb-3 text-ice" size={28} />
                <h3 className="font-semibold text-white">
                  Trust & Safety
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Verification-focused healthcare access.
                </p>
              </div>

              <div className="rounded-2xl bg-ice/50 p-5">
                <HeartHandshake className="mb-3 text-navy" size={28} />
                <h3 className="font-semibold text-navy">
                  Patient First
                </h3>
                <p className="mt-2 text-sm leading-6 text-deep-slate">
                  Designed around patient convenience.
                </p>
              </div>
            </div>
          </div>

          {/* Right Features */}
          <div className="grid gap-4 sm:grid-cols-2">
            {trustFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-ice hover:shadow-xl hover:shadow-navy/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ice/50 text-navy transition group-hover:bg-navy group-hover:text-white">
                    <Icon size={24} />
                  </div>

                  <span className="mt-5 block text-xs font-bold tracking-widest text-coral">
                    0{index + 1}
                  </span>

                  <h3 className="mt-2 text-lg font-bold text-navy">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
