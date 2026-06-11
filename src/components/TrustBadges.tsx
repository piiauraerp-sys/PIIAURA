const badges = [
  "AES-256 Cloud Backup",
  "Biometric API Compliant",
  "ISO-27001 Architecture",
  "Razorpay and Stripe Ready",
  "Real-Time Roster Sync",
  "Mobile-First Design",
  "Multi-Branch Support",
  "CBSE and CBCS Compliant",
];

export function TrustBadges() {
  const doubled = [...badges, ...badges];

  return (
    <section
      className="overflow-hidden border-y border-brand-100 bg-white py-6"
      aria-label="Trust and compliance badges"
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((badge, i) => (
          <span
            key={`${badge}-${i}`}
            className="inline-flex items-center gap-3 px-8 font-mono text-[11px] uppercase text-gray-500"
          >
            <span className="h-2 w-2 bg-brand-600" />
            {badge}
          </span>
        ))}
      </div>
    </section>
  );
}
