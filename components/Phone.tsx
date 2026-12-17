/** Cadre de smartphone pour présenter les aperçus. */
export default function Phone({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-[2.2rem] border-[6px] border-ink bg-white dark:border-[#34305A] shadow-[0_30px_60px_-20px_rgba(15,23,42,0.45)] ${className}`}
    >
      <div className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-ink dark:bg-[#34305A]" aria-hidden />
      <div className="pt-8">{children}</div>
    </div>
  );
}
