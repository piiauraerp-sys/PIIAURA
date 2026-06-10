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
    <footer className="border-t border-gray-100 bg-white pb-10 pt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt="Pii Aura college ERP system India logo"
                width={28}
                height={28}
              />
              <p className="font-display text-xl font-bold text-gray-900">
                Pii Aura
              </p>
            </div>
            <p className="mt-2 text-sm font-medium text-gray-500">
              Smarter ERP. Stronger Education.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              India&apos;s unified cloud ERP for schools and colleges — one
              platform for every campus operation.
            </p>
            <a
              href="tel:+917989995014"
              className="mt-4 inline-block text-sm font-medium text-brand-600 hover:text-brand-700"
            >
              +91 79899 95014
            </a>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900">Quick Links</p>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900">Modules</p>
            <ul className="mt-4 space-y-2">
              {moduleLinks.map((mod) => (
                <li key={mod}>
                  <Link
                    href="#modules"
                    className="text-sm text-gray-500 transition-colors hover:text-brand-600"
                  >
                    {mod}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-900">Security</p>
            <div className="mt-4">
              {securityBadges.map((badge) => (
                <span
                  key={badge}
                  className="mb-2 mr-2 inline-block rounded-lg border border-gray-100 bg-gray-50 px-3 py-1.5 text-xs text-gray-600"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-8 sm:flex-row">
          <p className="text-sm text-gray-500">
            © 2026 Pii Aura. All rights reserved.
          </p>
          <p className="text-xs text-gray-400">
            Powered by Pii Digital Technologies × WebAura
          </p>
        </div>
      </div>
    </footer>
  );
}
