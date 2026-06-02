import { Target, Eye } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#FF7300]/10 text-[#FF7300] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Tentang Kami
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-[#173E2A] tracking-tight">
            Mengenal PT. Syam Indo Corpora
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left - about text */}
          <div className="space-y-6">
            <p className="text-gray-600 text-lg leading-relaxed">
              <strong className="text-[#173E2A]">PT. Syam Indo Corpora</strong>{" "}
              adalah Badan Perseroan yang didirikan pada tanggal 24 Februari 2025
              dengan Akte Notaris No. 51 yang dibuat dihadapan Eva Kurniasih S.H
              di Lebak, Banten.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Perusahaan telah mendapat pengesahan oleh Departemen Kehakiman RI
              dengan No. AHU-0016289.AH.01.01 Tahun 2025 dan bergerak di bidang
              Aktivitas Penyeleksian dan Penempatan Tenaga Kerja Luar Negeri (KBLI
              78102).
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Kami berkomitmen memberikan pelayanan terbaik dalam proses
              rekrutmen, pelatihan, dan penempatan pekerja migran Indonesia ke
              berbagai negara tujuan secara legal dan profesional.
            </p>
          </div>

          {/* Right - visi misi */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#173E2A] flex items-center justify-center">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-xl text-[#173E2A]">Visi</h3>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex gap-2">
                  <span className="text-[#FF7300] mt-1">●</span>
                  Meningkatkan kualitas hidup &amp; kesejahteraan PMI beserta keluarga
                </li>
                <li className="flex gap-2">
                  <span className="text-[#FF7300] mt-1">●</span>
                  Memperluas kesempatan kerja yang mengedepankan HAM
                </li>
                <li className="flex gap-2">
                  <span className="text-[#FF7300] mt-1">●</span>
                  Meningkatkan devisa negara
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#FF7300] flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-xl text-[#173E2A]">Misi</h3>
              </div>
              <ul className="space-y-2 text-gray-600">
                <li className="flex gap-2">
                  <span className="text-[#173E2A] mt-1">●</span>
                  Membantu pemerintah mengatasi pengangguran dan kemiskinan
                </li>
                <li className="flex gap-2">
                  <span className="text-[#173E2A] mt-1">●</span>
                  Pengembangan Sumber Daya Manusia
                </li>
                <li className="flex gap-2">
                  <span className="text-[#173E2A] mt-1">●</span>
                  Meningkatkan taraf hidup masyarakat Indonesia
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
