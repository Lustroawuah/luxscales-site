import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check, LoaderCircle, X } from "lucide-react";
import { submitLead } from "../../lib/submitLead";

export type ContactModalProps = { open: boolean; onClose: () => void };

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => document.getElementById("contact-name")?.focus(), 80);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSending(true);
    setError(false);
    const formData = new FormData(event.currentTarget);
    const lead = Object.fromEntries(formData.entries()) as Record<string, string>;
    const ok = await submitLead({
      source: "LuxScales Growth Plan Request",
      name: lead.name ?? "",
      email: lead.email ?? "",
      phone: lead.phone ?? "",
      agency: lead.agency ?? "",
      city: lead.city ?? "",
      budget: lead.budget ?? "",
      message: lead.message ?? "",
      company_website: lead.company_website ?? "",
    });
    setSending(false);
    if (!ok) {
      setError(true);
      return;
    }
    onClose();
    navigate("/book", {
      state: { name: lead.name ?? "", email: lead.email ?? "", phone: lead.phone ?? "", city: lead.city ?? "" },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#0f172a]/70 p-0 backdrop-blur-sm sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-labelledby="contact-title">
      <button className="absolute inset-0 cursor-default" onClick={onClose} aria-label="Close contact form" />
      <div className="modal-in relative max-h-[94vh] w-full max-w-[980px] overflow-y-auto rounded-t-[26px] bg-[#f8fafc] shadow-2xl sm:rounded-[26px]">
        <button onClick={onClose} className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full border border-black/15 bg-[#f8fafc] transition-colors hover:bg-white" aria-label="Close">
          <X size={18} />
        </button>

        <div className="grid md:grid-cols-[0.8fr_1.2fr]">
          <div className="relative overflow-hidden bg-[#172554] p-8 text-[#f8fafc] sm:p-10 md:p-12">
            <div className="absolute -bottom-16 -right-16 h-64 w-64 rounded-full border border-[#d4a853]/25" />
            <div className="relative">
              <p className="section-label !text-[#d4a853]">
                <span /> Let&rsquo;s talk growth
              </p>
              <h2 id="contact-title" className="mt-6 font-display text-4xl leading-[1.02] tracking-[-0.04em] sm:text-5xl">
                Your next client starts with a conversation.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-white/55">
                Tell us a little about your business, then pick your time on the next screen — it takes a
                minute to book.
              </p>
              <div className="mt-10 space-y-4 border-t border-white/15 pt-6 text-xs text-white/65">
                {["Free 30-minute strategy call", "Custom market and budget review", "No pressure, no long-term contract"].map((item) => (
                  <p key={item} className="flex items-center gap-2.5">
                    <Check size={14} className="text-[#d4a853]" /> {item}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-7 sm:p-10 md:p-12">
            <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
              <label>
                Leave this field empty
                <input name="company_website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" name="name" placeholder="Alex Morgan" required />
              <Field label="Email address" name="email" type="email" placeholder="alex@agency.com" required />
              <Field label="Phone number" name="phone" type="tel" placeholder="(555) 123-4567" />
              <Field label="Agency / brokerage" name="agency" placeholder="Your company" required />
              <Field label="City" name="city" placeholder="Your city" required />
              <label htmlFor="contact-budget">
                <span className="field-label">Monthly ad budget</span>
                <select id="contact-budget" name="budget" className="field-input" defaultValue="">
                  <option value="" disabled>Select a range</option>
                  <option>$1,500 – $2,500/mo</option>
                  <option>$2,500 – $5,000/mo</option>
                  <option>$5,000 – $10,000/mo</option>
                  <option>$10,000+/mo</option>
                  <option>Not sure yet</option>
                </select>
              </label>
              <label htmlFor="contact-message" className="sm:col-span-2">
                <span className="field-label">What would you like to improve?</span>
                <textarea id="contact-message" name="message" rows={3} className="field-input resize-none" placeholder="More buyer leads, better listing appointments, a predictable pipeline…" />
              </label>
            </div>
            {error && (
              <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-center text-sm text-rose-600">
                Something went wrong sending your request. Please try again.
              </p>
            )}
            <button
              type="submit"
              disabled={sending}
              className="group mt-6 flex w-full items-center justify-between rounded-full bg-[#0f172a] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#1e3a8a] disabled:opacity-70"
            >
              {sending ? "Sending…" : "Continue to booking"}
              {sending ? <LoaderCircle size={18} className="animate-spin" /> : <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />}
            </button>
            <p className="mt-3 text-center text-[10px] leading-relaxed text-black/45">
              By submitting, you agree to be contacted about your inquiry. We never sell your information.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

const AUTOCOMPLETE: Record<string, string> = {
  name: "name",
  email: "email",
  phone: "tel",
  agency: "organization",
  city: "address-level2",
};

function Field({ label, name, type = "text", placeholder, required = false }: { label: string; name: string; type?: string; placeholder: string; required?: boolean }) {
  const id = `contact-${name}`;
  return (
    <label htmlFor={id}>
      <span className="field-label">
        {label}
        {required && <span className="text-[#2563eb]"> *</span>}
      </span>
      <input id={id} name={name} type={type} required={required} autoComplete={AUTOCOMPLETE[name] ?? "on"} placeholder={placeholder} className="field-input" />
    </label>
  );
}
