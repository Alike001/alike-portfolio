import Image from "next/image";
import Navbar from "../components/Navbar";
import MotionController from "../components/MotionController";
import TelyaStory from "../components/TelyaStory";
import { projects, articles } from "../data/projects";

function SignetVisual() {
  return <div className="signet-art" role="img" aria-label="Signet approval flow: agent proposes, policy checks, Ledger owner signs">
    <div className="signet-art-top"><span>SIGNET / APPROVAL PATH</span><span>ETHEREUM SEPOLIA</span></div>
    <div className="signet-art-body"><div className="signet-node"><small>01 / REQUEST</small><strong>Agent<br />proposes</strong><span>Transaction intent</span></div><div className="signet-connector" aria-hidden="true"><span /></div><div className="signet-node"><small>02 / CHECK</small><strong>Policy<br />reviews</strong><span>Bounded action</span></div><div className="signet-connector" aria-hidden="true"><span /></div><div className="signet-node"><small>03 / APPROVE</small><strong>Owner<br />signs</strong><span>Ledger device</span></div></div>
    <div className="signet-art-bottom">THE AGENT NEVER HOLDS THE SIGNING KEY <span aria-hidden="true">↗</span></div>
  </div>;
}

function ProjectCase({ project }) {
  return <article className={`project-case case-${project.id}`} id={project.id} data-reveal>
    <div className="project-rule"><span>{project.number} / PROJECT</span><span>{project.context}</span></div>
    <div className="case-title-row"><div><p className="project-overline">{project.field}</p><h3>{project.title}<span aria-hidden="true">↗</span></h3></div><p>{project.question}</p></div>
    <div className="case-grid"><div className="case-media">{project.image ? <Image src={project.image} alt={project.alt} fill sizes="(max-width: 880px) 100vw, 66vw" /> : <SignetVisual />}</div><div className="case-sidebar"><span className="case-result">{project.result}</span><p>{project.summary}</p><div className="case-evidence"><small>WHAT YOU CAN INSPECT</small><span>{project.evidence}</span></div><div className="case-stack">{project.stack}</div><div className="case-links"><a href={project.source} target="_blank" rel="noopener noreferrer">Source code <span aria-hidden="true">↗</span></a><a href={project.demo} target="_blank" rel="noopener noreferrer">{project.id === "signet" ? "Watch demo" : "Visit project"} <span aria-hidden="true">↗</span></a></div></div></div>
  </article>;
}

export default function Home() {
  return <>
    <a className="skip-link" href="#work">Skip to work</a>
    <MotionController />
    <Navbar />
    <main id="top">
      <section className="hero-stage" aria-labelledby="hero-title"><div className="shell hero-inner">
        <div className="hero-prelude"><span>HAMMED ALI OYELEYE</span><span>FRONTEND × BLOCKCHAIN ENGINEER</span><span>LAGOS, NIGERIA / 2026</span></div>
        <div className="hero-main"><div className="hero-type"><p className="hero-intro">HELLO, I&apos;M</p><h1 id="hero-title" className="hero-name"><span>A</span><span>L</span><span>I</span><span>K</span><span>E</span><i aria-hidden="true">.</i></h1><p className="hero-line">Interfaces people can use.<br />Smart contracts they can inspect.</p></div><div className="hero-portrait"><Image src="/images/alike-portrait.png" alt="Portrait of Hammed Ali Oyeleye, known as Alike" fill priority sizes="(max-width: 880px) 100vw, 42vw" /><span className="hero-photo-tag">THE PERSON BEHIND THE BUILD / 001</span></div></div>
        <div className="hero-close"><p>From payment screens to on-chain systems, I work on the part that has to make sense to a real person.</p><div><a href="#work">EXPLORE THE WORK <span aria-hidden="true">↘</span></a><a href="mailto:hammedoye10@gmail.com">EMAIL ME <span aria-hidden="true">↗</span></a></div><span className="hero-availability"><span className="live-dot" /> OPEN TO ENGINEERING OPPORTUNITIES</span></div>
      </div></section>
      <div className="proof-strip"><div className="shell"><div><b>02</b><span>TEAM HACKATHON<br />PLACEMENTS</span></div><div><b>03</b><span>MERGED UPSTREAM<br />PULL REQUESTS</span></div><div><b>16</b><span>WEEKS OF BLOCKCHAIN<br />ENGINEERING AT WEB3BRIDGE</span></div></div></div>
      <section className="work-heading shell" id="work"><div className="section-kicker"><span>01 / PORTFOLIO</span><span>SELECTED BUILDS</span></div><div className="section-heading" data-reveal><h2>Work with<br />something to show.</h2><p>Open code, actual interfaces and testnet evidence. Each project is labeled for what it is.</p></div></section>
      <TelyaStory />
      <section className="project-gallery shell" aria-label="More selected projects">{projects.map((project) => <ProjectCase key={project.id} project={project} />)}</section>
      <section className="source-section" id="open-source"><div className="shell"><div className="source-head"><span>02 / OPEN SOURCE</span><p>Reviewed work beyond my own repositories.</p></div><div className="source-body" data-reveal><div className="source-count"><strong>03</strong><span>MERGED UPSTREAM<br />PULL REQUESTS</span></div><div className="source-list"><a href="https://github.com/ethereum/ethereum-org-website/pull/19742" target="_blank" rel="noopener noreferrer"><small>ETHEREUM.ORG / DOCUMENTATION</small><span>Clarify ambiguous English app descriptions</span><b>MERGED ↗</b></a><a href="https://github.com/erigontech/erigon/pull/26084" target="_blank" rel="noopener noreferrer"><small>ERIGON / CLI</small><span>Print non-empty exit errors</span><b>MERGED ↗</b></a><a href="https://github.com/erigontech/erigon/pull/26083" target="_blank" rel="noopener noreferrer"><small>ERIGON / TESTING</small><span>Improve Windows crash-recovery test reliability</span><b>MERGED ↗</b></a><a className="source-all" href="https://github.com/Alike001" target="_blank" rel="noopener noreferrer">MORE ON GITHUB <span aria-hidden="true">↗</span></a></div></div></div></section>
      <section className="about-section shell" id="about"><div className="section-kicker"><span>03 / ABOUT</span><span>THE PERSON + THE PRACTICE</span></div><div className="about-top" data-reveal><h2>Physics degree.<br />Frontend practice.<br /><span>Blockchain engineering.</span></h2><p>I&apos;m Alike, based in Lagos. I build interfaces and on-chain tools, participate in hackathons, write about what I learn and contribute to open source. I&apos;m looking for teams that care whether their software is clear and dependable.</p></div><div className="about-facts"><div><small>EDUCATION</small><strong>BSc Physics</strong><span>Lagos State University</span></div><div><small>TRAINING</small><strong>Web3Bridge</strong><span>16-week blockchain engineering program completed</span></div><div><small>WORKING WITH</small><strong>React, Next.js, Solidity, Foundry</strong><span>Interfaces, contracts and testable systems</span></div></div></section>
      <section className="writing-section" id="writing"><div className="shell"><div className="section-kicker"><span>04 / WRITING</span><span>NOTES FROM THE WORK</span></div><div className="writing-grid"><div><h2>Writing things<br />down helps.</h2><p>Three explanations from the topics I&apos;ve been studying and building with.</p><a href="https://medium.com/@hammedoye10" target="_blank" rel="noopener noreferrer">ALL ARTICLES <span aria-hidden="true">↗</span></a></div><div className="writing-list">{articles.map((article) => <a href={article.href} key={article.number} target="_blank" rel="noopener noreferrer"><small>{article.number} / {article.tag}</small><strong>{article.title}</strong><span aria-hidden="true">↗</span></a>)}</div></div></div></section>
      <section className="contact-section" id="contact"><div className="shell"><div className="section-kicker"><span>05 / CONTACT</span><span><span className="live-dot" /> OPEN TO OPPORTUNITIES</span></div><p>HAVE A PROJECT, ROLE OR CONTRIBUTION IN MIND?</p><a className="contact-heading" href="mailto:hammedoye10@gmail.com">Let&apos;s make it useful<span aria-hidden="true">↗</span></a><div className="contact-lower"><a href="mailto:hammedoye10@gmail.com">hammedoye10@gmail.com</a><div><a href="https://github.com/Alike001" target="_blank" rel="noopener noreferrer">GITHUB ↗</a><a href="https://x.com/IamAlikeX" target="_blank" rel="noopener noreferrer">X ↗</a><a href="https://www.linkedin.com/in/ali-hammed-9b5347255/" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a><a href="https://t.me/IamAlikeX" target="_blank" rel="noopener noreferrer">TELEGRAM ↗</a></div></div></div></section>
    </main>
    <footer className="site-footer"><div className="shell"><span>© {new Date().getFullYear()} ALIKE / HAMMED ALI OYELEYE</span><a href="#top">BACK TO TOP ↑</a><span>BUILT IN LAGOS, NIGERIA</span></div></footer>
  </>;
}
