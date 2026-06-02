const COUNTRIES = [
  { name: "Jepang", flag: "🇯🇵", sector: "Manufaktur, Perawatan" },
  { name: "Korea Selatan", flag: "🇰🇷", sector: "Industri, Perikanan" },
  { name: "Taiwan", flag: "🇹🇼", sector: "Manufaktur, Perawatan" },
  { name: "Malaysia", flag: "🇲🇾", sector: "Perkebunan, Konstruksi" },
  { name: "Singapura", flag: "🇸🇬", sector: "Domestik, Perhotelan" },
  { name: "Hong Kong", flag: "🇭🇰", sector: "Domestik" },
  { name: "Arab Saudi", flag: "🇸🇦", sector: "Domestik, Konstruksi" },
  { name: "UEA", flag: "🇦🇪", sector: "Perhotelan, Konstruksi" },
];

export default function Countries() {
  return (
    <section id="countries" className="py-20 px-4 bg-gradient-to-b from-white to-[#f0faf5]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#173E2A]/10 text-[#173E2A] font-semibold text-sm px-4 py-1.5 rounded-full mb-4">
            Negara Tujuan
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-[#173E2A]">
            Negara Penempatan
          </h2>
          <p className="text-gray-500 mt-3 text-lg max-w-2xl mx-auto">
            Penempatan tenaga kerja Indonesia ke berbagai negara dengan peluang kerja terbaik
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {COUNTRIES.map((c) => (
            <div
              key={c.name}
              className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 text-center hover:shadow-xl hover:-translate-y-1 hover:border-[#FF7300]/30 transition-all duration-300"
            >
              <span className="text-5xl block mb-3">{c.flag}</span>
              <h3 className="font-bold text-[#173E2A] text-lg">{c.name}</h3>
              <p className="text-gray-400 text-sm mt-1">{c.sector}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
