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
      className="overflow-hidden border-y border-gray-100 bg-white py-5"
      aria-label="Trust and compliance badges"
    >
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((badge, i) => (
          <span
            key={`${badge}-${i}`}
            className="inline-flex items-center gap-2 px-6 text-sm font-medium text-gray-500"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            {badge}
          </span>
        ))}
      </div>
    </section>
  );
}
