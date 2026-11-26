import { CONTACT_LINKS } from "@/data/projects";
import TechIcon from "./TechIcon";

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-6 pt-10">
      <h2 className="crt-heading">Contact</h2>
      <p className="mb-5 max-w-[62ch]">
        Hiring, or have a project in mind? Let&rsquo;s build something together.
      </p>
      <ul className="space-y-3">
        {CONTACT_LINKS.map(({ label, href, tech, display }) => {
          return (
            <li key={label} className="flex items-center gap-3">
              <TechIcon tech={tech} size={22} />
              <span className="w-20 text-dim">{label}</span>
              <a
                href={href}
                className="crt-link"
                {...(href.startsWith("mailto")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
              >
                {display}
              </a>
            </li>
          );
        })}
      </ul>
      <p className="mt-16 pb-4 text-sm text-dim">
        eloishema.dev &copy; {new Date().getFullYear()} &bull;
      </p>
    </section>
  );
}
