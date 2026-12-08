import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { SiteNav } from "@/components/site-nav";
import { contact, projects } from "@/data/projects";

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
    label: "PUBLISHED DEMO",
    title: "CakeBloom",
    description:
      "A fictional bakery storefront with featured cakes, a photo gallery, and a custom-order form demo that does not submit data.",
    slug: "cakebloom",
  },
  {
    label: "LIVE WEBSITE",
    title: "Sun Electronics",
    description:
      "A local electronics shop website bringing its catalogue, store details, and customer contact options together.",
    slug: "sun-electronics",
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
    <div className="contact-options">
      <a className="button button-primary contact-email" href={`mailto:${contact.email}?subject=Project%20inquiry`}>
        <span className="contact-link-mark" aria-hidden="true">@</span>
        <span className="contact-link-copy">
          <span>Project inquiries</span>
          <span>{contact.email}</span>
        </span>
        <ArrowUpRight />
      </a>
      {socialLinks.map((link) => (
        <a
          className="social-link"
          href={link.href}
          key={link.label}
          aria-label={link.description}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="contact-link-mark" aria-hidden="true">{link.mark}</span>
          <span className="contact-link-copy">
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
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteNav />
      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-content">
            <div className="eyebrow hero-identity">
              <span className="availability-dot" />
              YASH MAKWANA <span aria-hidden="true">/</span> CREATIVE TECHNOLOGIST &amp; DEVELOPER
            </div>
            <h1 className="hero-statement">
              Building digital<br />
              <span>experiences.</span>
            </h1>
            <p className="hero-headline hero-supporting">
              I develop software and websites, explore electronics and hardware, and turn practical ideas into useful digital experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View selected work <ArrowUpRight /></a>
              <a className="button button-secondary" href="#contact">Start a conversation <ArrowUpRight /></a>
            </div>
            <div className="hero-footnote">
              <span className="scroll-mark" aria-hidden="true"><span /></span>
              <span>SOFTWARE <i aria-hidden="true">/</i> WEB <i aria-hidden="true">/</i> ELECTRONICS</span>
            </div>
          </div>
          <a className="hero-visual" href="#projects" aria-label="View all projects">
            <div className="build-blueprint" aria-hidden="true">
              <span className="blueprint-corner corner-top" />
              <span className="blueprint-corner corner-bottom" />
              <div className="blueprint-label"><span>FIELD NOTES</span><span>001 — Y / DEV</span></div>
              <div className="construction-graphic">
                <span className="construction-line line-horizontal" />
                <span className="construction-line line-vertical" />
                <span className="construction-line line-diagonal" />
                <span className="construction-node node-left" />
                <span className="construction-node node-top" />
                <span className="construction-node node-right" />
                <span className="construction-node node-bottom" />
                <span className="construction-bracket bracket-left">&lt;</span>
                <span className="construction-monogram">y<span>.</span></span>
                <span className="construction-bracket bracket-right">/&gt;</span>
              </div>
              <div className="blueprint-caption"><span>THOUGHT → PROTOTYPE → BUILD</span><span>FIG. 01</span></div>
              <span className="blueprint-cross cross-one">+</span>
              <span className="blueprint-cross cross-two">+</span>
            </div>
            <span className="currently-building" aria-hidden="true">
              <span className="current-indicator" />
              <span className="current-copy">
                <span className="current-label">CURRENTLY BUILDING</span>
                <span className="current-project">BUILDING WHAT&apos;S NEXT.</span>
              </span>
              <span className="current-arrow">↗</span>
            </span>
            <span className="hero-visual-index" aria-hidden="true">Y / 001</span>
          </a>
          <div className="hero-bottom-line" aria-hidden="true"><span>CREATIVE TECHNOLOGY</span><span>IDEA → PRACTICAL BUILD <i>✳</i></span></div>
        </section>

        <section className="intro-strip" aria-label="Introduction">
          <div className="section-wrap intro-strip-inner">
            <span>SOFTWARE MEETS HARDWARE</span>
            <span aria-hidden="true">✳</span>
            <span>BUILT FOR PEOPLE</span>
            <span aria-hidden="true">✳</span>
            <span>MADE TO BE USEFUL</span>
          </div>
        </section>

        <section className="section-wrap section-pad about-section" id="about">
          <div className="section-heading">
            <span className="section-kicker">ABOUT</span>
            <span className="section-number">01 / 05</span>
          </div>
          <div className="about-grid">
            <h2>Developer &amp; creative<br /><span>technologist.</span></h2>
            <div className="about-copy">
              <p>
                I&apos;m Yash Makwana, a creative technologist and developer working across software, web development, and electronics.
              </p>
              <p>
                I enjoy solving practical problems by bringing clear interfaces, thoughtful code, and hands-on technology together.
              </p>
              <a className="text-link" href="#projects">Explore selected projects <ArrowUpRight /></a>
            </div>
          </div>
          <div className="about-signoff"><span>Focus:</span> practical software, thoughtful experiences, and technology experiments <i aria-hidden="true">✳</i></div>
        </section>

        <section className="section-wrap section-pad projects-section" id="projects">
          <div className="section-heading">
            <span className="section-kicker">SELECTED PROJECTS</span>
            <span className="section-number">02 / 05</span>
          </div>
          <div className="section-title-row">
            <div>
              <h2>Designed to be <span>useful.</span></h2>
              <p className="section-lede">Websites and technology projects, with each project&apos;s status made clear.</p>
            </div>
            <span className="project-count">0{projects.length} <span>PROJECTS</span></span>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard project={project} index={`0${index + 1}`} key={project.slug} />
            ))}
          </div>
          <p className="visual-note-global"><span aria-hidden="true">✳</span> CakeBloom and Sun Electronics use project screenshots; TechFair&apos;s preview is illustrative.</p>
        </section>

        <section className="section-wrap section-pad skills-section" id="skills">
          <div className="section-heading">
            <span className="section-kicker">TOOLS & TECHNOLOGIES</span>
            <span className="section-number">03 / 05</span>
          </div>
          <div className="skills-layout">
            <div className="skills-intro">
              <h2>Technology I<br /><span>work with.</span></h2>
              <p>Tools connected to the software and website projects shown here.</p>
            </div>
            <div className="skills-groups">
              {skillGroups.map((group) => (
                <section className="skill-group" key={group.title}>
                  <div className="skill-group-heading">
                    <h3>{group.title}</h3>
                  </div>
                  <ul className="skill-list">
                    {group.technologies.map((technology) => (
                      <li className="tag" key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <p className="skill-projects">
                    <span>In projects:</span>
                    {group.projects.map((project) => (
                      <Link href={`/projects/${project.slug}`} key={project.slug}>{project.name}</Link>
                    ))}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap section-pad journey-section" id="journey">
          <div className="section-heading">
            <span className="section-kicker">INDEPENDENT PROJECTS</span>
            <span className="section-number">04 / 05</span>
          </div>
          <div className="approach-layout">
            <div className="approach-intro">
              <h2>Experience &amp;<br /><span>milestones.</span></h2>
              <p>A snapshot of independent work, with published demos and in-progress projects clearly distinguished.</p>
            </div>
            <div className="approach-list">
              {milestones.map((milestone, index) => (
                <article className="approach-step" key={milestone.slug}>
                  <span className="approach-number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <span className="milestone-label">{milestone.label}</span>
                    <h3>{milestone.title}</h3>
                    <p>{milestone.description}</p>
                    <Link className="approach-project-link" href={`/projects/${milestone.slug}`}>
                      Project details <ArrowUpRight />
                    </Link>
                  </div>
                  <span className="approach-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap section-pad contact-section" id="contact">
          <div className="contact-panel">
            <div className="contact-orbit" aria-hidden="true" />
            <div className="section-heading">
              <span className="section-kicker">CONTACT &amp; COLLABORATION</span>
              <span className="section-number">05 / 05</span>
            </div>
            <div className="contact-content">
              <div>
                <span className="eyebrow"><span className="availability-dot" /> OPEN TO A CONVERSATION</span>
                <h2>Have a project in mind?<br /><span>Let&apos;s talk.</span></h2>
                <p>For project inquiries, collaboration, or a technical conversation, send me a note and tell me what you have in mind.</p>
              </div>
              <ContactOptions />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <Link className="brand footer-brand" href="#home"><span className="brand-mark">y.</span><span>yash<span className="brand-muted">.dev</span></span></Link>
          <span className="footer-credit">Built with care by Yash Makwana <span aria-hidden="true">✳</span></span>
          <div className="footer-links"><a href="#about">About</a><a href="#projects">Projects</a><a href="#journey">Experience</a><a href="#contact">Contact</a></div>
          <span className="copyright">© Yash Makwana</span>
        </div>
      </footer>
    </>
  );
}
