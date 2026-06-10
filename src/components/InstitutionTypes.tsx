import { CheckCircle2, GraduationCap, School } from "lucide-react";

const schoolFeatures = [
  "CCE and state board grading compliance",
  "School bus tracking with routing maps",
  "Hostel management and mess billing",
  "CBSE/ICSE/State Board configurations",
  "Primary to Class XII structures",
];

const collegeFeatures = [
  "CBCS grading configurations",
  "Placement workflows and alumni network",
  "Research grant tracking",
  "University affiliation report generation",
  "Hostel and transport management at scale",
];

export function InstitutionTypes() {
  return (
    <section className="section-padding bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center font-display text-3xl font-bold text-gray-900 lg:text-4xl">
          Optimized for Your Institution Type
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div
            id="for-schools"
            className="scroll-mt-28 rounded-2xl border-t-4 border-brand-600 bg-white p-8 shadow-card"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50">
              <School className="h-6 w-6 text-brand-600" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-gray-900">
              Schools
            </h3>
            <ul className="mt-6 space-y-3">
              {schoolFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            id="for-colleges"
            className="scroll-mt-28 rounded-2xl border-t-4 border-sky-500 bg-white p-8 shadow-card"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50">
              <GraduationCap className="h-6 w-6 text-sky-500" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-gray-900">
              Colleges
            </h3>
            <ul className="mt-6 space-y-3">
              {collegeFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
