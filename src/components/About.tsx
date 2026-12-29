import { Quote } from "lucide-react";
import Reveal from "./Reveal";
import { story } from "../data/content";

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#2563eb]/8 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#d4a853]/8 rounded-full blur-3xl" />
      <div className="relative max-w-4xl mx-auto px-5 lg:px-8">
        <Reveal className="text-center mb-10">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#2563eb] mb-4">
            {story.badge}
          </span>
        </Reveal>
        <Reveal delay="stagger-1">
          <h2 className="font-sans font-extrabold tracking-tight text-4xl lg:text-5xl font-bold text-gray-900 mb-10 leading-[1.1] text-center">
            {story.heading}
          </h2>
        </Reveal>
        <Reveal delay="stagger-2" className="flex items-center justify-center gap-4 mb-12">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#2563eb]/40" />
          <span className="flex h-2 w-2 rounded-full bg-[#d4a853]" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#2563eb]/40" />
        </Reveal>
        <div className="space-y-6 mb-16">
          {story.paragraphs.map((item, index) => (
            <Reveal key={index} delay={`stagger-${index + 1}`}>
              <p className="text-lg lg:text-xl text-gray-600 leading-relaxed font-light">{item}</p>
            </Reveal>
          ))}
        </div>
        <Reveal direction="scale" className="mb-16">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#2563eb] to-[#17140f] p-10 lg:p-12 overflow-hidden glow-border">
            <div className="absolute inset-0 dot-pattern opacity-15" />
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#d4a853]/15 rounded-full blur-3xl" />
            <div className="relative">
              <Quote className="h-10 w-10 text-[#d4a853]/60 mb-4" />
              <p className="font-sans font-extrabold tracking-tight text-2xl lg:text-3xl font-medium text-white leading-snug mb-4">{`"If we help you grow, you'll never need to look anywhere else."`}</p>
              <p className="text-sm text-white/60 tracking-wide uppercase">— The LuxScales Promise</p>
            </div>
          </div>
        </Reveal>
        <Reveal className="text-center mb-12">
          <h3 className="font-sans font-extrabold tracking-tight text-2xl lg:text-3xl font-bold text-gray-900 mb-3">What drives us</h3>
          <p className="text-gray-500">
            Three principles that shape every system we build and every relationship we hold.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {story.pillars.map((item, index) => (
            <Reveal key={item.title} direction="up" delay={`stagger-${index + 1}`}>
              <div className="group relative h-full bg-white rounded-3xl p-7 shadow-soft border border-gray-100 transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:border-[#2563eb]/30 overflow-hidden glow-border shimmer-line">
                <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#2563eb]/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] mb-5 shadow-glow glow-pulse">
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-sans font-extrabold tracking-tight text-lg font-bold text-gray-900 mb-2.5">{item.title}</h4>
                  <p className="text-gray-600 leading-relaxed text-sm">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
