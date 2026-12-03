import Section from "./Section";
import { experience } from "./data";

export default function Experience() {
  return (
    <Section id="experience" title="Work Experience" tone="tint">
      <ol className="ml-2 border-l-2 border-sky pl-8">
        {experience.map((job) => (
          <li key={job.org} className="relative pb-12 last:pb-0">
            <span className="absolute -left-[41px] top-2 h-4 w-4 rounded-full border-[3px] border-ice bg-steel" aria-hidden="true" />
            <p className="text-sm font-semibold text-steel">{job.period}</p>
            <h3 className="mt-1 text-xl font-semibold text-slate">{job.org}</h3>
            <p className="font-medium">{job.role}</p>
            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-[0.95rem] marker:text-steel">
              {job.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
