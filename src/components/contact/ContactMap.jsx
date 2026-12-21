
import { MapPin, ExternalLink } from "lucide-react";

export default function ContactMap() {
  return (
    <section className="bg-soft-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="rounded-full bg-ice px-4 py-2 text-sm font-semibold text-navy">
            Our Location
          </span>

          <h2 className="mt-5 text-3xl font-bold text-navy sm:text-4xl">
            Find Us in Bangladesh
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Explore Bangladesh using the interactive map below.
            This is a general country-level map, not a specific office location.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <iframe
            title="Interactive map of Bangladesh"
            src="https://www.openstreetmap.org/export/embed.html?bbox=88.0%2C20.5%2C92.8%2C26.7&layer=map"
            width="100%"
            height="450"
            loading="lazy"
            className="block border-0"
          />

          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-ice p-3 text-navy">
                <MapPin size={22} />
              </div>

              <div>
                <h3 className="font-semibold text-navy">
                  Bangladesh
                </h3>
                <p className="text-sm text-slate-500">
                  General map view
                </p>
              </div>
            </div>

            <a
              href="https://www.openstreetmap.org/#map=7/23.7/90.4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-coral hover:underline"
            >
              Open Full Map
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
