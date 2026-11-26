import Link from "next/link";
import TypedIntro from "./TypedIntro";

export default function HeroSection() {
  return (
    <section>
      <nav className="mb-10 flex justify-end gap-6 font-pixel text-2xl">
        <Link href="#projects" className="crt-link">
          Projects
        </Link>
        <Link href="#contact" className="crt-link">
          Contact
        </Link>
      </nav>
      <TypedIntro />
    </section>
  );
}
