"use client";

import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section id="story" className="py-24 md:py-32 bg-pure-ivory">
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
            Our Heritage
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-green leading-tight">
            From Our Groves
            <br />
            <span className="text-leaf-green">To Your Home</span>
          </h2>
          <p className="mt-5 text-base text-forest-green/60 leading-relaxed max-w-2xl mx-auto">
            For generations, the Dhamodharan family has cultivated coconut palms
            and banana plantations in the fertile lands of Tamil Nadu. What began
            as traditional farming has blossomed into a commitment to pure, chemical-free
            Mara Chekku oil production — honouring ancestral methods while serving
            modern families.
          </p>
        </motion.div>

        {/* Story cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              icon: (
                <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="10" r="6" stroke="#2D6A4F" strokeWidth="2" />
                  <path d="M16 16v12" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" />
                  <path d="M10 22c0-3 3-6 6-6s6 3 6 6" stroke="#1B4332" strokeWidth="2" fill="none" />
                </svg>
              ),
              title: "Rooted in Tradition",
              desc: "Our coconut groves and banana plantations span generations. Every tree is nurtured with organic compost and traditional farming wisdom passed down through our family.",
            },
            {
              icon: (
                <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                  <path d="M16 4L18 12H26L20 17L22 25L16 20L10 25L12 17L6 12H14L16 4Z" fill="#D4A017" stroke="#D4A017" strokeWidth="1" />
                </svg>
              ),
              title: "The Mara Chekku Revival",
              desc: "Inspired by our grandmother's kitchen, we revived the ancient wooden cold-press method. Our Mara Chekku churns slowly, preserving every drop of nutrition and aroma.",
            },
            {
              icon: (
                <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                  <path d="M8 28V16C8 11.6 11.6 8 16 8C20.4 8 24 11.6 24 16V28" stroke="#2D6A4F" strokeWidth="2" fill="none" />
                  <circle cx="16" cy="16" r="4" fill="#D4A017" />
                  <path d="M4 28H28" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ),
              title: "Farm to Family, Direct",
              desc: "No middlemen, no adulteration. From our farm gate to your doorstep — pure Mara Chekku oil, fresh coconuts, premium bananas, and banana leaves for your celebrations.",
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-leaf-green/8 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 rounded-xl bg-fresh-sage flex items-center justify-center mb-5">
                {card.icon}
              </div>
              <h3 className="text-lg font-bold text-forest-green mb-2">
                {card.title}
              </h3>
              <p className="text-sm text-forest-green/60 leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
