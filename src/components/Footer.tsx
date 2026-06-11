import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { label: "Features", href: "#features" },
  { label: "Modules", href: "#modules" },
  { label: "For Schools", href: "#for-schools" },
  { label: "For Colleges", href: "#for-colleges" },
  { label: "Roles", href: "#roles" },
];

const moduleLinks = [
  "Admissions Hub",
  "Smart Attendance",
  "Fee Collection",
  "Examinations",
  "HR & Payroll",
  "Parent Communication",
];

const securityBadges = [
  "AES-256 Encrypted",
  "ISO-27001 Ready",
  "GDPR Compliant",
  "SOC 2 Architecture",
];

export function Footer() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <footer className="rounded-3xl border border-brand-100 bg-[#C8D3C4] pb-10 pt-16 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <a href="#" className="flex items-center gap-2">
                <Image
                  src="/logo-main.png"
                  alt="Pii Aura college ERP system India logo"
                  width={64}
                  height={64}
                  className="object-contain rounded-xl overflow-hidden"
                />
              </a>
              <p className="mt-2 font-mono text-[11px] font-bold uppercase text-brand-600">
                Educational Operating System
              </p>
              <p className="mt-4 text-sm font-semibold leading-relaxed text-gray-600">
                India&apos;s unified cloud ERP for schools and colleges — one
                platform for every campus operation.
              </p>
              <a
                href="tel:+917989995014"
                className="mt-4 inline-block font-mono text-xs font-bold text-brand-600 hover:text-brand-700"
              >
                +91 79899 95014
              </a>
            </div>

            <div>
              <p className="font-mono text-[11px] font-bold uppercase text-gray-950">Quick Links</p>
              <ul className="mt-4 space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm font-bold text-gray-700 transition-colors hover:text-brand-600"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] font-bold uppercase text-gray-950">Modules</p>
              <ul className="mt-4 space-y-2">
                {moduleLinks.map((mod) => (
                  <li key={mod}>
                    <Link
                      href="#modules"
                      className="text-sm font-bold text-gray-700 transition-colors hover:text-brand-600"
                    >
                      {mod}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] font-bold uppercase text-gray-950">Security</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {securityBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-block rounded-lg border border-brand-100 bg-white/50 px-3 py-1.5 font-mono text-[10px] font-bold uppercase text-gray-700 shadow-sm"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-brand-100/50 pt-8 sm:flex-row">
            <p className="text-sm font-bold text-gray-600">
              © 2026 Pii Aura. All rights reserved.
            </p>
            <p className="text-xs font-semibold text-gray-500">
              Powered by Pii Digital Technologies × WebAura
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
