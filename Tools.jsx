import Section from "./Section";
import { tools } from "./data";

export default function Tools() {
  return (
    <Section id="tools" title="Tools and Software">
      <ul className="flex flex-wrap gap-4">
        {tools.map(({ name, icon: Icon }) => (
          <li key={name} className="flex items-center gap-3 rounded-lg border border-line bg-mist px-5 py-3.5 text-sm font-semibold text-slate transition-colors hover:border-sky hover:bg-ice">
            <Icon size={20} className="text-steel" aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </Section>
  );
}
