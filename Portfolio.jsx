import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import Section from "./Section";
import { projects } from "./data";

function Preview({ project, className = "" }) {
  const Icon = project.icon;
  return (
    <div className={`grid-bg relative overflow-hidden ${className}`}>
      {project.image ? (
        <img src={project.image} alt={`Preview of ${project.title}`} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center text-steel">
          <Icon size={40} strokeWidth={1.25} aria-hidden="true" />
          <span className="text-xs font-semibold text-slate">Preview image placeholder</span>
        </div>
      )}
    </div>
  );
}

function Modal({ project, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate/60 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="modal-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}>
        <Preview project={project} className="aspect-[16/9]" />
        <div className="p-7">
          <div className="flex items-start justify-between gap-4">
            <h3 id="modal-title" className="text-2xl font-semibold">{project.title}</h3>
            <button ref={closeRef} onClick={onClose} aria-label="Close project details" className="rounded-md p-1.5 text-slate hover:bg-ice">
              <X size={22} />
            </button>
          </div>
          <p className="mt-3">{project.description}</p>
          <h4 className="mt-6 text-sm font-semibold text-slate">What this sample covers</h4>
          <ul className="mt-2 flex flex-wrap gap-2">
            {project.covers.map((c) => <li key={c} className="rounded-full bg-ice px-3 py-1 text-sm font-medium">{c}</li>)}
          </ul>
          <h4 className="mt-6 text-sm font-semibold text-slate">Tools</h4>
          <p className="mt-1 text-sm font-medium">{project.tools.join(", ")}</p>
          <p className="mt-6 rounded-md bg-mist p-4 text-sm">
            This is a portfolio demonstration created to show my skills. It is not client work and contains no confidential information.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState(null);
  return (
    <Section id="portfolio" title="Portfolio / Sample Projects" tone="mist"
      intro="Five sample projects that show how I organize, document, and report construction information. They are demonstrations, not actual client work, and contain no confidential information.">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.id} className="flex flex-col overflow-hidden rounded-lg border border-line bg-white transition-shadow duration-200 hover:shadow-md">
            <Preview project={p} className="aspect-[3/2] border-b border-line" />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm">{p.description}</p>
              <p className="mt-4 text-xs font-semibold text-steel">Tools: {p.tools.join(", ")}</p>
              <button onClick={() => setActive(p)} className="btn btn-outline mt-5 !py-2.5" aria-label={`View project: ${p.title}`}>
                View Project
              </button>
            </div>
          </article>
        ))}
      </div>
      {active && <Modal project={active} onClose={() => setActive(null)} />}
    </Section>
  );
}
