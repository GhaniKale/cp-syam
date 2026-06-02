import { User, Crown, Shield } from "lucide-react";

const ORG = [
  {
    icon: <Crown className="w-8 h-8 text-[#FF7300]" />,
    name: "Direktur Utama",
    role: "Pimpinan tertinggi perusahaan",
    bg: "bg-gradient-to-br from-[#173E2A] to-[#285943]",
    text: "text-white",
  },
  {
    icon: <Shield className="w-8 h-8 text-[#285943]" />,
    name: "Direktur Operasional",
    role: "Mengawasi operasional harian",
    bg: "bg-white",
    text: "text-[#173E2A]",
  },
  {
    icon: <User className="w-8 h-8 text-[#0C2336]" />,
    name: "Manager Rekrutmen",
    role: "Mengelola proses seleksi dan rekrutmen",
    bg: "bg-white",
    text: "text-[#173E2A]",
  },
  {
    icon: <User className="w-8 h-8 text-[#FF7300]" />,
    name: "Manager Pelatihan",
    role: "Mengelola program pelatihan PMI",
    bg: "bg-white",
    text: "text-[#173E2A]",
  },
  {
    icon: <User className="w-8 h-8 text-[#285943]" />,
    name: "Admin & Keuangan",
    role: "Mengelola administrasi dan keuangan",
    bg: "bg-white",
    text: "text-[#173E2A]",
  },
  {
    icon: <User className="w-8 h-8 text-[#0C2336]" />,
    name: "Legal & Compliance",
    role: "Memastikan kepatuhan hukum dan perizinan",
    bg: "bg-white",
    text: "text-[#173E2A]",
  },
];

export default function OrgStructure() {
  return (
    <section id="struktur" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#FF7300]/10 text-[#FF7300] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Organisasi
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-[#173E2A]">
            Struktur Organisasi
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ORG.map((person, i) => (
            <div
              key={person.name}
              className={`${person.bg} rounded-2xl shadow-lg border border-gray-100 p-7 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${i === 0 ? "sm:col-span-2 lg:col-span-3" : ""}`}
            >
              <div
                className={`w-16 h-16 rounded-full ${i === 0 ? "bg-[#FF7300]/20" : "bg-[#f0faf5]"} flex items-center justify-center mx-auto mb-4`}
              >
                {person.icon}
              </div>
              <h3 className={`font-bold text-xl mb-1 ${person.text}`}>
                {person.name}
              </h3>
              <p className={`text-sm ${i === 0 ? "text-white/70" : "text-gray-400"}`}>
                {person.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
