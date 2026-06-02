import { FileText, ShieldCheck, Building2, BadgeCheck } from "lucide-react";

const LEGAL_ITEMS = [
  {
    icon: <FileText className="w-7 h-7 text-[#FF7300]" />,
    title: "Akta Notaris",
    value: "No. 51, Eva Kurniasih S.H, Lebak Banten",
  },
  {
    icon: <ShieldCheck className="w-7 h-7 text-[#285943]" />,
    title: "Pengesahan Kemenkumham",
    value: "AHU-0016289.AH.01.01 Tahun 2025",
  },
  {
    icon: <Building2 className="w-7 h-7 text-[#0C2336]" />,
    title: "Izin Usaha / SIUP",
    value: "26022500261580002",
  },
  {
    icon: <BadgeCheck className="w-7 h-7 text-[#FF7300]" />,
    title: "NIB",
    value: "2602250026158",
  },
];

export default function Legalitas() {
  return (
    <section id="legalitas" className="py-20 px-4 bg-gradient-to-b from-[#f0faf5] to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#173E2A]/10 text-[#173E2A] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Legalitas
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-[#173E2A]">
            Dokumen &amp; Legalitas Perusahaan
          </h2>
          <p className="text-gray-500 mt-3 text-lg max-w-2xl mx-auto">
            Seluruh perizinan telah memenuhi persyaratan sesuai perundang-undangan yang berlaku
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LEGAL_ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#f6f9fa] flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="font-bold text-[#173E2A] text-base mb-1">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
