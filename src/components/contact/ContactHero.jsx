import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-ice">
            We&apos;re Here to Help
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
            Get in Touch with{" "}
            <span className="text-ice">MediSync</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">
            Have a question, need assistance, or want to share feedback?
            Our support team is here to help you with your healthcare journey.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="#contact-form"
              className="rounded-xl bg-coral px-6 py-3 font-semibold text-white transition hover:bg-coral/90"
            >
              Send Us a Message
            </Link>

            <Link
              href="#support-information"
              className="rounded-xl border border-white/30 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Support Information
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <Mail className="mx-auto text-ice" size={25} />
              <p className="mt-3 font-semibold">Email Support</p>
              <p className="mt-1 text-sm text-slate-300">
                Contact our support team
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <Phone className="mx-auto text-ice" size={25} />
              <p className="mt-3 font-semibold">Phone Support</p>
              <p className="mt-1 text-sm text-slate-300">
                Get assistance by phone
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <MapPin className="mx-auto text-ice" size={25} />
              <p className="mt-3 font-semibold">Our Location</p>
              <p className="mt-1 text-sm text-slate-300">
                Bangladesh
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}