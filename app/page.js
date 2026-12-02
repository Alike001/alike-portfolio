import Image from "next/image";
import Navbar from "../components/Navbar";
import TelyaStory from "../components/TelyaStory";
import { projects, articles } from "../data/projects";

const contributions = [
  ["Ethereum.org", "Clarified English app descriptions", "https://github.com/ethereum/ethereum-org-website/pull/19742"],
  ["Erigon", "Made CLI exit errors visible", "https://github.com/erigontech/erigon/pull/26084"],
  ["Erigon", "Improved Windows crash recovery tests", "https://github.com/erigontech/erigon/pull/26083"]
];

function ProjectCard({ project }) {
  return <article className={`project-card card-${project.id}`}>
    <div className="card-art">{project.image && <Image src={project.image} alt={project.alt} fill sizes="(max-width: 700px) 100vw, 45vw" />}</div>
    <div className="card-body"><div className="card-topline"><span>{project.field}</span><span>{project.result}</span></div><h3>{project.title}</h3><p>{project.summary}</p><div className="project-links"><a href={project.source} target="_blank" rel="noopener noreferrer">Source code ↗</a><a href={project.demo} target="_blank" rel="noopener noreferrer">Visit project ↗</a></div></div>
  </article>;
}

export default function Home() {
  return <>
    <a className="skip-link" href="#work">Skip to work</a>
    <main className="page-frame" id="top">
      <Navbar />
      <section className="intro" aria-labelledby="hero-title">
        <div className="intro-top"><div className="avatar"><Image src="/images/alike-portrait.png" alt="Portrait of Hammed Ali Oyeleye" fill priority sizes="112px" /></div><span className="availability"><span /> Open to engineering opportunities</span></div>
        <p className="intro-greeting">Hey, I&apos;m Hammed Ali Oyeleye. You can call me Alike.</p>
        <h1 id="hero-title">Frontend &amp;<br /> blockchain engineer<span className="title-period">.</span></h1>
        <p className="intro-summary">I build clear interfaces and practical on-chain tools. I enjoy turning complicated ideas into products people can use.</p>
        <div className="intro-actions"><a className="button-dark" href="#work">Explore my work <span aria-hidden="true">↘</span></a><a className="button-light" href="mailto:hammedoye10@gmail.com">Get in touch <span aria-hidden="true">↗</span></a></div>
        <div className="intro-foot"><span>01 / PORTFOLIO</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-title"><div className="section-heading"><div><span className="section-index">01 / WORK</span><h2 id="work-title">Selected work<span className="title-period">.</span></h2></div><p>A few things I&apos;ve built with teams and in public. Every project links to the work itself.</p></div><TelyaStory /><div className="project-grid">{projects.filter(project => project.id !== "signet").map(project => <ProjectCard key={project.id} project={project} />)}</div><div className="extra-project"><span>ALSO BUILT</span><div><h3>Signet</h3><p>A proof of concept where an agent proposes a transaction and a Ledger owner approves it.</p></div><div className="extra-links"><a href="https://github.com/Alike001/signet" target="_blank" rel="noopener noreferrer">Code ↗</a><a href="https://youtu.be/ZVlNclt1jbs" target="_blank" rel="noopener noreferrer">Demo ↗</a></div></div></section>

      <section className="about-section" id="about"><span className="section-index">02 / ABOUT</span><div className="about-layout"><h2>A curious mind.<br />A practical builder<span className="title-period">.</span></h2><div><p>I&apos;m a Physics graduate of Lagos State University and a Web3Bridge blockchain engineering program graduate. I work across frontend interfaces and smart contracts, using React, Next.js, Solidity and Foundry.</p><p>I participate in hackathons, contribute to open source and look for opportunities to build useful software with thoughtful teams.</p><p className="about-location">Based in Ogun State, Nigeria.</p></div></div></section>

      <section className="proof-section" id="open-source"><div className="section-heading"><div><span className="section-index">03 / OPEN SOURCE</span><h2>Contributions<span className="title-period">.</span></h2></div><p>Small improvements matter. These pull requests were merged into Ethereum.org and Erigon.</p></div><div className="proof-list">{contributions.map(([name, work, href], index) => <a href={href} target="_blank" rel="noopener noreferrer" key={href}><span>0{index + 1}</span><strong>{name}</strong><span>{work}</span><span aria-hidden="true">↗</span></a>)}</div></section>

      <section className="writing-section" id="writing"><div className="section-heading"><div><span className="section-index">04 / WRITING</span><h2>Notes from the work<span className="title-period">.</span></h2></div><p>Short explanations of topics I&apos;ve been learning and building with.</p></div><div className="writing-list">{articles.map(article => <a href={article.href} target="_blank" rel="noopener noreferrer" key={article.href}><span>{article.tag}</span><strong>{article.title}</strong><span aria-hidden="true">↗</span></a>)}</div></section>

      <section className="contact-section" id="contact"><span className="section-index">05 / SAY HELLO</span><h2>Let&apos;s build something useful<span className="title-period">.</span></h2><a className="contact-button" href="mailto:hammedoye10@gmail.com">Email me <span aria-hidden="true">↗</span></a><div className="social-links"><a href="https://github.com/Alike001" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://x.com/IamAlikeX" target="_blank" rel="noopener noreferrer">X ↗</a><a href="https://www.linkedin.com/in/ali-hammed-9b5347255/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://t.me/IamAlikeX" target="_blank" rel="noopener noreferrer">Telegram ↗</a></div></section>
      <footer className="footer"><span>© {new Date().getFullYear()} Alike</span><a href="#top">Back to top ↑</a></footer>
    </main>
  </>;
}
