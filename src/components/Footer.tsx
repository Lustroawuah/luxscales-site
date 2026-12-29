import { useRef, type CSSProperties, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

const socials = [
  { label: "IG", href: "https://www.instagram.com/luxscales.leads/", aria: "LuxScales on Instagram" },
  { label: "FB", href: "https://www.facebook.com/profile.php?id=61584496462101", aria: "LuxScales on Facebook" },
  { label: "IN", href: "https://www.linkedin.com/company/luxscales-marketign/?viewAsMember=true", aria: "LuxScales on LinkedIn" },
];

export default function Footer() {
  const stageRef = useRef<HTMLDivElement>(null);

  // Normalized pointer position (-0.5 … 0.5), spring-smoothed for the spotlight lag
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 70, damping: 20, mass: 0.6 });

  // Spotlight position (percent of the stage) — rests centered behind the headline
  const spotLeft = useTransform(sx, (v) => `${50 + v * 62}%`);
  const spotTop = useTransform(sy, (v) => `${50 + v * 52}%`);

  // Inner photo parallax (moves against the spotlight for depth)
  const imgX = useTransform(sx, (v) => v * -36);
  const imgY = useTransform(sy, (v) => v * -26);

  // Photo position inside the filled headline words ("lights" effect)
  const textBgPos = useTransform([sx, sy], (latest) => {
    const [x, y] = latest as number[];
    return `${50 + x * 46}% ${50 + y * 46}%`;
  });

  const filledTextStyle: CSSProperties = {
    backgroundImage: "url(/images/buyer-couple.webp)",
    backgroundSize: "170% auto",
    backgroundRepeat: "no-repeat",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
    WebkitTextStroke: "1px rgba(250,246,240,0.35)",
  };

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <footer className="relative overflow-hidden bg-[#172554] text-white">
      {/* Brand atmosphere: blue glow up top, deep navy/vignette below */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1e3a8a]/70 via-[#172554] to-[#0b1633]" aria-hidden />
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-[0.07]" aria-hidden />
      <motion.div
        style={{ left: spotLeft, top: spotTop }}
        className="pointer-events-none absolute h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563eb]/25 blur-[100px]"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-8">
        {/* Socials — centered circles */}
        <div className="flex justify-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.aria}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.08] border border-white/15 text-xs font-bold tracking-wide text-white/85 transition-all duration-300 hover:bg-[#d4a853] hover:text-[#172554] hover:border-[#d4a853]"
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* Centerpiece: cursor spotlight photo behind a massive headline */}
        <div
          ref={stageRef}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className="relative text-center pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-40 lg:pb-36"
        >
          <motion.div
            style={{ left: spotLeft, top: spotTop }}
            className="pointer-events-none absolute w-[min(82vw,580px)] aspect-square rounded-full overflow-hidden -translate-x-1/2 -translate-y-1/2 ring-1 ring-white/15"
            aria-hidden
          >
            <motion.img
              src="/images/buyer-couple.webp"
              alt=""
              style={{ x: imgX, y: imgY, scale: 1.18 }}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 rounded-full bg-[#172554]/25" />
          </motion.div>

          <h2 className="canvas-display relative text-[13.5vw] sm:text-7xl lg:text-8xl xl:text-[7.25rem] font-extrabold text-[#faf6f0] leading-[0.98] [text-shadow:0_2px_36px_rgba(7,13,38,0.45)]">
            Build a pipeline
            <br />
            that{" "}
            <motion.span style={{ ...filledTextStyle, backgroundPosition: textBgPos }}>knows</motion.span>{" "}
            where
            <br />
            clients{" "}
            <motion.span style={{ ...filledTextStyle, backgroundPosition: textBgPos }}>come from.</motion.span>
          </h2>

          <div className="relative mt-10 flex flex-col items-center">
            <Link to="/book" className="group inline-flex items-center" aria-label="Book a call with LuxScales">
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#d4a853] text-[#172554] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="-ml-5 rounded-full bg-[#d4a853] py-3.5 pl-9 pr-8 text-base font-semibold text-[#172554] transition-colors duration-300 group-hover:bg-[#e5bd68]">
                Book a Call
              </span>
            </Link>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-blue-100/70">
              <a href="mailto:lustro@luxscalesmarketing.com" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                <Mail className="h-4 w-4 text-[#d4a853]" /> lustro@luxscalesmarketing.com
              </a>
              <a href="tel:+233543039695" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                <Phone className="h-4 w-4 text-[#d4a853]" /> +233 54 303 9695
              </a>
            </div>
          </div>
        </div>

        {/* Bottom line: wordmark left, links + copyright centered */}
        <div className="relative flex flex-col items-center gap-5 text-center pt-4">
          <p className="sm:absolute sm:left-0 sm:bottom-0 leading-none text-left">
            <span className="block text-xl font-extrabold tracking-tight text-white">LuxScales</span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.28em] text-blue-200/60">Marketing</span>
          </p>

          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm">
            <Link to="/blog" className="text-white/85 underline underline-offset-4 decoration-white/40 hover:text-white transition-colors">
              Blog
            </Link>
            <Link to="/privacy" className="text-white/85 underline underline-offset-4 decoration-white/40 hover:text-white transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="text-white/85 underline underline-offset-4 decoration-white/40 hover:text-white transition-colors">
              Terms
            </Link>
          </nav>

          <p className="text-sm text-blue-100/70">
            © {new Date().getFullYear()} LuxScales. All rights reserved.
          </p>
          <p className="text-xs text-blue-200/50">
            Serving licensed realtors across the US, Canada, Europe, Dubai &amp; Africa.
          </p>
        </div>
      </div>
    </footer>
  );
}
