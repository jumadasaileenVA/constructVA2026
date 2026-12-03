import { Mail, Globe, Linkedin } from "lucide-react";
import { contact } from "./data";

function Row({ icon: Icon, label, value, placeholder, href }) {
  const content = value || placeholder;
  return (
    <li className="flex items-center gap-4">
      <Icon size={22} className="shrink-0 text-steel" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate">{label}</p>
        {value ? (
          <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="break-all font-semibold text-steel underline underline-offset-4 hover:text-steel-dark">{content}</a>
        ) : (
          <span className="font-semibold text-slate">{content}</span>
        )}
      </div>
    </li>
  );
}

export default function Contact() {
  const mail = contact.email ? `mailto:${contact.email}` : "#contact";
  return (
    <section id="contact" className="bg-sky py-20 md:py-28" aria-labelledby="contact-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 id="contact-title" className="text-3xl font-semibold !text-slate md:text-4xl">Let's Work Together.</h2>
          <p className="mt-4 max-w-lg font-medium">
            If you need reliable administrative support for your construction projects, I'd be happy to discuss how I can help your team.
          </p>
          <a href={mail} className="btn btn-primary mt-8">Contact Me</a>
        </div>
        <ul className="space-y-6 rounded-lg bg-white p-8">
          <Row icon={Mail} label="Email" value={contact.email} placeholder="[jumadasaileen@gmail.com]" href={mail} />
          <Row icon={Globe} label="OnlineJobs.ph profile" value={contact.onlineJobs} placeholder="[https://www.onlinejobs.ph/jobseekers/info/994160]" href={contact.onlineJobs} />
          <Row icon={Linkedin} label="LinkedIn" value={contact.linkedin} placeholder="[www.linkedin.com/in/jumadasaileenautomationva]" href={contact.linkedin} />
        </ul>
      </div>
    </section>
  );
}
