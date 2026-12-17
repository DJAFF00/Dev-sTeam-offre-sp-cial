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
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-ink dark:text-white md:text-4xl">
          {team.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">{team.subtitle}</p>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {team.members.map((m) => (
          <article
            key={m.name}
            className="flex flex-col items-center rounded-3xl bg-tint dark:bg-night-card px-6 pb-8 pt-9 text-center"
          >
            <div className="rounded-full bg-[linear-gradient(135deg,#B7A4FF,#7C5CE8)] p-1 shadow-lg shadow-brand/20">
              <SafeImage
                src={m.photo}
                alt={`Portrait de ${m.name}`}
                fallbackLabel={initials(m.name)}
                className="h-36 w-36 rounded-full border-4 border-white dark:border-night-card object-cover object-top sm:h-40 sm:w-40"
              />
            </div>
            <h3 className="mt-6 font-display text-lg font-bold text-ink dark:text-white">{m.name}</h3>
            <p className="mt-1 text-sm font-semibold text-brand-dark dark:text-brand-light">{m.role}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-300">{m.bio}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
