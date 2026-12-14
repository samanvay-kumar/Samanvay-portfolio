import { hero } from "@/content/profile";

type Icon = (typeof hero.social)[number]["icon"];

/** Small 16px marks for the developer profiles. */
function Mark({ icon }: { icon: Icon }) {
  const common = { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": true as const, fill: "currentColor" };
  if (icon === "github")
    return (
      <svg {...common}>
        <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    );
  if (icon === "linkedin")
    return (
      <svg {...common}>
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
      </svg>
    );
  // Medium: three ellipses.
  return (
    <svg {...common}>
      <ellipse cx="6.8" cy="12" rx="6.8" ry="6.9" />
      <ellipse cx="17.6" cy="12" rx="3.4" ry="6.5" />
      <ellipse cx="22.6" cy="12" rx="1.2" ry="5.8" />
    </svg>
  );
}

/** GitHub / LinkedIn / Medium as compact outlined chips with an ink fill on hover. */
export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Developer profiles">
      {hero.social.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface/40 px-3.5 py-2 text-sm text-ink backdrop-blur-sm transition-[color,background-color,border-color] duration-300 hover:border-ink hover:bg-ink hover:text-bg"
          >
            <Mark icon={s.icon} />
            {s.label}
            <span aria-hidden="true" className="text-muted transition-colors duration-300 group-hover:text-bg">
              ↗
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
