export const featuredProjects = [
  {
    number: "01", name: "Zecceipt", kind: "Zcash · Payment verification",
    outcome: "1st place · Zcash Mini Hackathon",
    description: "A team-built merchant workflow that checks transparent Zcash Testnet payments and confirmations, then turns them into shareable receipts.",
    detail: "The challenge: make a blockchain payment legible to the person waiting to be paid.",
    stack: ["Next.js", "Zcash RPC", "PostgreSQL"],
    image: "/images/zecceipt-receipt.png",
    imageAlt: "A verified Zecceipt receipt showing a confirmed Zcash Testnet payment",
    github: "https://github.com/Alike001/zecceipt", live: "https://zecceipt.vercel.app/"
  },
  {
    number: "02", name: "ReserveRail", kind: "HSK · Stablecoin infrastructure",
    outcome: "3rd place · EAG HSK track",
    description: "A team-built testnet pilot for reserve-backed issuance, redemption, and on-chain inspection on HSK Chain.",
    detail: "Designed as a low-value pilot. A mainnet deployment is not claimed.",
    stack: ["Solidity", "Foundry", "HSK Chain"],
    image: "/images/reserverail-screen.png",
    imageAlt: "ReserveRail landing page describing its reserve-backed stablecoin pilot",
    github: "https://github.com/Alike001/reserverail-hsk", live: "https://alike001.github.io/reserverail-hsk/"
  },
  {
    number: "03", name: "Signet", kind: "Ledger · Agent tooling",
    outcome: "$100 USDC · Ledger Agent Stack bounty",
    description: "A proof of concept that keeps a Ledger hardware wallet in the approval path when an AI agent proposes a transaction.",
    detail: "The agent can suggest the action; the wallet owner still approves it.",
    stack: ["Node.js", "MCP", "Ledger SDK"],
    github: "https://github.com/Alike001/signet", live: "https://youtu.be/ZVlNclt1jbs"
  }
];

export const moreProjects = [
  {
    name: "Telya", kind: "Payments · Developer tools",
    description: "A team-built public testnet demo for requesting and delivering USDC payments. No real money moves.",
    image: "/images/telya-app.jpg", imageAlt: "Telya app dashboard showing payment requests and activity",
    github: "https://github.com/Alike001/telya", live: "https://telya.vercel.app/"
  },
  {
    name: "OyaCheck", kind: "Security · Celo",
    description: "A link and message safety checker that explains phishing signs in English and Nigerian Pidgin.",
    github: "https://github.com/Alike001/oyacheck"
  }
];
