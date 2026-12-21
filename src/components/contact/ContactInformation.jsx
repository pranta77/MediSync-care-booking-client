
import {
  Mail,
  Phone,
  MapPin,
  ShieldAlert,
  Clock,
  Headphones,
} from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    title: "Email Support",
    value: "Add official support email",
    description: "For questions, feedback, and general assistance.",
    color: "bg-ice text-navy",
  },
  {
    icon: Headphones,
    title: "Support Hotline",
    value: "Add official phone number",
    description: "Contact MediSync support for platform assistance.",
    color: "bg-coral/10 text-coral",
  },
  {
    icon: ShieldAlert,
    title: "National Emergency",
    value: "999",
    description: "Bangladesh emergency service for police, fire, and ambulance.",
    color: "bg-red-50 text-red-600",
    href: "tel:999",
  },
  {
    icon: Phone,
    title: "Health Advice Hotline",
    value: "16263",
    description: "Government health advice and information service.",
    color: "bg-ice text-navy",
    href: "tel:16263",
  },
];

export default function ContactInformation() {
  return (
    <section
      id="support-information"
      className="bg-soft-white py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="rounded-full bg-ice px-4 py-2 text-sm font-semibold text-navy">
            Contact Information
          </span>

          <h2 className="mt-5 text-3xl font-bold text-navy sm:text-4xl">
            We&apos;re Always Ready to Help
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Find the right contact information for platform support
            and emergency assistance.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}
                >
                  <Icon size={24} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-navy">
                  {item.title}
                </h3>

                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-2 inline-block font-semibold text-coral hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-2 font-semibold text-coral">
                    {item.value}
                  </p>
                )}

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <MapPin className="shrink-0 text-ice" size={24} />
            <div>
              <h3 className="font-semibold">MediSync Location</h3>
              <p className="text-sm text-slate-300">
                Bangladesh
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Clock size={18} className="text-ice" />
            Platform support hours will be announced.
          </div>
        </div>
      </div>
    </section>
  );
}
