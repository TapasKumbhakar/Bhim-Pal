"use client";

import { useState } from "react";
import { useInView } from "@/hooks/useInView";

export default function Contact() {
  const { ref, visible } = useInView(0.1);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        const fieldError = data?.details
          ? Object.values(data.details).flat().find(Boolean)
          : null;
        setStatus("error");
        setFeedback(
          (typeof fieldError === "string" && fieldError) ||
            data?.error ||
            "Could not send your enquiry. Please check your details."
        );
        return;
      }

      setStatus("success");
      setFeedback("Thank you. Your enquiry has been received.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <section id="contact" className="bg-charcoal py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 md:gap-32">
        {/* Left */}
        <div ref={ref}>
          <span className="section-rule mb-8 inline-block" />
          <p className="text-[10px] tracking-[0.3em] text-terracotta mb-4">GET IN TOUCH</p>
          <h2
            className={`font-display text-ivory leading-none mb-8 transition-all duration-1000 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 300,
            }}
          >
            Let&apos;s Connect
          </h2>
          <p
            className={`text-stone-light leading-relaxed mb-12 transition-all duration-1000 delay-200 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ fontWeight: 300 }}
          >
            For exhibitions, commissions, architectural collaborations, and enquiries about
            Bhim Pal&apos;s work.
          </p>

          <div
            className={`space-y-6 transition-all duration-1000 delay-[400ms] ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <div>
              <p className="text-[9px] tracking-[0.25em] text-stone mb-2">PHONE</p>
              <a
                href="tel:9002871466"
                className="text-ivory text-lg hover:text-terracotta transition-colors"
                style={{ fontFamily: "var(--font-display)", fontWeight: 300 }}
              >
                +91 9002871466
              </a>
            </div>
            <div>
              <p className="text-[9px] tracking-[0.25em] text-stone mb-2">STUDIO</p>
              <p className="text-ivory-dark" style={{ fontWeight: 300 }}>
                Bhimpal Creation
                <br />
                West Bengal, India
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div
          className={`transition-all duration-1000 delay-[300ms] ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <form className="space-y-8" onSubmit={handleSubmit}>
            {(["name", "email"] as const).map((field) => (
              <div key={field}>
                <label className="block text-[9px] tracking-[0.25em] text-stone mb-3">
                  {field.toUpperCase()}
                </label>
                <input
                  type={field === "email" ? "email" : "text"}
                  required
                  value={form[field]}
                  onChange={(e) => setForm((f) => ({ ...f, [field]: e.target.value }))}
                  className="w-full bg-transparent border-b border-stone pb-3 text-ivory text-sm focus:outline-none focus:border-terracotta transition-colors"
                  style={{ fontWeight: 300 }}
                />
              </div>
            ))}
            <div>
              <label className="block text-[9px] tracking-[0.25em] text-stone mb-3">
                MESSAGE
              </label>
              <textarea
                rows={5}
                required
                minLength={10}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="w-full bg-transparent border-b border-stone pb-3 text-ivory text-sm focus:outline-none focus:border-terracotta transition-colors resize-none"
                style={{ fontWeight: 300 }}
              />
            </div>
            {feedback && (
              <p
                role="status"
                className={`text-xs ${
                  status === "error" ? "text-red-400" : "text-terracotta"
                }`}
              >
                {feedback}
              </p>
            )}
            <button
              type="submit"
              disabled={status === "submitting"}
              className="mt-4 px-10 py-4 border border-terracotta text-terracotta text-[10px] tracking-[0.25em] hover:bg-terracotta hover:text-ivory transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? "SENDING..." : "SEND ENQUIRY"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
