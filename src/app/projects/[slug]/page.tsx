import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SiteNav } from "@/components/site-nav";
import { ProjectVisual } from "@/components/project-visual";
import { projects } from "@/data/projects";
import styles from "./project-detail.module.css";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) return { title: "Project not found" };

  return {
    title: `${project.name} | Yash Makwana — Creative Technologist`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <main className={styles.loading} aria-busy="true">
          <p>Loading project…</p>
        </main>
      }
    >
      <ProjectPageContent params={params} />
    </Suspense>
  );
}

async function ProjectPageContent({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const projectIndex = projects.indexOf(project);
  const projectCount = projects.length;
  const previousProject = projects[(projectIndex - 1 + projectCount) % projectCount]!;
  const nextProject = projects[(projectIndex + 1) % projectCount]!;
  const hasFeatures = project.completed.length > 0 || project.planned.length > 0;

  return (
    <div className={styles.page} data-project={project.slug}>
      <a className={styles.skipLink} href="#main">Skip to content</a>
      <SiteNav />
      <main className={styles.main} id="main" tabIndex={-1}>
        <div className={styles.contentWidth}>
          <div className={styles.breadcrumbRow}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/#projects">All projects</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{project.name}</span>
            </nav>
            <span className={styles.projectIndex} aria-label={`Project ${projectIndex + 1} of ${projectCount}`}>
              <span>{String(projectIndex + 1).padStart(2, "0")}</span>
              <span> / {String(projectCount).padStart(2, "0")}</span>
            </span>
          </div>

          <header className={styles.hero}>
            <div className={styles.heroCopy}>
              <div className={styles.statusRow}>
                <span className={styles.status}>
                  <span className={styles.statusMark} aria-hidden="true" />
                  {project.status}
                </span>
                <span className={styles.category}>{project.category}</span>
              </div>
              <h1 className={styles.title}>{project.name}</h1>
              {project.role && (
                <p className={styles.role}>
                  Role <strong>{project.role}</strong>
                </p>
              )}
              <p className={styles.description}>{project.description}</p>
              <div className={styles.actions}>
                {project.liveUrl && (
                  <a className={styles.primaryAction} href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    {project.liveActionLabel ?? "Open project"} <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.sourceUrl && (
                  <a className={styles.secondaryAction} href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
                    {project.sourceLabel ?? "View Code"} <span aria-hidden="true">↗</span>
                  </a>
                )}
                {!project.liveUrl && !project.sourceUrl && (
                  <p className={styles.linksNote}>No public demo or source repository is available yet.</p>
                )}
              </div>
            </div>
            <span className={styles.heroMark} aria-hidden="true">
              <span>{project.visual === "cake" ? "CB" : project.visual === "sun" ? "SE" : "TF"}</span>
              <span>{String(projectIndex + 1).padStart(2, "0")}—{String(projectCount).padStart(2, "0")}</span>
            </span>
          </header>

          <figure className={styles.showcase} data-visual={project.visual}>
            <div className={styles.showcaseMedia}>
              {project.previewImage ? (
                <Image
                  className={styles.showcaseImage}
                  src={project.previewImage.src}
                  alt={project.previewImage.alt}
                  width={project.previewImage.width}
                  height={project.previewImage.height}
                  sizes="(max-width: 700px) 100vw, (max-width: 1360px) 92vw, 1280px"
                  loading="eager"
                  fetchPriority="high"
                />
              ) : (
                <ProjectVisual visual={project.visual} />
              )}
            </div>
            {project.previewImage && (
              <figcaption className={styles.showcaseCaption}>
                <span>PROJECT IMAGE</span>
                <span>{project.name} · Existing website screenshot</span>
              </figcaption>
            )}
            {project.visual === "cake" && (
              <figcaption className={styles.showcaseCaption}>
                <span>SCREENSHOT GALLERY</span>
                <span>Six existing views · browse with controls, arrow keys, or swipe</span>
              </figcaption>
            )}
            {project.visual === "techfair" && (
              <figcaption className={styles.showcaseCaption}>
                <span>CONCEPT VISUAL</span>
                <span>Existing illustrative preview</span>
              </figcaption>
            )}
          </figure>

          <div className={styles.detailContent}>
            <section className={styles.contentSection} aria-labelledby="project-overview">
              <span className={styles.sectionLabel}>01 / THE PROJECT</span>
              <div className={styles.sectionBody}>
                <h2 id="project-overview">Overview</h2>
                <p>{project.overview}</p>
              </div>
            </section>

            {hasFeatures && (
              <section className={styles.contentSection} aria-label="Project scope and status">
                <span className={styles.sectionLabel}>02 / SCOPE &amp; STATUS</span>
                <div className={styles.featureColumns}>
                  {project.completed.length > 0 && (
                    <div className={styles.featureBlock}>
                      <h2>{project.status === "In Development" ? "Work to date" : "Showcase"}</h2>
                      <ul>
                        {project.completed.map((feature) => (
                          <li key={feature}>
                            <span className={styles.listMark} aria-hidden="true">✳</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {project.planned.length > 0 && (
                    <div className={`${styles.featureBlock} ${styles.plannedBlock}`}>
                      <h2>{project.status === "In Development" ? "In development / associated scope" : "Future considerations"}</h2>
                      <ul>
                        {project.planned.map((feature) => (
                          <li key={feature}>
                            <span className={styles.listMark} aria-hidden="true">↗</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            )}

            <section className={styles.contentSection} aria-labelledby="project-technologies">
              <span className={styles.sectionLabel}>03 / THE TOOLKIT</span>
              <div className={styles.sectionBody}>
                <h2 id="project-technologies">
                  {project.status === "In Development" ? "Associated technologies" : "Technologies"}
                </h2>
                <ul className={styles.technologyList}>
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
              </div>
            </section>

            <section className={`${styles.contentSection} ${styles.contextSection}`}>
              <div className={styles.contextBlock}>
                <span className={styles.sectionLabel}>04 / A THOUGHTFUL CHALLENGE</span>
                <h2>What I&apos;m solving</h2>
                <p>{project.challenge}</p>
              </div>
              <div className={`${styles.contextBlock} ${styles.nextSteps}`}>
                <span className={styles.sectionLabel}>05 / LOOKING AHEAD</span>
                <h2>Next steps</h2>
                <p>{project.nextSteps}</p>
              </div>
            </section>
          </div>

          <nav className={styles.projectNavigation} aria-label="Project navigation">
            <Link className={styles.allProjects} href="/#projects">
              <span>Back to all projects</span><span aria-hidden="true">↗</span>
            </Link>
            <Link className={styles.previousProject} href={`/projects/${previousProject.slug}`}>
              <span>Previous project</span><strong>{previousProject.name}</strong>
            </Link>
            <Link className={styles.nextProject} href={`/projects/${nextProject.slug}`}>
              <span>Next project</span><strong>{nextProject.name}</strong>
            </Link>
          </nav>
        </div>
      </main>
      <footer className={styles.footer}>
        <div className={`${styles.contentWidth} ${styles.footerInner}`}>
          <Link className={styles.footerBrand} href="/" aria-label="Yash Developer home">
            <span className={styles.footerMark} aria-hidden="true">y.</span>
            <span>yash<span className={styles.footerMuted}>.dev</span></span>
          </Link>
          <span className={styles.footerCredit}>Built with care by Yash Makwana <span aria-hidden="true">✳</span></span>
          <nav className={styles.footerLinks} aria-label="Footer navigation">
            <Link href="/#about">About</Link>
            <Link href="/#projects">Projects</Link>
            <Link href="/#journey">Experience</Link>
            <Link href="/#contact">Contact</Link>
          </nav>
          <span className={styles.copyright}>© Yash Makwana</span>
        </div>
      </footer>
    </div>
  );
}
