import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { siteConfig } from "@/app/lib/site";
import { sectionLinks } from "@/app/lib/sections";
import SectionLink from "@/app/components/ui/SectionLink";
import LegalLinks from "@/app/components/ui/LegalLinks";


/*
 * Site footer: logo + short description + support email, two link columns
 * (home sections; legal documents in a modal),
 * a "Get the app" card, then a bottom bar with copyright and social links.
 */

// Section links on the home page
const infoLinks = sectionLinks;

const socialLinks = [
  { label: "Instagram", href: siteConfig.instagram },
  { label: "Facebook", href: siteConfig.socials.find((url) => url.includes("facebook.com")) ?? "" },
];

// Cached (Cache Components need this for `new Date()`); refreshed daily so the year rolls over
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

type FooterLink = { label: string; href: string } | { label: string; sectionId: string };

const linkClass = "text-zinc-400 transition-colors hover:text-primary";

function LinkColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-heading text-lg font-semibold text-white">{title}</h2>
      <ul className="mt-5 space-y-3.5">
        {links.map((link) =>
          "sectionId" in link ? (
            <li key={link.sectionId}>
              <SectionLink sectionId={link.sectionId} className={linkClass}>
                {link.label}
              </SectionLink>
            </li>
          ) : (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

export default async function Footer() {
  const year = await currentYear();

  return (
    <footer className="bg-zinc-800 text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-8 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] lg:gap-10">
          {/* Brand (tablet: brand and app card share the first row, links go below) */}
          <div className="sm:order-1 lg:order-none">
            <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block">
              <Image src="/images/logo-light.png" alt={`${siteConfig.name} logo`} width={160} height={34} />
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed text-zinc-400">
              GST Invoice Billing App: helping shops, retailers, wholesalers and distributors.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-5 inline-block font-medium text-white underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              {siteConfig.email}
            </a>

            {/* Get it on Google Play + QR to the same Play Store page (scan with another phone) */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
              <a
                href={siteConfig.appDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition hover:-translate-y-0.5 hover:opacity-90"
              >
                <Image
                  src="/images/google-play-badge.png"
                  alt={`Get ${siteConfig.name} on Google Play`}
                  width={564}
                  height={168}
                  className="h-12 w-auto"
                />
              </a>
              <div className="flex flex-col items-center gap-2">
                <div className="rounded-xl bg-white p-2 shadow-lg shadow-black/30">
                  <Image
                    src="/images/playstore-qr.png"
                    alt={`QR code to download ${siteConfig.name} from Google Play`}
                    width={888}
                    height={888}
                    className="h-24 w-24"
                  />
                </div>
                <p className="text-xs font-medium text-zinc-400">Scan to download</p>
              </div>
            </div>
          </div>

          {/* Links: side by side on phones, own columns from lg */}
          <div className="grid grid-cols-2 gap-8 sm:order-3 sm:col-span-2 lg:order-none lg:gap-10">
            <LinkColumn title="Information" links={infoLinks} />
            {/* Legal: each link opens the document in a modal */}
            <nav aria-label="Legal">
              <h2 className="font-heading text-lg font-semibold text-white">Legal</h2>
              <LegalLinks linkClassName={linkClass} />
            </nav>
          </div>

          {/* Get the app */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 sm:order-2 sm:self-start lg:order-none">
            <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
              Use the {siteConfig.name} <span className="text-primary">App</span>
            </h2>
            <p className="mt-3 leading-relaxed text-zinc-400">
              Install it, add your items once, and start billing on your phone.
            </p>
            <a
              href={siteConfig.appDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="downloadapp mt-6 inline-flex items-center gap-3 rounded-lg bg-primary px-6 py-3.5 text-lg font-semibold text-white transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-5-5m5 5l5-5" className="motion-safe:animate-arrow-drop" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 20h14" />
              </svg>
              Download App
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm font-medium text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}™. A product of{" "}
            <a
              href={siteConfig.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors hover:text-primary"
            >
              {siteConfig.company}
            </a>
          </p>
          <ul className="flex items-center gap-2">
            {socialLinks.map((social, i) => (
              <li key={social.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">·</span>}
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
