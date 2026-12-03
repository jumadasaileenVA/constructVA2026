import { Check } from "lucide-react";
import Section from "./Section";
import { services } from "./data";

export default function Services() {
  return (
    <Section id="services" title="Services" tone="tint"
      intro="Remote administrative support built around the records and reports construction teams rely on every day.">
      <div className="grid gap-6 md:grid-cols-2">
        {services.map(({ icon: Icon, title, items }) => (
          <article key={title} className="rounded-lg border border-line border-t-4 border-t-sky bg-white p-8 transition-shadow duration-200 hover:shadow-md">
            <Icon className="text-steel" size={30} strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mt-4 text-xl font-semibold">{title}</h3>
            <ul className="mt-5 space-y-2.5">
              {items.map((it) => (
                <li key={it} className="flex items-start gap-3 text-[0.95rem]">
                  <Check size={18} className="mt-0.5 shrink-0 text-steel" aria-hidden="true" />
                  {it}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
