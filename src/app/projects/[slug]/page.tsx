import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Terminal } from "lucide-react";
import ProjectArchitecture from "@/components/ProjectArchitecture";
import { projects } from "@/lib/portfolio-data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: `${project.title} | Manisankar Banerjee`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return (
    <main className="project-page min-h-screen">
      <header className="project-page-header">
        <div className="section-shell flex items-center justify-between">
          <Link className="brand-mark" href="/#home" aria-label="Portfolio home">
            MB<span>.</span>
          </Link>
          <Link className="inline-link text-sm" href="/#projects">
            <ArrowLeft size={15} /> Back to projects
          </Link>
        </div>
      </header>
      <article className="section-shell project-case-study">
        <p className="section-kicker">Project case study / {project.category}</p>
        {project.coverImage && (
          <Image
            alt={`${project.title} project cover`}
            className="project-cover-image"
            height={800}
            src={project.coverImage}
            width={1600}
          />
        )}
        <div className="project-case-heading">
          <div>
            <p className="project-status">{project.status}</p>
            <h1 className="display-font">{project.title}</h1>
            <p className="project-lede">{project.description}</p>
          </div>
          <div className="project-case-actions">
            {project.githubUrl && (
              <a
                className="action-button"
                href={project.githubUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Terminal size={16} /> Repository <ArrowUpRight size={14} />
              </a>
            )}
            {project.liveUrl ? (
              <a
                className="action-button action-button-secondary"
                href={project.liveUrl}
                rel="noreferrer"
                target="_blank"
              >
                Live demo <ArrowUpRight size={14} />
              </a>
            ) : (
              <span className="project-coming-soon">Live Demo Coming Soon</span>
            )}
          </div>
        </div>

        <ProjectArchitecture
          idPrefix={project.id}
          label={project.architecture.label}
          nodes={project.architecture.nodes}
          note={project.architecture.note}
        />

        <div className="case-study-grid">
          <section className="case-study-panel">
            <p className="section-kicker">01 / Problem</p>
            <p className="case-study-copy">{project.problem}</p>
          </section>
          <section className="case-study-panel">
            <p className="section-kicker">02 / Objectives</p>
            {project.objectives.length ? (
              <ul className="case-study-list">
                {project.objectives.map((objective) => (
                  <li key={objective}>{objective}</li>
                ))}
              </ul>
            ) : (
              <p className="case-study-copy">Details to be confirmed.</p>
            )}
          </section>
          <section className="case-study-panel">
            <p className="section-kicker">03 / Technologies</p>
            {project.technologies.length ? (
              <div className="tag-cloud">
                {project.technologies.map((technology) => (
                  <span className="tech-tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            ) : (
              <p className="case-study-copy">
                Technology stack not supplied; add verified technologies to the project configuration.
              </p>
            )}
          </section>
          <section className="case-study-panel">
            <p className="section-kicker">04 / Implementation</p>
            {project.implementation.length ? (
              <ul className="case-study-list">
                {project.implementation.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            ) : (
              <p className="case-study-copy">
                Implementation details need confirmation before publication.
              </p>
            )}
          </section>
          <section className="case-study-panel">
            <p className="section-kicker">05 / Challenges & outcomes</p>
            {project.challenges.length ? (
              <ul className="case-study-list">
                {project.challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            ) : (
              <p className="case-study-copy">
                Add verified challenges and outcomes to the project configuration; none have been supplied yet.
              </p>
            )}
          </section>
          <section className="case-study-panel">
            <p className="section-kicker">06 / Screenshots</p>
            {project.screenshots.length ? (
              <div className="project-screenshots">
                {project.screenshots.map((screenshot) => (
                  <figure key={screenshot.src}>
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={1200}
                      height={800}
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                    <figcaption>{screenshot.alt}</figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="screenshot-placeholder">
                <span>SCREENSHOTS NOT PROVIDED</span>
                <p>Add verified screenshots in src/lib/portfolio-data.ts.</p>
              </div>
            )}
          </section>
        </div>
      </article>
      <footer className="project-page-footer">
        <div className="section-shell flex flex-wrap justify-between gap-4">
          <span>© 2026 Manisankar Banerjee</span>
          <Link className="inline-link" href="/#projects">
            All projects <ArrowUpRight size={14} />
          </Link>
        </div>
      </footer>
    </main>
  );
}
