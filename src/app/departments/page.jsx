
import Link from "next/link";
import {
  HeartPulse,
  Brain,
  Baby,
  ScanFace,
  Bone,
  Stethoscope,
  ArrowRight,
} from "lucide-react";

const departments = [
  {
    name: "Cardiology",
    description:
      "Get expert care for heart health, cardiovascular conditions, and prevention.",
    icon: HeartPulse,
  },
  {
    name: "Neurology",
    description:
      "Find specialists for brain, nerve, and nervous system conditions.",
    icon: Brain,
  },
  {
    name: "Pediatrics",
    description:
      "Discover healthcare professionals dedicated to children's health and development.",
    icon: Baby,
  },
  {
    name: "Dermatology",
    description:
      "Get professional care for skin, hair, and nail conditions.",
    icon: ScanFace,
  },
  {
    name: "Orthopedics",
    description:
      "Find specialists for bones, joints, muscles, and mobility.",
    icon: Bone,
  },
  {
    name: "General Medicine",
    description:
      "Access primary healthcare and guidance for your general health needs.",
    icon: Stethoscope,
  },
];

export default function DepartmentsPage() {
  return (
    <main className="min-h-screen bg-soft-white">
      {/* Hero */}
      <section className="bg-navy px-4 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-3xl">
          <span className="inline-block rounded-full bg-ice/15 px-4 py-2 text-sm font-medium text-ice">
            MediSync Departments
          </span>

          <h1 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Explore Healthcare Departments
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-soft-white/75 sm:text-base">
            Find the right medical specialists for your healthcare needs.
            Explore our departments and connect with qualified professionals.
          </p>

          <Link
            href="/doctors"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-coral px-6 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Find Specialists
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Departments */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-coral">
            Our Specialties
          </p>

          <h2 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">
            Browse by Department
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
            Choose a department to explore available doctors and their
            consultation services.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => {
            const Icon = department.icon;

            return (
              <Link
                key={department.name}
                href={`/doctors?department=${encodeURIComponent(department.name)}`}
                className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-ice hover:shadow-lg"
              >
                <div className="flex size-14 items-center justify-center rounded-2xl bg-ice text-navy transition group-hover:bg-navy group-hover:text-white">
                  <Icon size={27} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-navy">
                  {department.name}
                </h3>

                <p className="mt-3 min-h-14 text-sm leading-6 text-gray-500">
                  {department.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-coral">
                  Explore Doctors
                  <ArrowRight
                    size={17}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
