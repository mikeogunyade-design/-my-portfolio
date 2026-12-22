import Link from "next/link";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { Preview } from "@/components/preview";
import { Clock, CopyEmail, Portrait, Socials } from "@/components/ui";
import { Contact } from "@/components/contact";
import { Sculpture } from "@/components/sculpture";
const skills = [
  [
    "Java / OOP",
    "Classes, objects, inheritance, polymorphism and encapsulation.",
  ],
  [
    "Problem solving",
    "Basic algorithmic thinking: breaking a problem into smaller steps.",
  ],
  [
    "Python",
    "Writing small scripts and breaking problems into steps I can test.",
  ],
  [
    "Working with AI",
    "Using AI to explore approaches and debug code, then checking suggestions against the problem and testing them myself.",
  ],
  ["HTML5", "Semantic markup, forms and accessibility basics."],
  ["CSS3", "Flexbox, responsive layouts and basic styling."],
  [
    "Software development",
    "Understanding the development lifecycle, basic debugging and code testing.",
  ],
  [
    "Tools",
    "Familiar with IntelliJ IDEA and VS Code; basic Git, GitHub and command-line fundamentals.",
  ],
  [
    "Cloud foundations",
    "Introductory IaaS, PaaS and SaaS knowledge; awareness of AWS and Azure.",
  ],
];
export default function Home() {
  return (
    <>
      <section id="home" className="hero">
        <div className="hero-copy">
          <p className="eyebrow">PORTFOLIO / MTO / NIGERIA</p>
          <p>Hello, I’m</p>
          <h1>
            Micheal
            <br />
            Taiwo-
            <wbr />
            Ogunyade<span className="dot">.</span>
          </h1>
          <h2>{personal.headline}</h2>
          <p className="student">
            {personal.careerStage} / Chrisland University
          </p>
          <p className="intro hero-intro">
            <strong>Where does the next step get lost?</strong> That’s the
            question I bring to a hospital visit, a chapel check-in, or a
            fashion drop. I use Java, Python, HTML and CSS to explore possible
            fixes. AI helps me compare approaches and debug ideas, and I test
            the suggestions before using them.
          </p>
          <div className="actions">
            <a className="primary" href="#projects">
              View my work ↗
            </a>
            <a href="#contact">Let’s talk ↗</a>
          </div>
          <Socials />
        </div>
        <Sculpture />
        <div className="hero-bottom">
          <span>THINK IN SYSTEMS. BUILD WITH INTENTION.</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>
      <section id="projects">
        <div className="section-heading">
          <p className="eyebrow">01 / SELECTED WORK</p>
          <h2>
            Everyday friction.
            <br />
            <span>Engineered possibilities.</span>
          </h2>
          <p>
            Three project concepts that follow a real task from start to finish.
          </p>
        </div>
        {projects.map((p, i) => (
          <article className="project" key={p.slug}>
            <div className="project-copy">
              <p className="eyebrow">
                0{i + 1} / {p.category}
              </p>
              <h3>{p.name}</h3>
              {p.slug === "scendey" && <p>The scene dey here.</p>}
              <p>{p.description}</p>
              <p>{p.example}</p>
              <small>{p.stage}</small>
              <Link className="project-link" href={`/projects/${p.slug}`}>
                View case study <span>↗</span>
              </Link>
            </div>
            <Preview slug={p.slug} />
          </article>
        ))}
      </section>
      <section id="about">
        <div className="section-heading">
          <p className="eyebrow">02 / THE PERSON</p>
          <h2>
            The engineer
            <br />
            behind the ideas<span className="dot">.</span>
          </h2>
        </div>
        <div className="about-grid">
          <div className="bio">
            <p>
              Java taught me to think about the people, records and actions
              behind a program. I use Python to try ideas in small steps, and
              HTML and CSS to see how someone would actually move through a
              page.
            </p>
            <p>
              When I get stuck, I use AI to compare options or work through a
              bug. Then I check what it suggested and test it myself. I bring
              that same attention to my project ideas: who needs to act, what
              information do they need, and what should happen next?
            </p>
            <p>
              I’m looking for opportunities to learn from experienced developers
              and contribute to a team.
            </p>
          </div>
          <Portrait />
          <div className="time-card">
            <small>BASED IN NIGERIA</small>
            <strong>
              <Clock />
            </strong>
          </div>
          <div className="learning">
            <small>A WORK IN PROGRESS</small>
            <p>
              Learning by asking better questions, then building towards an
              answer.
            </p>
          </div>
        </div>
      </section>
      <section id="skills">
        <div className="section-heading">
          <p className="eyebrow">03 / PRACTICE</p>
          <h2>What I work with</h2>
        </div>
        <div className="skills">
          {skills.map(([title, desc], i) => (
            <article key={title}>
              <span className="skill-icon" aria-hidden="true">
                {["{ }", "↳", ">_", "✦", "⌘", "▤", "⌁", "⌨", "☁"][i]}
              </span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
          <article className="exploring">
            <small>CURRENTLY EXPLORING</small>
            <h3>The next questions</h3>
            <p>
              Backend development, databases, system design and cloud computing.
            </p>
          </article>
        </div>
      </section>
      <section id="education">
        <p className="eyebrow">04 / MY JOURNEY</p>
        <div className="education">
          <h2>
            Chrisland
            <br />
            University
          </h2>
          <div>
            <p>Abeokuta, Ogun State, Nigeria</p>
            <h3>B.Sc. Software Engineering</h3>
            <p>September 2024 – Present · In progress</p>
          </div>
        </div>
      </section>
      <section id="contact">
        <p className="eyebrow">05 / START A CONVERSATION</p>
        <div className="contact-grid">
          <div>
            <h2>
              Let’s build
              <br />
              something
              <br />
              <span>meaningful.</span>
            </h2>
            <p>
              Have an internship opportunity, a project idea or a question about
              my work? I’d love to hear from you.
            </p>
            <a className="email" href={`mailto:${personal.email}`}>
              {personal.email}
            </a>
            <CopyEmail />
            <p>
              <a href={personal.github}>GitHub ↗</a>
            </p>
            <small>
              NIGERIA / <Clock />
            </small>
          </div>
          <Contact />
        </div>
      </section>
    </>
  );
}
