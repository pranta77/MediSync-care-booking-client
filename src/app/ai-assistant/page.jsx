"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import {
  Bot,
  Send,
  User,
  LoaderCircle,
  AlertTriangle,
  Stethoscope,
  MapPin,
  GraduationCap,
  ArrowRight,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const initialMessage = {
  role: "assistant",
  content:
    "Hello! I'm MediSync's AI Health Assistant. You can describe your symptoms or ask general healthcare questions. I'll help you understand which medical department may be appropriate.",
};

export default function AIHealthAssistantPage() {
  const [messages, setMessages] = useState([initialMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const message = input.trim();

    if (!message || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: "user", content: message },
    ]);

    setInput("");
    setError("");
    setLoading(true);

    try {
      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Please sign in again to use the AI Assistant.");
      }

      const response = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenData.token}`,
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to get an AI response. Please try again.",
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: data.reply,
          department: data.department,
          urgency: data.urgency,
          specialists: data.specialists || [],
          disclaimer: data.disclaimer,
        },
      ]);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-soft-white">
      {/* Hero */}
      <section className="bg-navy px-4 py-12 text-center text-white sm:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-ice text-navy">
            <Bot size={34} />
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-ice">
            MediSync Smart Healthcare
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            AI Health Assistant
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
            Describe your symptoms and get initial health guidance, department
            recommendations, and relevant medical specialists.
          </p>
        </div>
      </section>

      {/* Chat */}
      <section className="mx-auto max-w-5xl px-4 py-10">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Chat header */}
          <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ice text-navy">
              <HeartPulse size={23} />
            </div>

            <div>
              <h2 className="font-bold text-navy">MediSync AI Assistant</h2>
              <p className="text-xs text-slate-500">
                Healthcare guidance and specialist recommendations
              </p>
            </div>

            <div className="ml-auto flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Online
            </div>
          </div>

          {/* Messages */}
          <div className="max-h-150 min-h-87.5 space-y-6 overflow-y-auto bg-slate-50/70 p-4 sm:p-6">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 ${
                  message.role === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    message.role === "user"
                      ? "bg-navy text-white"
                      : "bg-ice text-navy"
                  }`}
                >
                  {message.role === "user" ? (
                    <User size={18} />
                  ) : (
                    <Bot size={19} />
                  )}
                </div>

                <div
                  className={`max-w-[85%] space-y-4 sm:max-w-[80%] ${
                    message.role === "user" ? "text-right" : ""
                  }`}
                >
                  <div
                    className={`inline-block whitespace-pre-line rounded-2xl px-4 py-3 text-left text-sm leading-7 ${
                      message.role === "user"
                        ? "rounded-tr-sm bg-navy text-white"
                        : "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {message.content}
                  </div>

                  {message.role === "assistant" &&
                    message.urgency === "emergency" && (
                      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-left">
                        <div className="flex items-center gap-2 font-bold text-red-700">
                          <AlertTriangle size={19} />
                          Emergency Warning
                        </div>
                        <p className="mt-2 text-sm leading-6 text-red-700">
                          Please seek immediate emergency medical care. Do not
                          delay seeking help while using this AI assistant.
                        </p>
                      </div>
                    )}

                  {message.role === "assistant" &&
                    message.department &&
                    message.urgency !== "emergency" && (
                      <div className="rounded-xl border border-ice bg-white p-4 text-left">
                        <div className="flex items-center gap-2 text-sm font-bold text-navy">
                          <Stethoscope size={18} />
                          Recommended Department
                        </div>
                        <p className="mt-2 text-lg font-bold text-navy">
                          {message.department}
                        </p>
                        <span className="mt-2 inline-block rounded-full bg-ice/60 px-3 py-1 text-xs font-semibold capitalize text-navy">
                          {message.urgency} priority
                        </span>
                      </div>
                    )}

                  {message.role === "assistant" &&
                    message.specialists?.length > 0 && (
                      <div className="space-y-3 text-left">
                        <h3 className="font-bold text-navy">
                          Recommended Specialists
                        </h3>

                        {message.specialists.map((doctor) => (
                          <div
                            key={doctor._id}
                            className="rounded-xl border border-slate-200 bg-white p-4"
                          >
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                              {doctor.profileImage ? (
                                <Image
                                  src={doctor.profileImage}
                                  alt={doctor.fullName}
                                  width={200}
                                  height={200}
                                  className="h-14 w-14 rounded-xl object-cover"
                                />
                              ) : (
                                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-ice text-navy">
                                  <Stethoscope size={24} />
                                </div>
                              )}

                              <div className="min-w-0 flex-1">
                                <h4 className="font-bold text-navy">
                                  {doctor.fullName}
                                </h4>
                                <p className="text-sm text-slate-600">
                                  {doctor.specialization}
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                  {doctor.qualification}
                                </p>
                              </div>

                              <div className="sm:text-right">
                                <p className="font-bold text-navy">
                                  ৳{doctor.consultationFee}
                                </p>
                                <p className="flex items-center gap-1 text-xs text-slate-500 sm:justify-end">
                                  <MapPin size={12} />
                                  {doctor.location}
                                </p>
                              </div>
                            </div>

                            <Link
                              href={`/doctors/${doctor._id}`}
                              className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy/90"
                            >
                              View Doctor
                              <ArrowRight size={16} />
                            </Link>
                          </div>
                        ))}
                      </div>
                    )}

                  {message.role === "assistant" && message.disclaimer && (
                    <p className="flex items-start gap-2 text-xs leading-5 text-slate-500">
                      <ShieldCheck
                        size={15}
                        className="mt-0.5 shrink-0 text-coral"
                      />
                      {message.disclaimer}
                    </p>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-ice text-navy">
                  <Bot size={19} />
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
                  <LoaderCircle size={17} className="animate-spin" />
                  Analyzing your question...
                </div>
              </div>
            )}

            {error && (
              <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-slate-200 bg-white p-4 sm:p-5"
          >
            <label
              htmlFor="health-message"
              className="mb-2 block text-sm font-semibold text-navy"
            >
              Describe your symptoms or ask a health question
            </label>

            <div className="flex items-end gap-2">
              <textarea
                id="health-message"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !loading) {
                    e.preventDefault();
                    e.currentTarget.form?.requestSubmit();
                  }
                }}
                rows={2}
                maxLength={2000}
                placeholder="For example: I have a persistent headache..."
                className="min-h-14 flex-1 resize-none rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-navy focus:ring-2 focus:ring-ice"
              />

              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy text-white transition hover:bg-navy/90 disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Send message"
              >
                {loading ? (
                  <LoaderCircle size={20} className="animate-spin" />
                ) : (
                  <Send size={19} />
                )}
              </button>
            </div>

            <p className="mt-2 text-right text-xs text-slate-400">
              {input.length}/2000 characters
            </p>
          </form>
        </div>

        {/* Safety notice */}
        <div className="mt-6 flex gap-3 rounded-xl border border-coral/30 bg-white p-4">
          <AlertTriangle size={21} className="shrink-0 text-coral" />
          <div>
            <h3 className="text-sm font-bold text-navy">
              Important Medical Disclaimer
            </h3>
            <p className="mt-1 text-xs leading-6 text-slate-600">
              This AI assistant provides general health information and initial
              guidance only. It cannot diagnose medical conditions or replace a
              qualified healthcare professional. For emergencies, seek immediate
              medical attention.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
