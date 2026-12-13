import Image from "next/image";

const partners = [
  { logo: "/images/partners/ansi.png", label: "ANSI", type: "Numérique", url: "https://ansi.ne/" },
  { logo: "/images/partners/enabel.png", label: "Enabel", type: "Coopération belge", url: "https://www.enabel.be/fr/" },
  { logo: "/images/partners/cisv.jpeg", label: "CISV", type: "ONG internationale", url: "https://cisvto.org/" },
  { logo: "/images/partners/africa70.jpeg", label: "Africa '70", type: "ONG internationale", url: "https://www.africa70.org/" },
  { logo: "/images/partners/reca.png", label: "RECA Niger", type: "Institution agricole", url: "https://reca-niger.org/" },
  { logo: "/images/partners/ip-lait.png", label: "IP Lait", type: "Interprofession", url: "https://www.ip-lait.ch/fr/" },
  { logo: "/images/partners/rbm.webp", label: "RBM", type: "Réseau éleveurs", url: "https://www.maroobe.com/" },
  { logo: "/images/partners/snv.png", label: "SNV", type: "Coopération néerlandaise", url: "https://www.snv.org/" },
];

const marqueePartners = [...partners, ...partners, ...partners, ...partners];

export default function PartnersSection() {
  return (
    <section className="bg-white py-14 overflow-hidden">
      <div className="flex items-end justify-between px-6 md:px-10 mb-10">
        <h2 className="font-serif text-[28px] text-[#7B1C1C] leading-tight">
          Ils nous font confiance
        </h2>
      </div>

      <div
        className="relative overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 100px, black calc(100% - 100px), transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 100px, black calc(100% - 100px), transparent 100%)",
        }}
      >
        <div className="flex w-max gap-4 py-4 marquee-track">
          {marqueePartners.map((p, i) => (
            <a
              key={i}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-44 shrink-0 rounded-[20px] overflow-hidden border border-[#7B1C1C]/8 bg-white shadow-[0_2px_10px_rgba(123,28,28,0.05),0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_48px_rgba(123,28,28,0.12),0_4px_12px_rgba(0,0,0,0.06)] hover:-translate-y-1.5 transition-all duration-200 cursor-pointer"
            >
              <div className="w-full h-28 flex items-center justify-center relative bg-[#FAF6F2]">
                <div className="relative w-24 h-16">
                  <Image
                    src={p.logo}
                    alt={p.label}
                    fill
                    sizes="96px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="px-3.5 py-3 border-t border-[#7B1C1C]/6">
                <p className="text-[11px] font-medium text-[#3A1A0A] leading-snug">{p.label}</p>
                <p className="text-[10px] text-[#b09080] mt-0.5 tracking-wide">{p.type}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
