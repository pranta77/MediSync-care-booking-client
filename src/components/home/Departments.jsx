
import Link from "next/link";
import {
  HeartPulse,
  Brain,
  Baby,
  ScanFace,
  Bone,
  Stethoscope,
  ArrowUpRight,
} from "lucide-react";

const departments = [
  {
    name: "Cardiology",
    description: "Expert care for your heart and cardiovascular health.",
    icon: HeartPulse,
    color: "bg-rose-50 text-rose-500",
    doctors: "Heart Specialists",
  },
  {
    name: "Neurology",
    description: "Advanced care for brain and nervous system conditions.",
    icon: Brain,
    color: "bg-indigo-50 text-indigo-500",
    doctors: "Brain Specialists",
  },
  {
    name: "Pediatrics",
    description: "Compassionate healthcare for infants and children.",
    icon: Baby,
    color: "bg-sky-50 text-sky-500",
    doctors: "Child Specialists",
  },
  {
    name: "Dermatology",
    description: "Professional care for healthy skin, hair, and nails.",
    icon: ScanFace,
    color: "bg-orange-50 text-orange-500",
    doctors: "Skin Specialists",
  },
  {
    name: "Orthopedics",
    description: "Treatment for bones, joints, and muscle conditions.",
    icon: Bone,
    color: "bg-emerald-50 text-emerald-600",
    doctors: "Bone Specialists",
  },
  {
    name: "General Medicine",
    description: "Complete primary care for your everyday health needs.",
    icon: Stethoscope,
    color: "bg-cyan-50 text-cyan-600",
    doctors: "General Physicians",
  },
];

export default function Departments() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="mb-3 inline-block rounded-full bg-ice/50 px-4 py-2 text-sm font-semibold text-navy">
              Our Medical Departments
            </span>

            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              Healthcare for Every{" "}
              <span className="text-coral">Need</span>
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Explore specialized medical departments and connect with
              experienced healthcare professionals.
            </p>
          </div>

          <Link
            href="/doctors"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition hover:text-coral"
          >
            Explore Specialists
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department) => {
            const Icon = department.icon;

            return (
              <Link
                key={department.name}
                href={`/doctors?department=${encodeURIComponent(department.name)}`}
                className="group rounded-2xl border border-slate-100 bg-soft-white p-6 transition duration-300 hover:-translate-y-1 hover:border-ice hover:bg-white hover:shadow-xl hover:shadow-navy/5"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${department.color}`}
                  >
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-coral"
                  />
                </div>

                <h3 className="text-xl font-bold text-navy">
                  {department.name}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600">
                  {department.description}
                </p>

                <div className="mt-5 border-t border-slate-200 pt-4">
                  <span className="text-sm font-medium text-deep-slate">
                    {department.doctors}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
