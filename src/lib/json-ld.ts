export const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Pii Aura ERP",
  applicationCategory: "EducationApplication",
  operatingSystem: "Web",
  description:
    "Pii Aura is India's unified ERP for schools and colleges — covering admissions, attendance, fee collection, exams, HR, payroll, and parent communication. One platform. Every operation.",
  offers: {
    "@type": "Offer",
    seller: {
      "@type": "Organization",
      name: "Pii Digital Technologies",
      telephone: "+917989995014",
      address: {
        "@type": "PostalAddress",
        addressCountry: "IN",
        addressRegion: "Telangana",
      },
    },
  },
  featureList: [
    "Admissions Hub",
    "Schedules and Timetables",
    "Smart Attendance",
    "Examinations Center",
    "Fee Collection Desk",
    "HR and Payroll Hub",
    "Broadcasting Center",
    "Executive Reports",
  ],
};
