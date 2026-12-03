import { User } from "lucide-react";
import { profileImage } from "./data";

export default function Hero() {
  return (
    <section className="bg-mist py-16 md:py-24">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <p className="mb-5 inline-block rounded-full bg-sky/50 px-4 py-1.5 text-sm font-semibold text-slate">
            Construction Virtual Assistant
          </p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-[3.4rem]">
            Reliable Administrative Support for Construction Teams.
          </h1>
          <p className="mt-6 max-w-xl text-lg font-medium">
            Helping construction businesses manage project documentation, progress reports, equipment records, and administrative tasks with accuracy and organization.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#portfolio" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-line pt-6">
            <div>
              <dt className="text-2xl font-bold text-slate">7+ Years</dt>
              <dd className="text-sm font-medium">Construction Administration</dd>
            </div>
            <div>
              <dt className="text-2xl font-bold text-slate">1 Year</dt>
              <dd className="text-sm font-medium">Equipment Maintenance Coordination</dd>
            </div>
          </dl>
        </div>

        <figure className="mx-auto w-full max-w-sm">
          <div className="grid-bg relative aspect-[4/5] overflow-hidden rounded-lg border border-line">
            {profileImage ? (
              <img src={profileImage} alt="Aileen A. Jumadas, Construction Virtual Assistant" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-steel">
                <User size={56} strokeWidth={1.25} />
                <p className="text-sm font-semibold">Profile photo placeholder</p>
                <p className="text-xs text-slate">Add your photo in /public/images and set it in src/data.js</p>
              </div>
            )}
          </div>
          <figcaption className="mt-3 border-l-4 border-sky pl-3 text-sm font-semibold text-slate">
            Aileen A. Jumadas
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
