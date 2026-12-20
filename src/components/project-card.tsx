import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectVisual } from "@/components/project-visual";
import styles from "./project-card.module.css";

export function ProjectCard({ project, index }: { project: Project; index: string }) {
  const projectHref = `/projects/${project.slug}`;
  const statusClass =
    project.status === "In Development" ? styles.statusProgress : styles.statusComplete;

  return (
    <article className={styles.projectCard} aria-labelledby={`project-title-${project.slug}`}>
      {project.previewImage ? (
        <Link
          className={styles.visualLink}
          href={projectHref}
          aria-label={`View ${project.name} website screenshot and project details`}
          style={{ aspectRatio: `${project.previewImage.width} / ${project.previewImage.height}` }}
        >
          <Image
            className={styles.previewImage}
            src={project.previewImage.src}
            alt={project.previewImage.alt}
            width={project.previewImage.width}
            height={project.previewImage.height}
            sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 1000px) calc(100vw - 56px), (max-width: 1400px) 55vw, 48vw"
          />
        </Link>
      ) : project.visual === "cake" ? (
        <div className={styles.visualLink} style={{ aspectRatio: "1.97" }}>
          <ProjectVisual
            visual={project.visual}
            compact
            previewHref={projectHref}
          />
        </div>
      ) : (
        <Link
          className={styles.visualLink}
          href={projectHref}
          aria-label={`View ${project.name} illustrative concept and project details`}
          style={{ aspectRatio: "1.8" }}
        >
          <ProjectVisual visual={project.visual} compact />
        </Link>
      )}
      <div className={styles.projectBody}>
        <Link
          className={styles.projectInfoLink}
          href={projectHref}
          aria-label={`Explore ${project.name} project details`}
        >
          <div className={styles.cardTopline}>
            <span className={styles.projectIndex}>{index} / 03</span>
            <span className={`${styles.status} ${statusClass}`}>
              <span aria-hidden="true" />
              {project.status}
            </span>
          </div>
          <span className={styles.projectCategory}>{project.category}</span>
          <h3 className={styles.projectTitle} id={`project-title-${project.slug}`}>
            {project.name}
          </h3>
          <p className={styles.projectDescription}>{project.description}</p>
          {project.role && (
            <p className={styles.projectRole}>
              Role <span>{project.role}</span>
            </p>
          )}
          {project.completed.length > 0 && (
            <ul className={styles.projectHighlights} aria-label="Completed project scope">
              {project.completed.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          )}
          {project.technologies.length > 0 && (
            <>
              <span className={styles.technologyLabel}>
                {project.status === "In Development" ? "ASSOCIATED TECHNOLOGIES" : "TECHNOLOGIES"}
              </span>
              <ul className={styles.technologyList} aria-label="Listed technologies">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </>
          )}
        </Link>
        <div className={styles.projectActions}>
          <Link className={`${styles.projectAction} ${styles.projectActionPrimary}`} href={projectHref}>
            Explore Project <span aria-hidden="true">↗</span>
          </Link>
          {project.liveUrl && (
            <a
              className={`${styles.projectAction} ${styles.projectActionSecondary}`}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.liveActionLabel} <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.sourceUrl && (
            <a
              className={`${styles.projectAction} ${styles.projectActionSource}`}
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {project.sourceLabel ?? "View Code"}
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.status === "In Development" && (
            <span className={styles.availabilityNote}>No public demo yet</span>
          )}
        </div>
      </div>
    </article>
  );
}
