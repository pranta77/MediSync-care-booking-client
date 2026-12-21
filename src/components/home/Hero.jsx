
"use client";

import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Stethoscope,
  ShieldCheck,
  Clock3,
  HeartPulse,
} from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-soft-white">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-32 -top-32 size-112.5 rounded-full bg-ice/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 size-100 rounded-full bg-coral/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-28 lg:px-10">
        {/* Left Content */}
        <div className="max-w-2xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-ice bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-ice">
              <HeartPulse size={16} />
            </span>
            Your Health, Our Priority
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl font-bold leading-[1.15] tracking-tight text-navy sm:text-5xl lg:text-6xl"
          >
            Better Healthcare,
            <span className="mt-2 block">
              <span className="text-coral">Better Life.</span>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-8 text-deep-slate/75 sm:text-lg"
          >
            Connect with trusted healthcare specialists, discover the right
            clinics, and book your consultations with confidence. Your
            healthcare journey starts here.
          </motion.p>

          {/* Search Form */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.35 }}
            action="/doctors"
            method="GET"
            className="mt-9 rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_15px_50px_rgba(16,27,53,0.08)]"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex items-center gap-3 rounded-xl bg-soft-white px-4 py-3">
                <Stethoscope className="shrink-0 text-coral" size={20} />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-slate-500">
                    Specialty
                  </span>
                  <input
                    type="text"
                    name="department"
                    placeholder="e.g. Cardiology"
                    className="mt-1 w-full bg-transparent text-sm font-medium text-navy outline-none placeholder:text-slate-400"
                  />
                </span>
              </label>

              <label className="flex items-center gap-3 rounded-xl bg-soft-white px-4 py-3">
                <MapPin className="shrink-0 text-coral" size={20} />
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold text-slate-500">
                    Location
                  </span>
                  <input
                    type="text"
                    name="location"
                    placeholder="Enter your city"
                    className="mt-1 w-full bg-transparent text-sm font-medium text-navy outline-none placeholder:text-slate-400"
                  />
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-coral px-6 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#f45d5d] sm:w-auto"
            >
              Find a Doctor
              <ArrowRight size={18} />
            </button>
          </motion.form>

          {/* Trust Indicators */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-9 flex flex-wrap gap-x-7 gap-y-4"
          >
            <div className="flex items-center gap-2 text-sm font-medium text-deep-slate">
              <ShieldCheck size={19} className="text-emerald-600" />
              Verified Specialists
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-deep-slate">
              <Clock3 size={19} className="text-emerald-600" />
              Easy Appointment Booking
            </div>
          </motion.div>
        </div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <div className="absolute -right-5 -top-5 size-32 rounded-full bg-ice/70 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] bg-ice p-3 shadow-2xl shadow-navy/10">
            <Image
              src="https://distro.health/assets/Healthcare_professionals_team_photo_dfd344c0-B8OTzGEr.png"
              alt="Healthcare professional ready to help patients"
              width={1000}
              height={800}
              priority
              className="h-105 w-full rounded-[1.5rem] object-cover object-top sm:h-130"
            />

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="absolute bottom-8 left-7 right-7 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:left-9 sm:right-auto sm:w-70"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-ice text-navy">
                  <HeartPulse size={23} />
                </div>

                <div>
                  <p className="text-sm font-bold text-navy">
                    Healthcare Made Simple
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Find care that fits your needs
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Decorative Circle */}
          <div className="absolute -bottom-7 -right-5 z-0 flex size-20 items-center justify-center rounded-full border-10 border-soft-white bg-coral text-white shadow-lg">
            <HeartPulse size={28} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
