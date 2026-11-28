"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/catalog";

function StepIcon({ icon }: { icon: string }) {
  const icons: Record<string, React.ReactNode> = {
    sun: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="5" fill="#D4A017" />
        <g stroke="#D4A017" strokeWidth="2" strokeLinecap="round">
          <line x1="14" y1="2" x2="14" y2="5" />
          <line x1="14" y1="23" x2="14" y2="26" />
          <line x1="2" y1="14" x2="5" y2="14" />
          <line x1="23" y1="14" x2="26" y2="14" />
          <line x1="5.4" y1="5.4" x2="7.5" y2="7.5" />
          <line x1="20.5" y1="20.5" x2="22.6" y2="22.6" />
          <line x1="5.4" y1="22.6" x2="7.5" y2="20.5" />
          <line x1="20.5" y1="7.5" x2="22.6" y2="5.4" />
        </g>
      </svg>
    ),
    press: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
        <rect x="8" y="6" width="12" height="16" rx="2" stroke="#1B4332" strokeWidth="2" fill="none" />
        <path d="M14 2V6" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
        <path d="M11 11H17" stroke="#D4A017" strokeWidth="2" strokeLinecap="round" />
        <path d="M11 15H17" stroke="#D4A017" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 22H16" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    filter: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
        <path d="M4 6H24L18 14V22L10 26V14L4 6Z" stroke="#2D6A4F" strokeWidth="2" fill="none" strokeLinejoin="round" />
        <circle cx="20" cy="8" r="3" fill="#D4A017" />
      </svg>
    ),
    bottle: (
      <svg className="w-7 h-7" viewBox="0 0 28 28" fill="none">
        <path d="M11 4H17V8L19 10V24C19 25.1 18.1 26 17 26H11C9.9 26 9 25.1 9 24V10L11 8V4Z" stroke="#1B4332" strokeWidth="2" fill="none" />
        <rect x="11" y="4" width="6" height="2" fill="#1B4332" rx="1" />
        <path d="M12 14H16" stroke="#D4A017" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 17H16" stroke="#D4A017" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  };

  return <>{icons[icon] || icons.sun}</>;
}

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-bold text-golden-oil uppercase tracking-widest mb-4">
            The Mara Chekku Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-green leading-tight">
            From Coconut to
            <br />
            <span className="text-leaf-green">Liquid Gold</span>
          </h2>
          <p className="mt-5 text-base text-forest-green/60 leading-relaxed">
            Our traditional 4-step process ensures every drop retains its full
            nutritional profile, natural aroma, and authentic taste.
          </p>
        </motion.div>

        {/* Timeline grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative"
            >
              <div className="bg-pure-ivory rounded-2xl p-7 h-full border border-leaf-green/8 hover:border-leaf-green/20 transition-colors group">
                {/* Step number */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-fresh-sage group-hover:bg-forest-green/10 flex items-center justify-center transition-colors">
                    <StepIcon icon={step.icon} />
                  </div>
                  <span className="text-xs font-bold text-golden-oil uppercase tracking-widest">
                    Step {String(step.step).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-base font-bold text-forest-green mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-forest-green/55 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector line (hidden on last item and mobile) */}
              {i < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-leaf-green/20" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
