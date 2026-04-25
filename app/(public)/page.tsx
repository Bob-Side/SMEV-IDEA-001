"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const LotusSVG = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 40 40"
    className="w-8 h-8 inline-block"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M20 34 C20 34 8 26 8 16 C8 10 14 6 20 10 C26 6 32 10 32 16 C32 26 20 34 20 34Z"
      fill="#B8860B"
      opacity="0.9"
    />
    <path
      d="M20 34 C20 34 10 22 12 14 C14 8 20 10 20 10 C20 10 26 8 28 14 C30 22 20 34 20 34Z"
      fill="#B8860B"
    />
    <path
      d="M20 34 C20 34 14 24 16 16 C17.5 11 20 10 20 10 C20 10 22.5 11 24 16 C26 24 20 34 20 34Z"
      fill="#F5F0E8"
    />
    <ellipse cx="20" cy="10" rx="2" ry="3" fill="#B8860B" />
  </svg>
);

const services = [
  {
    name: "Tuina",
    description: "Traditionelle chinesische Massage, ganzheitlich und tief entspannend.",
  },
  {
    name: "Kopf",
    description: "Fördert die Durchblutung, reduziert Stress und sorgt für ein frisches Hautbild.",
  },
  {
    name: "Fußreflexzonen",
    description: "Intensive Entspannung für müde Füße, fördert Wohlbefinden & Regeneration.",
  },
  {
    name: "Hot Stone",
    description: "Wohltuende Wärme und sanfte Massage zur tiefen Entspannung von Körper und Geist.",
  },
  {
    name: "Gua Sha",
    description: "Traditionelle Schabetechnik zur tiefen Muskelentspannung.",
  },
  {
    name: "Paar",
    description: "Genießen Sie eine entspannende Massage zu zweit – Wohlfühlzeit für Paare.",
  },
];

const pricing = [
  { duration: "30 Min.", single: "39 €", pair: "78 €" },
  { duration: "45 Min.", single: "53 €", pair: "106 €" },
  { duration: "60 Min.", single: "66 €", pair: "132 €" },
  { duration: "75 Min.", single: "81 €", pair: "162 €" },
  { duration: "90 Min.", single: "96 €", pair: "192 €" },
  { duration: "120 Min.", single: "126 €", pair: "252 €" },
];

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="text-charcoal">
      {/* NAV */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled ? "bg-white shadow-sm" : "bg-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2 font-semibold text-lg">
            <LotusSVG />
            <span
              className="font-cormorant text-xl font-semibold"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Sun Massage
            </span>
          </a>
          <div className="flex items-center gap-6 text-sm font-medium">
            <a
              href="#massagen"
              className="hover:text-gold transition-colors"
            >
              Massagen
            </a>
            <a
              href="#preise"
              className="hover:text-gold transition-colors"
            >
              Preise
            </a>
            <a
              href="#ueber-uns"
              className="hover:text-gold transition-colors"
            >
              Über uns
            </a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="hero"
        className="relative flex items-center justify-center min-h-screen text-white"
        style={{
          background: "linear-gradient(135deg, #1a1a1a 0%, #3a3a3a 100%)",
        }}
      >
        <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
          <h1
            className="text-5xl sm:text-6xl font-semibold mb-4 leading-tight"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Zeit für Entspannung
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-8">
            Deine Massage-Praxis in 1110 Wien
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/booking"
              className="inline-block bg-gold text-white px-8 py-3 rounded font-semibold hover:opacity-90 transition-opacity text-center"
            >
              Jetzt Buchen
            </Link>
            <a
              href="https://wa.me/436647558656"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border-2 border-sage text-sage px-8 py-3 rounded font-semibold hover:bg-sage hover:text-white transition-colors text-center"
            >
              WhatsApp Schreiben
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="massagen" className="py-16 sm:py-20" style={{ background: "#f0f5ee" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2
            className="text-4xl sm:text-5xl font-semibold text-center mb-12"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Unsere Massagen
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {services.map((service) => (
              <div
                key={service.name}
                className="bg-white rounded-lg p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3
                  className="text-xl sm:text-2xl font-semibold mb-2 text-gold"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  {service.name}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="preise" className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2
            className="text-4xl sm:text-5xl font-semibold text-center mb-12"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Unsere Preise
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-gold">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Dauer</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Massage</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Paarmassage</th>
                </tr>
              </thead>
              <tbody>
                {pricing.map((row, i) => (
                  <tr
                    key={row.duration}
                    className={`border-b border-gray-100 ${
                      i % 2 === 0 ? "bg-white" : "bg-cream"
                    }`}
                  >
                    <td className="py-3 px-4 font-medium">{row.duration}</td>
                    <td className="py-3 px-4 text-center">{row.single}</td>
                    <td className="py-3 px-4 text-center">{row.pair}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-sm text-gray-500 text-center">
            Optional: Schröpfen &amp; Gua Sha +3 € · Hot Stone +6 €
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <section id="ueber-uns" className="py-16 sm:py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div>
              <h2
                className="text-4xl sm:text-5xl font-semibold mb-6"
                style={{ fontFamily: "var(--font-cormorant), serif" }}
              >
                Über uns
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
                Schwere körperliche Arbeit, eine für unseren Körper unnatürliche Haltung bei
                Computer- und Schreibtischarbeiten, übermäßiger Smart-Phone-Gebrauch (Stichwort
                Handy-Nacken), große sportliche Anstrengungen – dies und vieles Anderes führen in
                unserer Gesellschaft immer häufiger zu Problemen und Schmerzen in der Muskulatur
                im Kopf-, Nacken-, Schulter- und Rückenbereich. Wir bieten unseren Kunden und
                Kundinnen spezielle Massagetechniken, um sie von diesem Verspannungs- bzw.
                Überlastungsschmerzen zu befreien bzw. diese zu lindern.
              </p>
              <div className="border-l-4 border-gold bg-white rounded-r p-4">
                <p className="font-semibold text-gold mb-1">Wichtig!</p>
                <p className="text-sm text-gray-700">
                  Für Frauen: Bitte unbedingt eine vorhandene Schwangerschaft bekanntgeben. In den
                  ersten fünf Schwangerschaftsmonaten sollten Sie aber von einer Massage absehen.
                </p>
              </div>
            </div>
            <div
              className="rounded-lg overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #c5d4c0 0%, #8FAF7E 100%)",
                minHeight: "320px",
              }}
              aria-label="Foto Platzhalter"
            />
          </div>
        </div>
      </section>

      {/* CONTACT + FOOTER */}
      <footer id="kontakt" style={{ background: "#f0f5ee" }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="grid md:grid-cols-3 gap-8 sm:gap-12">
            {/* Col 1: Logo + Name */}
            <div className="flex flex-col items-start gap-3">
              <div className="flex items-center gap-2">
                <LotusSVG />
                <span
                  className="text-xl font-semibold"
                  style={{ fontFamily: "var(--font-cormorant), serif" }}
                >
                  Sun Massage
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Ihre Wohlfühl-Oase in Wien.
              </p>
            </div>

            {/* Col 2: Address + Hours */}
            <div className="text-sm text-gray-700 space-y-1">
              <p className="font-semibold text-charcoal mb-2">Kontakt &amp; Öffnungszeiten</p>
              <p>Simmeringer Hauptstraße 3/1b</p>
              <p>1110 Wien</p>
              <p>
                Tel:{" "}
                <a href="tel:+436647558656" className="hover:text-gold transition-colors">
                  +43 664 755 86 56
                </a>
              </p>
              <p>
                E-Mail:{" "}
                <a
                  href="mailto:office@sunmassage.at"
                  className="hover:text-gold transition-colors"
                >
                  office@sunmassage.at
                </a>
              </p>
              <div className="pt-3 space-y-0.5">
                <p>Mo, Mi, Do, Fr: 10:00–20:00 Uhr</p>
                <p>Di: geschlossen</p>
                <p>Sa, So: 10:00–19:00 Uhr</p>
              </div>
            </div>

            {/* Col 3: Google Maps */}
            <div className="rounded-lg overflow-hidden h-48 md:h-auto min-h-[180px]">
              <iframe
                title="Sun Massage Standort"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2659.4!2d16.4199!3d48.1721!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476da82a7a64c8c3%3A0x1b2c3d4e5f6a7b8c!2sSimmeringer+Hauptstra%C3%9Fe+3%2C+1110+Wien!5e0!3m2!1sde!2sat!4v1700000000000!5m2!1sde!2sat"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "180px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 pt-6 border-t border-sage/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
            <p>© 2025 Sun Massage</p>
            <nav className="flex gap-4">
              <a href="#" className="hover:text-gold transition-colors">
                Impressum
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                Datenschutz
              </a>
              <a href="#" className="hover:text-gold transition-colors">
                AGB
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
