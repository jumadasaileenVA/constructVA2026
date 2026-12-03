import Section from "./Section";

export default function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-[1.02rem]">
          <p>I have 7 years of experience working in construction administration at DPWH, where I supported infrastructure project monitoring, documentation, reporting, spreadsheet management, and coordination with engineers, contractors, and stakeholders.</p>
          <p>I also worked as a Maintenance Coordinator in the mining industry, using SAP for Equipment Management, particularly servicing-related data encoding and record updates.</p>
          <p>My experience has developed my ability to manage technical information, maintain accurate records, organize documents, and provide reliable administrative support.</p>
        </div>
        <div className="rounded-lg border border-line border-t-4 border-t-sky bg-mist p-7">
          <h3 className="text-lg font-semibold text-slate">What I help teams with</h3>
          <ul className="mt-4 space-y-3 text-sm font-medium">
            <li>Keeping project documents organized and easy to find</li>
            <li>Preparing clear, accurate progress reports</li>
            <li>Maintaining up-to-date records and trackers</li>
            <li>Day-to-day administrative coordination</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
