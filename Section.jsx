const tones = { white: "bg-white", tint: "bg-ice", mist: "bg-mist" };

export default function Section({ id, title, intro, tone = "white", children }) {
  return (
    <section id={id} className={`${tones[tone]} py-20 md:py-28`} aria-labelledby={`${id}-title`}>
      <div className="container-x">
        <h2 id={`${id}-title`} className="text-3xl font-semibold md:text-4xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl">{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
