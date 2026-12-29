import { ArrowRight, Check } from "lucide-react";
import BookCallButton from "./BookCallButton";
import Reveal from "./Reveal";
import { services } from "../data/content";
import { useTilt } from "../hooks/useTilt";

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const { ref, style, handleMove, handleLeave } = useTilt(6);
  return (
    <div
      ref={ref}
      style={style}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="group relative bg-white rounded-3xl p-8 shadow-soft border border-gray-100 transition-shadow duration-500 hover:shadow-2xl overflow-hidden h-full glow-border shimmer-line"
    >
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#2563eb]/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] mb-6 shadow-glow glow-pulse">
          <service.icon className="h-7 w-7 text-white" />
        </div>
        <h3 className="font-serif text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
        <p className="text-gray-600 leading-relaxed mb-6 text-sm">{service.description}</p>
        <ul className="space-y-2">
          {service.features.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-sm text-gray-700">
              <Check className="h-4 w-4 text-[#2563eb] flex-shrink-0" strokeWidth={3} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-24 lg:py-32 bg-gradient-to-b from-[#f8fafc]/50 to-transparent"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#2563eb] mb-4">
            What We Do
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Everything you need to
            <br />
            <span className="text-gradient-animated">acquire clients on autopilot</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Six connected services that work together as one machine — from the first ad impression to the
            booked appointment on your calendar.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => (
            <Reveal key={item.title} direction="scale" delay={`stagger-${(index % 3) + 1}`}>
              <ServiceCard service={item} />
            </Reveal>
          ))}
        </div>
        <Reveal direction="up" className="text-center mt-14">
          <p className="text-gray-600 mb-5">Want this running for your business?</p>
          <BookCallButton>
            Book a Free Strategy Call
            <ArrowRight className="h-4 w-4" />
          </BookCallButton>
        </Reveal>
      </div>
    </section>
  );
}
