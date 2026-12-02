"use client";

import Image from "next/image";
import { useState } from "react";

const steps = [
  { label: "Ask", image: "/images/telya-home.jpg", alt: "Telya Testnet home screen with a payment prompt", caption: "Type or say a payment request." },
  { label: "Verify", image: "/images/telya-delivered.jpg", alt: "Telya Testnet receipt confirming a one USDC payment", caption: "Check the recipient, amount and receipt." },
  { label: "Limit", image: "/images/telya-agent-refused.jpg", alt: "Telya Agent Pass screen showing a rejected payment above its on-chain limit", caption: "See an on-chain allowance stop an over-limit request." }
];

export default function TelyaStory() {
  const [active, setActive] = useState(0);
  const step = steps[active];
  return <article className="featured-project" aria-labelledby="telya-title">
    <div className="featured-copy">
      <p className="project-label"><span className="label-mark" /> Featured project <span className="label-dot">·</span> Team Bravo</p>
      <h3 id="telya-title">Telya<span className="title-period">.</span></h3>
      <p className="featured-lead">Digital dollar payments, made easier to understand.</p>
      <p className="featured-detail">A testnet app for sending USDC by voice or text, approving with a passkey, and setting on-chain limits for an AI agent. Built with a team for Stellar Buildathon 2026.</p>
      <div className="project-links"><a href="https://telya.vercel.app/app" target="_blank" rel="noopener noreferrer">Live demo ↗</a><a href="https://github.com/Alike001/telya" target="_blank" rel="noopener noreferrer">Source code ↗</a><a href="https://youtu.be/3VpPL_NQNsc" target="_blank" rel="noopener noreferrer">Watch demo ↗</a></div>
      <p className="project-disclaimer">Public testnets only. No real funds move in this walkthrough.</p>
    </div>
    <div className="featured-visual">
      <div className="featured-screen" key={step.image}><Image src={step.image} alt={step.alt} fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
      <div className="feature-controls"><div className="feature-tabs" aria-label="Telya screens">{steps.map((item, index) => <button type="button" key={item.label} className={active === index ? "is-active" : ""} aria-pressed={active === index} onClick={() => setActive(index)}><span>0{index + 1}</span> {item.label}</button>)}</div><p aria-live="polite">{step.caption}</p></div>
    </div>
  </article>;
}
