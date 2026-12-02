import Image from "next/image";
import Navbar from "../components/Navbar";
import MotionController from "../components/MotionController";
import TelyaStory from "../components/TelyaStory";
import { projects, articles } from "../data/projects";

const contributions = [
  ["Ethereum.org", "Clarified English app descriptions", "https://github.com/ethereum/ethereum-org-website/pull/19742"],
  ["Erigon", "Made CLI exit errors visible", "https://github.com/erigontech/erigon/pull/26084"],
  ["Erigon", "Improved Windows crash recovery tests", "https://github.com/erigontech/erigon/pull/26083"]
];

function Project({ project }) {
  return <article className="project-row" id={project.id} data-reveal>
    <div className="project-copy">
      <p className="eyebrow">{project.number} / {project.field}</p>
      <h3>{project.title}</h3>
      <p className="project-context">{project.context} <span>·</span> {project.result}</p>
      <p className="project-summary">{project.summary}</p>
      <div className="project-actions"><a href={project.source} target="_blank" rel="noopener noreferrer">View code <span aria-hidden="true">↗</span></a><a href={project.demo} target="_blank" rel="noopener noreferrer">{project.id === "signet" ? "Watch demo" : "Open project"} <span aria-hidden="true">↗</span></a></div>
    </div>
    <div className={`project-preview project-preview-${project.id}`}>
      {project.image ? <Image src={project.image} alt={project.alt} fill sizes="(max-width: 760px) 100vw, 50vw" /> : <div className="signet-preview" aria-label="Signet approval flow"><span>AGENT PROPOSES</span><b>→</b><span>POLICY CHECKS</span><b>→</b><span>OWNER SIGNS</span></div>}
      <span className="preview-note">{project.id === "signet" ? "APPROVAL FLOW" : "PROJECT SCREENSHOT"}</span>
    </div>
  </article>;
}

export default function Home() {
  return <>
    <a className="skip-link" href="#work">Skip to work</a>
    <MotionController />
    <Navbar />
    <main id="top">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="availability-dot" /> OPEN TO ENGINEERING OPPORTUNITIES</p>
          <h1 id="hero-title">Hi, I&apos;m Alike.<br /><span>I build things people can use.</span></h1>
          <p className="hero-description">I&apos;m Hammed Ali Oyeleye, a frontend and blockchain engineer based in Ogun State, Nigeria. I turn complex systems into clear interfaces and practical on-chain tools.</p>
          <div className="hero-actions"><a className="primary-link" href="#work">See my work <span aria-hidden="true">↘</span></a><a className="text-link" href="mailto:hammedoye10@gmail.com">Get in touch <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="hero-image"><Image src="/images/alike-portrait.png" alt="Portrait of Hammed Ali Oyeleye, known as Alike" fill priority sizes="(max-width: 760px) 100vw, 34vw" /><span>HAMMED ALI OYELEYE / ALIKE</span></div>
      </section>

      <section className="work shell" id="work" aria-labelledby="work-title">
        <div className="section-intro"><p className="eyebrow">01 / SELECTED WORK</p><h2 id="work-title">Built to be used.</h2><p>Real screens, source code and testnet evidence. Team work is labeled clearly.</p></div>
        <TelyaStory />
        <div className="project-list">{projects.map(project => <Project key={project.id} project={project} />)}</div>
      </section>

      <section className="about-section" id="about"><div className="shell about-grid">
        <div><p className="eyebrow">02 / ABOUT</p><h2>Curious about how things work.<br /><span>Careful about how they feel.</span></h2></div>
        <div className="about-copy"><p>I studied Physics at Lagos State University and completed Web3Bridge&apos;s 16-week blockchain engineering program. I build with React, Next.js, Solidity and Foundry, participate in hackathons, and contribute to open source.</p><p>I&apos;m looking for engineering opportunities and people building useful things.</p><a className="text-link" href="mailto:hammedoye10@gmail.com">Let&apos;s talk <span aria-hidden="true">↗</span></a></div>
      </div></section>

      <section className="contributions shell" id="open-source"><div className="section-intro compact"><p className="eyebrow">03 / OPEN SOURCE</p><h2>Work beyond my repos.</h2><p>Three merged pull requests in Ethereum.org and Erigon.</p></div><div className="contribution-list">{contributions.map(([name, work, href], index) => <a href={href} target="_blank" rel="noopener noreferrer" key={href}><span>0{index + 1}</span><strong>{name}</strong><span>{work}</span><span aria-hidden="true">↗</span></a>)}</div></section>

      <section className="writing-section" id="writing"><div className="shell"><div className="section-intro compact"><p className="eyebrow">04 / WRITING</p><h2>Things I&apos;ve learned.</h2></div><div className="writing-list">{articles.map(article => <a href={article.href} target="_blank" rel="noopener noreferrer" key={article.href}><span>{article.tag}</span><strong>{article.title}</strong><span aria-hidden="true">↗</span></a>)}</div><a className="text-link" href="https://medium.com/@hammedoye10" target="_blank" rel="noopener noreferrer">More on Medium <span aria-hidden="true">↗</span></a></div></section>

      <section className="contact-section shell" id="contact"><p className="eyebrow">05 / CONTACT</p><h2>Have something<br />worth building?</h2><a className="contact-email" href="mailto:hammedoye10@gmail.com">hammedoye10@gmail.com <span aria-hidden="true">↗</span></a><div className="social-links"><a href="https://github.com/Alike001" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://x.com/IamAlikeX" target="_blank" rel="noopener noreferrer">X ↗</a><a href="https://www.linkedin.com/in/ali-hammed-9b5347255/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://t.me/IamAlikeX" target="_blank" rel="noopener noreferrer">Telegram ↗</a></div></section>
    </main>
    <footer className="footer"><div className="shell"><span>© {new Date().getFullYear()} ALIKE</span><span>BASED IN OGUN STATE, NIGERIA</span><a href="#top">BACK TO TOP ↑</a></div></footer>
  </>;
}
