import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { RedBullCanViewer } from "@/components/redbull-can-viewer";
import { SiteNav } from "@/components/site-nav";
import { contact, projects } from "@/data/projects";
import styles from "./home.module.css";

const skillGroups = [
  {
    title: "Web application development",
    technologies: ["Next.js", "React", "TypeScript", "JavaScript"],
    projects: [
      { name: "CakeBloom", slug: "cakebloom" },
      { name: "Sun Electronics", slug: "sun-electronics" },
      { name: "TechFair 2027", slug: "techfair-2027" },
    ],
  },
  {
    title: "Frontend foundations",
    technologies: ["HTML", "CSS", "Tailwind CSS"],
    projects: [
      { name: "CakeBloom", slug: "cakebloom" },
      { name: "TechFair 2027", slug: "techfair-2027" },
    ],
  },
  {
    title: "Data & services",
    technologies: ["Supabase"],
    projects: [{ name: "Sun Electronics", slug: "sun-electronics" }],
  },
];

const milestones = [
  {
    label: "LIVE WEBSITE",
    title: "Sun Electronics",
    description:
      "A local electronics shop website bringing its catalogue, store details, and customer contact options together.",
    slug: "sun-electronics",
  },
  {
    label: "PUBLISHED DEMO",
    title: "CakeBloom",
    description:
      "A fictional bakery storefront with featured cakes, a photo gallery, and a custom-order form demo that does not submit data.",
    slug: "cakebloom",
  },
  {
    label: "IN DEVELOPMENT",
    title: "TechFair 2027",
    description:
      "An independent technical-festival website concept with electronics-themed interactive experiences. No public demo is available yet.",
    slug: "techfair-2027",
  },
];

function ArrowUpRight() {
  return <span aria-hidden="true">↗</span>;
}

function ContactOptions() {
  const socialLinks = [
    { label: "GitHub", href: contact.githubUrl, description: "Explore my public code", mark: "GH" },
    { label: "Instagram", href: contact.instagramUrl, description: "Connect on Instagram", mark: "IG" },
  ];

  return (
    <div className={styles.contactOptions}>
      <a
        className={`${styles.contactLink} ${styles.emailLink}`}
        href={`mailto:${contact.email}?subject=Project%20inquiry`}
      >
        <span className={styles.contactMark} aria-hidden="true">@</span>
        <span className={styles.contactLinkCopy}>
          <span>Project inquiries</span>
          <span>{contact.email}</span>
        </span>
        <ArrowUpRight />
      </a>
      {socialLinks.map((link) => (
        <a
          className={styles.contactLink}
          href={link.href}
          key={link.label}
          aria-label={link.description}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className={styles.contactMark} aria-hidden="true">{link.mark}</span>
          <span className={styles.contactLinkCopy}>
            <span>{link.label}</span>
            <span>{link.description}</span>
          </span>
          <ArrowUpRight />
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className={styles.portfolio}>
      <a className={styles.skipLink} href="#main">Skip to content</a>
      <SiteNav />
      <main className={styles.main} id="main">
        <section className={styles.hero} id="home">
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}>CREATIVE TECHNOLOGIST &amp; DEVELOPER</p>
            <h1 className={styles.heroTitle}>
              Yash<br />
              Makwana<span>.</span>
            </h1>
            <p className={styles.heroStatement}>Building digital experiences.</p>
            <p className={styles.heroSupporting}>
              I develop software and websites, explore electronics and hardware, and turn practical ideas into useful digital experiences.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryAction} href="#projects">
                View selected work <ArrowUpRight />
              </a>
              <a className={styles.secondaryAction} href="#contact">
                Start a conversation <ArrowUpRight />
              </a>
            </div>
            <div className={styles.heroMeta}>
              <span>SOFTWARE / WEB / ELECTRONICS</span>
              <span>CREATIVE TECHNOLOGY</span>
            </div>
          </div>

          <div className={styles.heroVisual} role="group" aria-label="Interactive Red Bull can and field notes">
            <div className={styles.visualHeader}>
              <span>FIELD NOTES</span>
              <span>001 — Y / DEV</span>
            </div>
            <RedBullCanViewer />
            <div className={styles.visualCaption}>
              <span>THOUGHT → PROTOTYPE → BUILD</span>
              <span>FIG. 01</span>
            </div>
            <p className={styles.currentNote}>
              <span>Y / 001 · CURRENTLY BUILDING</span>
              <strong>BUILDING WHAT&apos;S NEXT.</strong>
            </p>
          </div>

          <div className={styles.heroBottomLine}>
            <span>IDEA → PRACTICAL BUILD</span>
            <span aria-hidden="true">✳</span>
          </div>
        </section>

        <section className={styles.introStrip} aria-label="Introduction">
          <div className={styles.introItem}>SOFTWARE MEETS HARDWARE</div>
          <div className={styles.introItem}>BUILT FOR PEOPLE</div>
          <div className={styles.introItem}>MADE TO BE USEFUL</div>
        </section>

        <section className={styles.section} id="about">
          <div className={styles.sectionHeading}>
            <span>ABOUT</span>
            <span>01 / 05</span>
          </div>
          <div className={styles.aboutGrid}>
            <h2>Developer &amp; creative technologist.</h2>
            <div className={styles.aboutCopy}>
              <p>
                I&apos;m Yash Makwana, a creative technologist and developer working across software, web development, and electronics.
              </p>
              <p>
                I enjoy solving practical problems by bringing clear interfaces, thoughtful code, and hands-on technology together.
              </p>
              <a className={styles.textLink} href="#projects">
                Explore selected projects <ArrowUpRight />
              </a>
            </div>
          </div>
          <p className={styles.aboutSignoff}>
            <span>Focus:</span> practical software, thoughtful experiences, and technology experiments
          </p>
        </section>

        <section className={`${styles.section} ${styles.projectsSection}`} id="projects">
          <div className={styles.sectionHeading}>
            <span>SELECTED PROJECTS</span>
            <span>02 / 05</span>
          </div>
          <div className={styles.sectionTitleRow}>
            <div>
              <h2>Designed to be useful.</h2>
              <p>Websites and technology projects, with each project&apos;s status made clear.</p>
            </div>
            <span className={styles.projectCount}>
              0{projects.length}<span>PROJECTS</span>
            </span>
          </div>
          <div className={styles.projectGrid}>
            {projects.map((project, index) => (
              <ProjectCard project={project} index={`0${index + 1}`} key={project.slug} />
            ))}
          </div>
          <p className={styles.visualNote}>
            CakeBloom and Sun Electronics use project screenshots; TechFair&apos;s preview is illustrative.
          </p>
        </section>

        <section className={`${styles.section} ${styles.skillsSection}`} id="skills">
          <div className={styles.sectionHeading}>
            <span>TOOLS &amp; TECHNOLOGIES</span>
            <span>03 / 05</span>
          </div>
          <div className={styles.skillsLayout}>
            <div className={styles.skillsIntro}>
              <h2>Technology I work with.</h2>
              <p>Tools connected to the software and website projects shown here.</p>
            </div>
            <div className={styles.skillGroups}>
              {skillGroups.map((group, index) => (
                <section className={styles.skillGroup} key={group.title}>
                  <span className={styles.skillIndex}>0{index + 1}</span>
                  <div className={styles.skillGroupContent}>
                    <h3>{group.title}</h3>
                    <ul className={styles.skillList}>
                      {group.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                    <p className={styles.skillProjects}>
                      <span>In projects:</span>
                      {group.projects.map((project) => (
                        <Link href={`/projects/${project.slug}`} key={project.slug}>
                          {project.name}
                        </Link>
                      ))}
                    </p>
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.journeySection}`} id="journey">
          <div className={styles.sectionHeading}>
            <span>INDEPENDENT PROJECTS</span>
            <span>04 / 05</span>
          </div>
          <div className={styles.journeyLayout}>
            <div className={styles.journeyIntro}>
              <h2>Experience &amp; milestones.</h2>
              <p>A snapshot of independent work, with published demos and in-progress projects clearly distinguished.</p>
            </div>
            <div className={styles.timeline}>
              {milestones.map((milestone, index) => (
                <article className={styles.timelineEntry} key={milestone.slug}>
                  <span className={styles.timelineNumber}>{String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.milestoneLabel}>{milestone.label}</span>
                  <div className={styles.milestoneContent}>
                    <h3>{milestone.title}</h3>
                    <p>{milestone.description}</p>
                    <Link href={`/projects/${milestone.slug}`}>
                      Project details <ArrowUpRight />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.contactSection}`} id="contact">
          <div className={styles.sectionHeading}>
            <span>CONTACT &amp; COLLABORATION</span>
            <span>05 / 05</span>
          </div>
          <div className={styles.contactLayout}>
            <div className={styles.contactIntro}>
              <p className={styles.contactEyebrow}>OPEN TO A CONVERSATION</p>
              <h2>Have a project in mind? <span>Let&apos;s talk.</span></h2>
              <p>
                For project inquiries, collaboration, or a technical conversation, send me a note and tell me what you have in mind.
              </p>
            </div>
            <ContactOptions />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Link className={styles.footerBrand} href="#home">
            <span className={styles.footerMark}>y.</span>
            <span>yash<span className={styles.footerMuted}>.dev</span></span>
          </Link>
          <span className={styles.footerCredit}>
            Built with care by Yash Makwana <span aria-hidden="true">✳</span>
          </span>
          <nav className={styles.footerLinks} aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#journey">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <span className={styles.copyright}>© Yash Makwana</span>
        </div>
      </footer>
    </div>
  );
}
