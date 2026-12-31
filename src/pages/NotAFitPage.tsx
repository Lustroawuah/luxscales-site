import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Check, House, LoaderCircle } from "lucide-react";
import { useSeo } from "../hooks/useSeo";
import { submitLead } from "../lib/submitLead";

const INPUT_CLASS =
  "w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-base text-gray-900 placeholder-gray-400 focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20 focus:outline-none transition-all";

/** Where visitors who aren't licensed yet are sent instead of the calendar. */
export default function NotAFitPage() {
  useSeo({
    title: "Not the Right Fit Yet",
    description: "LuxScales works with licensed real estate professionals.",
    path: "/not-a-fit",
    noindex: true,
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    // Routed through the secure lead endpoint like the main form.
    const sent = await submitLead({
      name: String(form.get("name")).trim(),
      email: String(form.get("email")).trim(),
      phone: String(form.get("phone")).trim(),
      agency: "Getting licensed",
      city: "Not provided",
      message: "Getting licensed — asked to be kept posted about working together once licensed.",
      source: "LuxScales Not Licensed Yet",
    });
    setStatus(sent ? "sent" : "failed");
  };
  return (
    <div className="min-h-screen bg-[#ffffff] flex flex-col">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0f172a] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white">Skip to main content</a>
        <div className="max-w-3xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#2563eb] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to site
          </Link>
          <Link to="/" className="flex items-center">
            <img src="/images/logo-nav.webp" alt="LuxScales Agency" className="h-9 w-auto object-contain" />
          </Link>
        </div>
      </header>
      <main id="main-content" className="flex-1 flex items-center justify-center px-5 lg:px-8 py-12">
        <div className="w-full max-w-xl text-center">
          <div className="flex justify-center mb-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] shadow-glow">
              <House className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Not the right fit <span className="text-gradient">just yet</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-10">
            Thanks for your interest. We only work with licensed real estate professionals, so we can't offer
            you a strategy call right now. Once you have your license, we'd love to talk.
          </p>
          <div className="rounded-3xl border border-gray-100 bg-white shadow-soft p-6 sm:p-8 text-left">
            {status === "sent" ? (
              <div role="status" className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#2563eb]/10">
                  <Check className="h-6 w-6 text-[#2563eb]" strokeWidth={3} />
                </div>
                <h2 className="font-serif text-xl font-bold text-gray-900 mb-2">Thanks, we'll be in touch</h2>
                <p className="text-gray-600">
                  Good luck with your license. Come back and book a call as soon as you have it.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 className="font-serif text-xl font-bold text-gray-900 mb-1">Want us to stay in touch?</h2>
                <p className="text-sm text-gray-500 mb-6">
                  Leave your details and we'll follow up with you about working together once you're licensed.
                </p>
                <div className="space-y-4">
                  <label className="block">
                    <span className="block text-sm font-medium text-gray-700 mb-2">Your name</span>
                    <input
                      name="name"
                      required
                      autoComplete="name"
                      pattern=".*\S.*"
                      className={INPUT_CLASS}
                    />
                  </label>
                  <label className="block">
                    <span className="block text-sm font-medium text-gray-700 mb-2">Email address</span>
                    <input name="email" type="email" required autoComplete="email" className={INPUT_CLASS} />
                  </label>
                  <label className="block">
                    <span className="block text-sm font-medium text-gray-700 mb-2">
                      Phone number <span className="font-normal text-gray-500">(optional)</span>
                    </span>
                    <input name="phone" type="tel" autoComplete="tel" className={INPUT_CLASS} />
                  </label>
                </div>
                {status === "failed" && (
                  <p
                    role="alert"
                    className="text-sm text-red-600 bg-red-50 rounded-lg px-4 py-2 mt-4 text-center"
                  >
                    Something went wrong sending your details. Please try again.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary w-full justify-center mt-6 disabled:opacity-40"
                >
                  {status === "sending" ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Keep Me Posted"
                  )}
                </button>
                <p className="text-xs text-center text-gray-500 mt-4">
                  We never sell your information. Read our{" "}
                  <Link to="/privacy" className="underline hover:text-[#2563eb]">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-8">
            Already licensed?{" "}
            <Link to="/book" className="text-[#2563eb] underline">
              Go back to the questions
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
