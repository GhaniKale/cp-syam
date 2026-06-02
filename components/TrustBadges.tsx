import { FileCheck2, Award, Globe } from "lucide-react";

const BADGES = [
  {
    icon: <FileCheck2 className="w-8 h-8 text-[#285943]" />,
    title: "OSS Registered",
    desc: "Terdaftar di Sistem OSS Nasional",
  },
  {
    icon: <Award className="w-8 h-8 text-[#FF7300]" />,
    title: "ISO 9001:2015",
    desc: "Standar Manajemen Mutu Internasional",
  },
  {
    icon: <Globe className="w-8 h-8 text-[#0C2336]" />,
    title: "KBLI 78102",
    desc: "Penempatan Tenaga Kerja Luar Negeri",
  },
];

export default function TrustBadges() {
  return (
    <section className="relative z-20 max-w-4xl mx-auto px-4 -mt-12 mb-16">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {BADGES.map((badge) => (
          <div
            key={badge.title}
            className="flex flex-col items-center text-center bg-white rounded-2xl shadow-lg shadow-gray-200/60 border border-gray-100 px-6 py-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#f0faf5] flex items-center justify-center mb-3">
              {badge.icon}
            </div>
            <h3 className="font-bold text-[#173E2A] text-lg">{badge.title}</h3>
            <p className="text-gray-500 text-sm mt-1">{badge.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
