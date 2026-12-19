"use client";

import { motion } from "motion/react";

const testimonials = [
  {
    text: "A'mansi toujours un peu plus pour votre épanouissement en produits lactés de qualité gouttez et vous verre...",
    name: "Mohamed Moha",
    url: "https://www.facebook.com/share/1NENqKuaHt/",
    avatar: "M",
    avatarBg: "#E87020",
    featured: true,
  },
  {
    text: "Il faut goûter wallahi pour comprendre surtout si vous etes de la team des citadins qui connaissent le goût des met naturelles du Niger",
    name: "Amy Bickou",
    url: "https://www.facebook.com/share/1MT9Urc3Wr/",
    avatar: "A",
    avatarBg: "#5A8C1A",
    featured: false,
  },
  {
    text: "En tout cas pour le sourire de toute la famille",
    name: "Boubacar Soumaila",
    url: "https://www.facebook.com/share/1JLRDES4Gu/",
    avatar: "B",
    avatarBg: "#7B1C1C",
    featured: false,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-14 px-6 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-8"
      >
        <h2 className="font-serif text-[28px] md:text-[32px] text-[#7B1C1C] leading-tight">
          La parole à notre communauté
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {testimonials.map((temo, i) => (
          <motion.a
            key={i}
            href={temo.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Voir le commentaire de ${temo.name} sur Facebook`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            className={`relative rounded-[20px] p-6 flex flex-col cursor-pointer ${
              temo.featured
                ? "bg-[#7B1C1C] border-transparent"
                : "bg-[#FDF8F2] border border-[#7B1C1C]/10"
            }`}
          >
            <span
              className={`font-serif text-[56px] leading-none -mb-3 block ${
                temo.featured ? "text-white/20" : "text-[#7B1C1C]/12"
              }`}
            >
              &quot;
            </span>

            <p className={`font-serif text-[15px] leading-[1.75] italic mb-5 flex-1 ${
              temo.featured ? "text-white/90" : "text-[#2C1A0E]"
            }`}>
              &ldquo;{temo.text}&rdquo;
            </p>

            <div className={`w-full h-px mb-4 ${temo.featured ? "bg-white/25" : "bg-[#7B1C1C]/20"}`} />

            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-[15px] font-medium text-white shrink-0"
                style={{ background: temo.avatarBg }}
              >
                {temo.avatar}
              </div>
              <div>
                <div className={`text-xs font-medium ${temo.featured ? "text-[#FAD060]" : "text-[#7B1C1C]"}`}>
                  {temo.name}
                </div>
                <div className={`text-[11px] mt-0.5 ${temo.featured ? "text-white/55" : "text-[#9a7a6a]"}`}>
                  Commentaire Facebook
                </div>
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
