import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
import ShotGallery from "@/components/ShotGallery";
import ToolBadge from "@/components/ToolBadge";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

const live = PROJECTS.filter((p) => !p.comingSoon);

export function generateStaticParams() {
  return live.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = live.find((x) => x.slug === slug);
  if (!p) return {};
  const description = `${p.tagline}. ${p.desc.split("\n")[0]}`;
  return {
    title: p.name,
    description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: {
      title: `${p.name} | Eloi Shema`,
      description,
      images: [p.screenshot],
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = live.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <article>
      <Link href="/" className="crt-link font-pixel text-2xl">
        Back to projects
      </Link>
      <h1 className="mt-5 font-pixel text-[clamp(32px,9vw,74px)] leading-[0.95] text-hot">
        {p.name}
      </h1>
      <p className="text-dim">{p.tagline}</p>

      <div className="mt-5 grid gap-12 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="max-w-[70ch]">
          <h2 className="crt-heading mt-0!">What it does</h2>
          <p className="whitespace-pre-line">{p.desc}</p>
          {p.impact && (
            <>
              <h2 className="crt-heading">What it solves</h2>
              <ul className="space-y-3">
                {p.impact.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span aria-hidden="true" className="text-dim">
                      &gt;
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </>
          )}
          {p.url !== "#" && (
            <p className="mt-8">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="crt-link"
              >
                Visit {new URL(p.url).hostname}
              </a>
            </p>
          )}
        </div>
        <div>
          <h2 className="crt-heading mt-0!">Built with</h2>
          <ul className="flex flex-wrap gap-2.5">
            {p.stack.map((t) => (
              <ToolBadge key={t} tech={t} />
            ))}
          </ul>
        </div>
      </div>

      {p.shots.length > 0 && (
        <>
          <h2 className="crt-heading">Screenshots</h2>
          <ShotGallery shots={p.shots} />
        </>
      )}
      <p className="mt-16 pb-4 text-sm text-dim">
        eloishema.dev &copy; {new Date().getFullYear()} &bull;
      </p>
    </article>
  );
}
