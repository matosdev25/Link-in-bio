import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowLeft,
  Code2,
  Download,
  Eye,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
  Twitch,
  Youtube,
} from "lucide-react";

const pdfUrl = "/Media_Kit_OFMARTIIN_2026.pdf";

const socialLinks = [
  { label: "TikTok", href: "https://www.tiktok.com/@ofmartiin", icon: Music2 },
  { label: "Instagram", href: "https://www.instagram.com/ofmartiin/", icon: Instagram },
  { label: "Twitch", href: "https://www.twitch.tv/ofmartiin25", icon: Twitch },
  { label: "YouTube", href: "https://www.youtube.com/@ofmartiin", icon: Youtube },
  { label: "MatosDev", href: "https://www.instagram.com/_matosdev/", icon: Code2 },
];

export const metadata: Metadata = {
  title: "Media Kit | OFMARTIIN",
  description:
    "Media Kit oficial de OFMARTIIN — Martín Matos. Creador de contenido, filmmaker móvil y desarrollador web de Colón, Panamá.",
  openGraph: {
    title: "Media Kit | OFMARTIIN",
    description:
      "Media Kit oficial de OFMARTIIN — Martín Matos. Creador de contenido, filmmaker móvil y desarrollador web de Colón, Panamá.",
    url: "https://links.matosdev.xyz/media-kit",
    siteName: "MatosDev Links",
    locale: "es_PA",
    type: "website",
  },
};

export default function MediaKitPage() {
  return (
    <main className="page-shell min-h-screen px-4 py-5 text-ink sm:px-6 sm:py-8">
      <div className="studio-grid pointer-events-none fixed inset-0 opacity-20" />

      <div className="relative mx-auto flex w-full max-w-[430px] flex-col gap-4 pb-[calc(24px+env(safe-area-inset-bottom))]">
        <section className="liquid-card rounded-[30px] p-5 pt-6 text-ink">
          <div className="relative z-10 flex items-center justify-between">
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-brand-red">
              / MEDIA KIT 2026
            </p>
            <div className="red-rule" />
          </div>

          <div className="relative z-10 mt-6 flex items-center gap-4">
            <div className="relative h-[88px] w-[88px] shrink-0 overflow-hidden rounded-full border border-white/70 bg-white/50 shadow-[0_12px_32px_rgb(var(--color-ink)_/_0.12)]">
              <Image
                src="/images/profile/martin-matos-profile.jpg"
                alt="Martín Matos — OFMARTIIN"
                fill
                priority
                sizes="88px"
                className="object-cover object-center"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-3xl font-black tracking-tight text-ink">OFMARTIIN</h1>
              <p className="mt-0.5 text-base font-semibold text-ink/70">Martín Matos</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-ink/55">
                <MapPin className="h-3.5 w-3.5 text-brand-red" />
                Colón, Panamá 🇵🇦
              </p>
            </div>
          </div>

          <p className="relative z-10 mt-5 text-[15px] leading-6 text-ink/68">
            Soy Martín Matos, creador de contenido, filmmaker móvil y desarrollador web de Colón,
            Panamá. Combino tecnología, producción audiovisual y creatividad para mostrar productos
            de forma auténtica y desarrollar experiencias digitales que conectan a las marcas con su
            audiencia.
          </p>

          <div className="relative z-10 mt-6 grid gap-3 sm:grid-cols-2">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-red-200/60 bg-[linear-gradient(180deg,rgba(255,72,72,0.94),rgba(255,43,43,0.88))] px-4 text-sm font-semibold text-white shadow-[0_16px_38px_rgba(255,43,43,0.30),inset_0_1px_1px_rgba(255,255,255,0.55),inset_0_-12px_20px_rgba(130,0,0,0.18)] outline-none transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-red-200/70"
            >
              <Eye className="h-5 w-5" />
              Ver Media Kit
            </a>
            <a
              href={pdfUrl}
              download
              className="primary-action-pill inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-ink outline-none transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <Download className="h-5 w-5 text-brand-red" />
              Descargar PDF
            </a>
          </div>
        </section>

        <section className="liquid-card rounded-[26px] p-5 text-ink">
          <div className="relative z-10">
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-brand-red">
              / COLABORACIONES
            </p>
            <p className="mt-3 text-[15px] leading-6 text-ink/68">
              Disponible para colaboraciones, campañas de contenido y oportunidades como embajador
              de marca.
            </p>
          </div>
        </section>

        <section className="liquid-card rounded-[26px] p-5 text-ink">
          <div className="relative z-10">
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-brand-red">
              / REDES SOCIALES
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-inset flex min-h-12 items-center gap-2.5 rounded-[18px] px-3 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:bg-white/50"
                >
                  <Icon className="h-5 w-5 shrink-0 text-brand-red" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="liquid-card rounded-[26px] p-5 text-ink">
          <div className="relative z-10">
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-brand-red">
              / CONTACTO
            </p>
            <div className="mt-4 grid gap-2.5">
              <a
                href="mailto:martin@matosdev.xyz"
                className="liquid-inset flex min-h-12 items-center gap-3 rounded-[18px] px-4 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-white/50"
              >
                <Mail className="h-5 w-5 shrink-0 text-brand-red" />
                martin@matosdev.xyz
              </a>
              <a
                href="https://wa.me/50761912312"
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-inset flex min-h-12 items-center gap-3 rounded-[18px] px-4 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-white/50"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-whatsapp" />
                +507 6191-2312
              </a>
            </div>
          </div>
        </section>

        <a
          href="https://links.matosdev.xyz/"
          className="mx-auto inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-bold text-ink/70 transition hover:bg-white/40 hover:text-brand-red"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver a links
        </a>
      </div>
    </main>
  );
}
