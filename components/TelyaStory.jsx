"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const steps = [
  {
    id: "say",
    label: "Say it",
    title: "A payment starts with a sentence.",
    body: "Type or say who to pay. Telya finds the person and route, and asks when the request is unclear. The owner approves before anything moves.",
    image: "/images/telya-home.jpg",
    alt: "Actual Telya Testnet home screen showing balances, people and a payment prompt",
    caption: "01 / REAL TESTNET APP SCREEN"
  },
  {
    id: "delivered",
    label: "Verify it",
    title: "Delivered means checked.",
    body: "After approval, the receipt checks the recipient, exact amount and network finality. The screenshot shows a 1 USDC Stellar Testnet payment to @webghost.",
    image: "/images/telya-delivered.jpg",
    alt: "Actual Telya Testnet receipt showing one USDC delivered to webghost",
    caption: "02 / VERIFIED TESTNET RECEIPT"
  },
  {
    id: "agent",
    label: "Limit it",
    title: "An agent gets a limit, not a wallet.",
    body: "Agent Pass sets an amount and end date on a Stellar smart account. Here the network refused 0.45 USDC because only 0.4 remained. Nothing moved.",
    image: "/images/telya-agent-refused.jpg",
    alt: "Actual Telya Agent Pass screen showing Stellar refusing an over-limit testnet payment",
    caption: "03 / ON-CHAIN LIMIT REFUSAL"
  }
];

export default function TelyaStory() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setReduced(media.matches); if (media.matches) setPlaying(false); };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!playing || reduced) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((value) => (value + 1) % steps.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [playing, reduced]);
  const step = steps[active];
  return <section className="telya-feature shell" aria-labelledby="telya-title">
    <div className="project-rule"><span>01 / FEATURED PROJECT</span><span>TEAM BRAVO · STELLAR BUILDATHON 2026</span></div>
    <div className="telya-heading" data-reveal><div><p className="project-overline">STELLAR + BASE / PUBLIC TESTNETS</p><h3 id="telya-title">Telya<span className="title-arrow" aria-hidden="true">↗</span></h3></div><p>Send digital dollars by speaking or typing. Approve with a passkey. Give an AI agent an allowance instead of your wallet.</p></div>
    <a className="telya-film" href="https://youtu.be/3VpPL_NQNsc" target="_blank" rel="noopener noreferrer">WATCH THE THREE-MINUTE FILM <span aria-hidden="true">↗</span></a>
    <div className="telya-stage" data-reveal>
      <div className="story-controls">
        <div className="story-label"><span>INTERACTIVE WALKTHROUGH</span><span>NO PAYMENT IS MADE HERE</span></div>
        <div className="story-steps" aria-label="Telya project states">{steps.map((item, index) => <button type="button" key={item.id} aria-pressed={active === index} className={`story-step ${active === index ? "is-active" : ""} ${playing && active === index ? "is-playing" : ""}`} onClick={() => { setActive(index); setPlaying(false); }}><span className="story-step-num">0{index + 1}</span><span>{item.label}</span><span className="story-step-arrow" aria-hidden="true">↗</span></button>)}</div>
        <div className="story-copy" aria-live="polite"><h4>{step.title}</h4><p>{step.body}</p></div>
        <div className="story-bottom"><button type="button" className="story-play" onClick={() => setPlaying((value) => !value)} disabled={reduced} aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}>{playing ? "Ⅱ  PAUSE TOUR" : "▷  PLAY TOUR"}</button><span>{String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}</span></div>
      </div>
      <div className="story-media"><div className="story-image" key={step.id}><Image src={step.image} alt={step.alt} fill sizes="(max-width: 880px) 100vw, 60vw" /></div><div className="story-caption"><span>{step.caption}</span><span>SCREENSHOT FROM THE PROJECT REPOSITORY</span></div></div>
    </div>
    <div className="telya-links"><div><span className="telya-status">TESTNET PROJECT</span><p>Stellar-to-Stellar, Base-to-Stellar and Base-to-Base routes are documented as working. Stellar-to-Base is not yet available.</p></div><div className="telya-link-list"><a href="https://telya.vercel.app/app" target="_blank" rel="noopener noreferrer">Try the demo <span>↗</span></a><a href="https://github.com/Alike001/telya" target="_blank" rel="noopener noreferrer">Explore the code <span>↗</span></a><a href="https://stellar.expert/explorer/testnet/tx/77fe275b5e2f5ef9ed7f122d9b9e9c22c6dc091dd1068a9de202ecf89bd0d55b" target="_blank" rel="noopener noreferrer">View testnet proof <span>↗</span></a></div></div>
  </section>;
}
