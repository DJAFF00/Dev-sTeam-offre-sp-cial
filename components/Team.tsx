import SafeImage from "./SafeImage";
import { siteData } from "@/data/siteData";

function initials(name: string) {
  const parts = name.split(" ").filter(Boolean);
  return (parts[0][0] + (parts[parts.length - 1][0] ?? "")).toUpperCase();
}

export default function Team() {
  const { team } = siteData;

  return (
    <section id="equipe" className="mx-auto max-w-[1100px] px-5 py-20 md:py-28">
      <div className="text-center">
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl">
          {team.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-500">{team.subtitle}</p>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {team.members.map((m) => (
          <article
            key={m.name}
            className="flex flex-col items-center rounded-3xl bg-tint px-6 pb-8 pt-9 text-center"
          >
            <div className="rounded-full bg-[linear-gradient(135deg,#B7A4FF,#7C5CE8)] p-1 shadow-lg shadow-brand/20">
              <SafeImage
                src={m.photo}
                alt={`Portrait de ${m.name}`}
                fallbackLabel={initials(m.name)}
                className="h-36 w-36 rounded-full border-4 border-white object-cover object-top sm:h-40 sm:w-40"
              />
            </div>
            <h3 className="mt-6 font-display text-lg font-bold text-ink">{m.name}</h3>
            <p className="mt-1 text-sm font-semibold text-brand-dark">{m.role}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">{m.bio}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
