import Image from "next/image";
import Navbar from "../components/Navbar";
import { featuredProjects, moreProjects } from "../data/projects";

const articles = [
  {
    number: "01", topic: "Wallets / Standards",
    title: "Connecting wallets the right way: EIP-1193 and EIP-6963",
    href: "https://medium.com/@hammedoye10/connecting-wallets-the-right-way-understanding-eip-1193-and-eip-6963-3b588b1e48dc"
  },
  {
    number: "02", topic: "Ethereum / History",
    title: "The evolution of Ethereum: from Frontier to Serenity",
    href: "https://medium.com/@hammedoye10/the-evolution-of-ethereum-from-frontier-to-serenity-9bfdbf414c0e"
  },
  {
    number: "03", topic: "Web3 / Systems",
    title: "The internet of blockchains: understanding multichain",
    href: "https://medium.com/@hammedoye10/the-internet-of-blockchains-understanding-multichain-and-why-it-matters-for-web3-485e60a0d7fb"
  }
];

function SectionIntro({ index, label, title, description }) {
  return <div className="section-intro"><div className="section-index">{index} / {label}</div><div><h2>{title}</h2>{description && <p>{description}</p>}</div></div>;
}

function ProjectVisual({ project }) {
  if (project.image) return <div className={`project-visual project-visual-${project.number}`}><Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 800px) 100vw, 56vw" /></div>;
  return <div className="project-visual signet-visual" aria-label="Diagram of a transaction proposed by an agent and approved through Ledger"><div className="signet-brand">SIGNET<span> / 03</span></div><div className="signet-flow"><div><small>01 / PROPOSE</small><strong>Agent intent</strong><span>Transaction request</span></div><i aria-hidden="true">→</i><div><small>02 / REVIEW</small><strong>Policy check</strong><span>Human in the loop</span></div><i aria-hidden="true">→</i><div><small>03 / APPROVE</small><strong>Ledger device</strong><span>Owner signs</span></div></div><div className="signet-foot">Approval stays with the wallet owner <span>↗</span></div></div>;
}

function ProjectCard({ project }) {
  return <article className="featured-project">
    <ProjectVisual project={project} />
    <div className="project-content">
      <div className="project-heading"><span className="project-number">{project.number} / SELECTED WORK</span><span className="project-outcome">{project.outcome}</span></div>
      <p className="project-kind">{project.kind}</p><h3>{project.name}<span aria-hidden="true"> ↗</span></h3>
      <p className="project-description">{project.description}</p><p className="project-detail">{project.detail}</p>
      <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
      <div className="project-links"><a href={project.github} target="_blank" rel="noopener noreferrer">View code <span aria-hidden="true">↗</span></a><a href={project.live} target="_blank" rel="noopener noreferrer">{project.name === "Signet" ? "Watch demo" : "Visit project"} <span aria-hidden="true">↗</span></a></div>
    </div>
  </article>;
}

export default function Home() {
  return <>
    <Navbar />
    <main id="top">
      <section className="hero page-shell" aria-labelledby="hero-title">
        <div className="hero-copy"><div className="eyebrow"><span className="status-dot" /> LAGOS, NIGERIA · OPEN TO OPPORTUNITIES</div><h1 id="hero-title">Building useful things<br />for people and<br /><em>the open web.</em></h1><p className="hero-lede">I&apos;m <strong>Hammed Ali Oyeleye</strong> — Alike. A frontend and blockchain engineer working across interfaces, smart contracts, and practical Web3 tools.</p><div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <span aria-hidden="true">↗</span></a><a className="text-link" href="#about">A little about me <span aria-hidden="true">↘</span></a></div><div className="hero-bottom"><span>FRONTEND × BLOCKCHAIN</span><span>SCROLL TO EXPLORE ↓</span></div></div>
        <div className="hero-photo"><Image src="/images/alike-portrait.png" alt="Portrait of Hammed Ali Oyeleye, Alike" fill priority sizes="(max-width: 800px) 100vw, 40vw" /><div className="photo-sticker"><span>HELLO,</span><strong>I&apos;M ALIKE</strong><i aria-hidden="true">✳</i></div><div className="photo-caption">A FACE BEHIND THE CODE / 2026</div></div>
      </section>
      <div className="proof-band"><div className="page-shell proof-inner"><p>Learning in public.<br /><strong>Building with proof.</strong></p><div><b>01</b><span>Zcash Mini Hackathon<br />1st place · team</span></div><div><b>02</b><span>EAG HSK track<br />3rd place · team</span></div><div><b>03</b><span>Ledger Agent Stack<br />$100 USDC bounty</span></div></div></div>
      <section className="section page-shell work-section" id="work"><SectionIntro index="01" label="WORK" title="Selected work" description="Real builds, visible code, and what each project set out to solve." /><div className="featured-list">{featuredProjects.map((project) => <ProjectCard key={project.name} project={project} />)}</div><div className="more-work"><div className="more-work-heading"><h3>Also building</h3><p>More experiments from the same curiosity.</p></div><div className="more-work-grid">{moreProjects.map((project) => <article key={project.name} className="more-card">{project.image ? <div className="more-card-image"><Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 800px) 100vw, 42vw" /></div> : <div className="oyacheck-image"><span>OYA<span>CHECK</span></span><small>READ THE SIGNAL. KNOW THE RISK.</small></div>}<div className="more-card-body"><small>{project.kind}</small><h4>{project.name}</h4><p>{project.description}</p><div><a href={project.github} target="_blank" rel="noopener noreferrer">Code ↗</a>{project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">Visit ↗</a>}</div></div></article>)}</div></div></section>
      <section className="open-source-section"><div className="page-shell"><SectionIntro index="02" label="OPEN SOURCE" title="Contributing back" description="Small, reviewed changes to the tools and documentation people use." /><div className="contribution-list"><a href="https://github.com/ethereum/ethereum-org-website/pull/19742" target="_blank" rel="noopener noreferrer"><span>01 / ETHEREUM.ORG</span><strong>Documentation contribution</strong><i>MERGED ↗</i></a><a href="https://github.com/erigontech/erigon/pull/26084" target="_blank" rel="noopener noreferrer"><span>02 / ERIGON</span><strong>Open-source contribution</strong><i>MERGED ↗</i></a><a href="https://github.com/erigontech/erigon/pull/26083" target="_blank" rel="noopener noreferrer"><span>03 / ERIGON</span><strong>Open-source contribution</strong><i>MERGED ↗</i></a></div><a className="inline-link" href="https://github.com/Alike001" target="_blank" rel="noopener noreferrer">More on GitHub <span aria-hidden="true">↗</span></a></div></section>
      <section className="section about-section page-shell" id="about"><SectionIntro index="03" label="ABOUT" title="A curious builder" /><div className="about-grid"><div><p className="about-main">I care about the point where complicated technology becomes <em>clear, usable software.</em></p><p className="about-body">My path started with a Physics degree at Lagos State University and grew through frontend development. I completed Web3Bridge&apos;s 16-week blockchain engineering program, where I learned to build and test smart contracts. Today I work across interfaces and on-chain systems, participate in hackathons, write about what I learn, and contribute to open source.</p><p className="about-body">I&apos;m looking for engineering opportunities and thoughtful collaborators who want to ship useful work.</p><a className="inline-link" href="mailto:hammedoye10@gmail.com">Start a conversation <span aria-hidden="true">↗</span></a></div><div className="about-side"><div><small>EDUCATION</small><strong>BSc Physics</strong><span>Lagos State University</span></div><div><small>TRAINING</small><strong>Blockchain Engineering</strong><span>Web3Bridge · 16-week program completed</span></div><div><small>TOOLKIT</small><strong>Frontend &amp; smart contracts</strong><span>JavaScript · React · Next.js · Solidity · Foundry</span></div><div><small>BASE</small><strong>Lagos, Nigeria</strong><span>Working with people everywhere</span></div></div></div></section>
      <section className="writing-section" id="writing"><div className="page-shell"><SectionIntro index="04" label="WRITING" title="Notes from the work" description="Clear explanations of the systems I am learning and building with." /><div className="article-list">{articles.map((article) => <a key={article.number} href={article.href} target="_blank" rel="noopener noreferrer"><span>{article.number} / {article.topic}</span><strong>{article.title}</strong><i aria-hidden="true">↗</i></a>)}</div><a className="inline-link" href="https://medium.com/@hammedoye10" target="_blank" rel="noopener noreferrer">All writing on Medium <span aria-hidden="true">↗</span></a></div></section>
      <section className="contact-section" id="contact"><div className="page-shell"><div className="contact-top"><span>05 / WHAT&apos;S NEXT</span><span className="contact-available"><span className="status-dot" /> OPEN TO OPPORTUNITIES</span></div><h2>Have something<br /><em>worth building?</em></h2><p>I&apos;m open to frontend and blockchain engineering roles, open-source work, and good collaborations.</p><a className="contact-email" href="mailto:hammedoye10@gmail.com">hammedoye10@gmail.com <span aria-hidden="true">↗</span></a><div className="contact-socials"><a href="https://github.com/Alike001" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://x.com/IamAlikeX" target="_blank" rel="noopener noreferrer">X ↗</a><a href="https://www.linkedin.com/in/ali-hammed-9b5347255/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://t.me/IamAlikeX" target="_blank" rel="noopener noreferrer">Telegram ↗</a></div></div></section>
    </main>
    <footer className="site-footer"><div className="page-shell"><span>© {new Date().getFullYear()} ALIKE · HAMMED ALI OYELEYE</span><a href="#top">BACK TO TOP ↑</a><span>BUILT IN LAGOS, NIGERIA</span></div></footer>
  </>;
}
