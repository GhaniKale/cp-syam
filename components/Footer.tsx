import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0C2336] text-white pt-14 pb-6 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Col 1 - Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-8 h-8 text-[#FF7300]" />
              <span className="font-extrabold text-xl">PT. Syam Indo Corpora</span>
            </div>
            <p className="text-white/60 leading-relaxed text-sm">
              Perusahaan Penempatan Pekerja Migran Indonesia (P3MI) yang
              terdaftar resmi dan berkomitmen pada penempatan tenaga kerja yang
              legal, aman, dan profesional.
            </p>
          </div>

          {/* Col 2 - Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-[#FF7300]">Menu</h4>
            <ul className="space-y-2 text-white/60 text-sm">
              <li><a href="#about" className="hover:text-white transition">Tentang Kami</a></li>
              <li><a href="#services" className="hover:text-white transition">Layanan</a></li>
              <li><a href="#legalitas" className="hover:text-white transition">Legalitas</a></li>
              <li><a href="#countries" className="hover:text-white transition">Negara Tujuan</a></li>
              <li><a href="#process" className="hover:text-white transition">Proses</a></li>
              <li><a href="#kontak" className="hover:text-white transition">Kontak</a></li>
            </ul>
          </div>

          {/* Col 3 - Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-[#FF7300]">Kontak</h4>
            <ul className="space-y-2 text-white/60 text-sm">
              <li>📍 Villa Nusa Indah V Blok SA1 No. 19, Ciangsana, Gunung Putri, Kab. Bogor, Jawa Barat</li>
              <li>📱 0813-1528-1136</li>
              <li>📧 syamindocorpora@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-sm">
            &copy; 2025 PT. Syam Indo Corpora. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">
            KBLI 78102 &mdash; Izin No. 26022500261580002
          </p>
        </div>
      </div>
    </footer>
  );
}
