import { ChevronRight, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[75vh] flex items-center justify-center overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0C2336] via-[#173E2A] to-[#285943]" />
      {/* Decorative circles */}
      <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-[#FF7300]/10 blur-3xl" />
      <div className="absolute bottom-[-80px] left-[-80px] w-[350px] h-[350px] rounded-full bg-[#285943]/30 blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#FF7300] animate-pulse" />
          <span className="text-white/90 text-sm font-medium">
            P3MI Resmi Terdaftar &mdash; Izin No. 26022500261580002
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight mb-6 tracking-tight">
          Rekrutmen &amp; Penempatan{" "}
          <span className="text-[#FF7300]">Tenaga Kerja Indonesia</span>{" "}
          Profesional
        </h1>

        <p className="text-lg sm:text-xl lg:text-2xl text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed">
          PT. Syam Indo Corpora adalah mitra terpercaya dalam seleksi,
          pelatihan, dan penempatan tenaga kerja migran ke berbagai negara
          secara legal, profesional, dan beretika.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/6281315281136"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#FF7300] hover:bg-[#e56600] text-white text-lg font-bold px-8 py-4 rounded-full shadow-2xl shadow-orange-500/30 transition-all duration-300 hover:scale-105"
          >
            <Phone size={20} /> Hubungi via WhatsApp
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/30 text-white text-lg font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300"
          >
            Pelajari Lebih Lanjut <ChevronRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
