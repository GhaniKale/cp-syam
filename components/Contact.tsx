import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="kontak" className="py-20 px-4 bg-gradient-to-br from-[#0C2336] via-[#173E2A] to-[#285943] relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full bg-[#FF7300]/10 blur-3xl" />
      <div className="absolute bottom-[-80px] left-[-80px] w-[300px] h-[300px] rounded-full bg-[#285943]/30 blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <span className="inline-block bg-white/10 text-white font-semibold text-sm px-4 py-1.5 rounded-full mb-4 backdrop-blur-sm border border-white/20">
          Hubungi Kami
        </span>
        <h2 className="text-3xl lg:text-5xl font-black text-white mb-4">
          Siap Bekerja di Luar Negeri?
        </h2>
        <p className="text-white/70 text-lg max-w-2xl mx-auto mb-12">
          Hubungi kami sekarang untuk konsultasi gratis tentang peluang kerja di luar negeri
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#FF7300] flex items-center justify-center mx-auto mb-4">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-bold text-white text-lg mb-1">WhatsApp</h3>
            <p className="text-white/70">0813-1528-1136</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#285943] flex items-center justify-center mx-auto mb-4">
              <Mail className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-bold text-white text-lg mb-1">Email</h3>
            <p className="text-white/70">syamindocorpora@gmail.com</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[#0C2336] flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-bold text-white text-lg mb-1">Alamat</h3>
            <p className="text-white/70 text-sm">Villa Nusa Indah V Blok SA1 No. 19, Ciangsana, Gunung Putri, Kab. Bogor, Jawa Barat</p>
          </div>
        </div>

        <a
          href="https://wa.me/6281315281136"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#FF7300] hover:bg-[#e56600] text-white text-xl font-bold px-10 py-5 rounded-full shadow-2xl shadow-orange-500/30 transition-all duration-300 hover:scale-105"
        >
          <MessageCircle size={24} /> Chat WhatsApp Sekarang
        </a>
      </div>
    </section>
  );
}
