import {
  Users,
  GraduationCap,
  FileSearch,
  Plane,
  Handshake,
  HeartPulse,
} from "lucide-react";

const SERVICES = [
  {
    icon: <FileSearch className="w-8 h-8 text-[#FF7300]" />,
    title: "Seleksi & Rekrutmen",
    desc: "Proses seleksi ketat sesuai standar negara tujuan dan kompetensi yang dibutuhkan.",
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-[#285943]" />,
    title: "Pelatihan & Sertifikasi",
    desc: "Pelatihan bahasa, keterampilan kerja, dan budaya negara tujuan sebelum keberangkatan.",
  },
  {
    icon: <Plane className="w-8 h-8 text-[#0C2336]" />,
    title: "Penempatan Luar Negeri",
    desc: "Penempatan legal ke berbagai negara tujuan dengan perjanjian kerja yang jelas.",
  },
  {
    icon: <Handshake className="w-8 h-8 text-[#FF7300]" />,
    title: "Kerjasama Mitra Usaha",
    desc: "Kerjasama dengan agency dan perusahaan di negara tujuan untuk memastikan penempatan terbaik.",
  },
  {
    icon: <HeartPulse className="w-8 h-8 text-[#285943]" />,
    title: "Perlindungan PMI",
    desc: "Perlindungan hak-hak pekerja migran sepanjang masa kerja di luar negeri.",
  },
  {
    icon: <Users className="w-8 h-8 text-[#0C2336]" />,
    title: "Konsultasi Karir",
    desc: "Bimbingan karir dan konsultasi peluang kerja luar negeri untuk calon PMI.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#FF7300]/10 text-[#FF7300] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Layanan Kami
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-[#173E2A]">
            Layanan Profesional
          </h2>
          <p className="text-gray-500 mt-3 text-lg max-w-2xl mx-auto">
            Kami menyediakan layanan lengkap dari rekrutmen hingga penempatan dan perlindungan PMI
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc) => (
            <div
              key={svc.title}
              className="group bg-white rounded-2xl shadow-lg border border-gray-100 p-7 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#f0faf5] group-hover:bg-[#FF7300]/10 flex items-center justify-center mb-5 transition-colors duration-300">
                {svc.icon}
              </div>
              <h3 className="font-bold text-[#173E2A] text-xl mb-2">
                {svc.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">{svc.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
