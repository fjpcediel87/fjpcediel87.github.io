import { 
  SiX,
  SiGithub,
  SiBluesky,
  SiSubstack,
} from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/fjpc87",
    icon: FaLinkedinIn,
  },
  {
    name: "X",
    href: "https://x.com/fjpcediel6102",
    icon: SiX,
  },
  {
    name: "GitHub",
    href: "https://github.com/fjpcediel87",
    icon: SiGithub,
  },
  {
    name: "Bluesky",
    href: "https://bsky.app/profile/fjpc87.bsky.social",
    icon: SiBluesky,
  },
  {
    name: "Substack",
    href: "https://substack.com/@fernandoperozocediel",
    icon: SiSubstack,
  },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--color-navy)] px-6 py-10 text-center text-white">
      <div className="mx-auto max-w-7xl">
        <p className="text-lg font-semibold">
          Fernando Perozo-Cediel
        </p>

        <p className="mt-2 text-sm text-slate-300">
          Engineering • Research • Technology • Exploration
        </p>

        <nav
          aria-label="Social media"
          className="mt-8 flex flex-wrap items-center justify-center gap-6"
        >
          {socialLinks.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              title={name}
              className="text-slate-300 transition-all duration-200 hover:-translate-y-1 hover:text-[var(--color-turquoise)] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-turquoise)]"
            >
              <Icon size={24} aria-hidden="true" />
            </a>
          ))}
        </nav>

        <p className="mt-8 text-xs text-slate-400">
          © {new Date().getFullYear()} Fernando Perozo-Cediel
        </p>
      </div>
    </footer>
  );
}