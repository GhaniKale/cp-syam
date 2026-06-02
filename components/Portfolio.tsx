import { Briefcase, Users, Globe, Award } from "lucide-react";

const ACTIVITIES = [
  {
    icon: <Users className="w-7 h-7 text-[#FF7300]" />,
    title: "Rekrutmen Massal",
    desc: "Pelaksanaan rekrutmen dan seleksi calon PMI dari berbagai daerah di Indonesia.",
  },
  {
    icon: <Globe className="w-7 h-7 text-[#285943]" />,
    title: "Kunjungan Mitra Luar Negeri",
    desc: "Penjalin hubungan kerjasama dengan agency dan perusahaan di negara tujuan.",
  },
  {
    icon: <Briefcase className="w-7 h-7 text-[#0C2336]" />,
    title: "Pelatihan Bahasa & Skill",
    desc: "Program pelatihan intensif untuk mempersiapkan calon PMI sebelum keberangkatan.",
  },
  {
    icon: <Award className="w-7 h-7 text-[#FF7300]" />,
    title: "Sertifikasi Kompetensi",
    desc: "Membantu calon PMI mendapatkan sertifikasi kompetensi sesuai bidang kerja.",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 px-4 bg-gradient-to-b from-[#f0faf5] to-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#173E2A]/10 text-[#173E2A] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Portofolio
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-[#173E2A]">
            Aktivitas Perusahaan
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {ACTIVITIES.map((act) => (
            <div
              key={act.title}
              className="group bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#f6f9fa] group-hover:bg-[#FF7300]/10 flex items-center justify-center mb-5 transition-colors duration-300">
                {act.icon}
              </div>
              <h3 className="font-bold text-[#173E2A] text-xl mb-2">
                {act.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">{act.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
