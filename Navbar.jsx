import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "./data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const link = "text-sm font-medium text-slate transition-colors hover:text-steel";
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between">
        <a href="#top" className="text-lg font-bold tracking-wide text-slate">AILEEN JUMADAS</a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => <a key={n.id} href={`#${n.id}`} className={link}>{n.label}</a>)}
          <a href="#contact" className="btn btn-primary !px-5 !py-2.5">Let's Work Together</a>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-slate hover:bg-ice lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-white lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)} className={`${link} rounded-md px-2 py-3 hover:bg-ice`}>
                {n.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-2">Let's Work Together</a>
          </div>
        </nav>
      )}
    </header>
  );
}
