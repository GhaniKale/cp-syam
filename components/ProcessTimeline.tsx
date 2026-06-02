import {
  ClipboardList,
  UserCheck,
  GraduationCap,
  FileCheck,
  Plane,
  ShieldCheck,
} from "lucide-react";

const STEPS = [
  {
    icon: <ClipboardList className="w-7 h-7 text-white" />,
    title: "Pendaftaran",
    desc: "Calon PMI melakukan pendaftaran dan menyerahkan dokumen persyaratan.",
    color: "bg-[#173E2A]",
  },
  {
    icon: <UserCheck className="w-7 h-7 text-white" />,
    title: "Seleksi",
    desc: "Proses seleksi administrasi, kesehatan, dan kompetensi.",
    color: "bg-[#285943]",
  },
  {
    icon: <GraduationCap className="w-7 h-7 text-white" />,
    title: "Pelatihan",
    desc: "Pelatihan bahasa, keterampilan, dan orientasi pra-pemberangkatan.",
    color: "bg-[#FF7300]",
  },
  {
    icon: <FileCheck className="w-7 h-7 text-white" />,
    title: "Dokumen & Visa",
    desc: "Pengurusan paspor, visa kerja, dan dokumen legal lainnya.",
    color: "bg-[#0C2336]",
  },
  {
    icon: <Plane className="w-7 h-7 text-white" />,
    title: "Pemberangkatan",
    desc: "Keberangkatan resmi ke negara tujuan dengan pendampingan.",
    color: "bg-[#173E2A]",
  },
  {
    icon: <ShieldCheck className="w-7 h-7 text-white" />,
    title: "Perlindungan",
    desc: "Monitoring dan perlindungan selama masa kerja di luar negeri.",
    color: "bg-[#FF7300]",
  },
];

export default function ProcessTimeline() {
  return (
    <section id="process" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#FF7300]/10 text-[#FF7300] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Proses Penempatan
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-[#173E2A]">
            Alur Kerja Kami
          </h2>
          <p className="text-gray-500 mt-3 text-lg max-w-2xl mx-auto">
            Proses transparan dari pendaftaran hingga penempatan dan perlindungan
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STEPS.map((step, i) => (
            <div
              key={step.title}
              className="relative bg-white rounded-2xl shadow-lg border border-gray-100 p-7 hover:shadow-xl transition-all duration-300"
            >
              {/* Step number */}
              <span className="absolute top-4 right-5 text-5xl font-black text-gray-100">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div
                className={`w-14 h-14 rounded-2xl ${step.color} flex items-center justify-center mb-4`}
              >
                {step.icon}
              </div>
              <h3 className="font-bold text-[#173E2A] text-xl mb-2">
                {step.title}
              </h3>
              <p className="text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
