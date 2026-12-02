export const projects = [
  {
    id: "zecceipt",
    number: "02",
    title: "Zecceipt",
    field: "PAYMENT VERIFICATION / ZCASH",
    context: "Team project · Zcash Mini Hackathon",
    result: "1st place · team",
    summary: "A merchant can check a transparent Zcash Testnet payment and its confirmations, then share a verified receipt instead of a transaction hash alone.",
    question: "How does a merchant know a payment really arrived?",
    evidence: "A real verified Testnet receipt from the project.",
    image: "/images/zecceipt-receipt.png",
    alt: "Zecceipt verified receipt for a confirmed Zcash Testnet payment",
    stack: "Next.js / Zcash RPC / PostgreSQL",
    source: "https://github.com/Alike001/zecceipt",
    demo: "https://zecceipt.vercel.app/"
  },
  {
    id: "reserverail",
    number: "03",
    title: "ReserveRail",
    field: "STABLECOIN PILOT / HSK CHAIN",
    context: "Team project · EAG HSK track",
    result: "3rd place · team",
    summary: "A testnet pilot for reserve-backed issuance and redemption, with a public way to inspect the on-chain state. It is not a mainnet financial product.",
    question: "Can issuance and redemption be inspected instead of taken on faith?",
    evidence: "Public pilot and source code; mainnet deployment is not claimed.",
    image: "/images/reserverail-screen.png",
    alt: "ReserveRail public pilot landing page describing its issuance and redemption flow",
    stack: "Solidity / Foundry / HSK Chain",
    source: "https://github.com/Alike001/reserverail-hsk",
    demo: "https://alike001.github.io/reserverail-hsk/"
  },
  {
    id: "signet",
    number: "04",
    title: "Signet",
    field: "HUMAN APPROVAL / LEDGER",
    context: "Proof of concept",
    result: "Sepolia testnet",
    summary: "An agent can propose an Ethereum transaction, but a Ledger hardware wallet keeps the owner in the authorization path.",
    question: "What should an agent be allowed to propose without taking control?",
    evidence: "Open code and a recorded demo of the approval flow.",
    stack: "Node.js / MCP / Ledger SDK",
    source: "https://github.com/Alike001/signet",
    demo: "https://youtu.be/ZVlNclt1jbs"
  }
];

export const articles = [
  { number: "01", tag: "WALLET STANDARDS", title: "Connecting wallets the right way: EIP-1193 and EIP-6963", href: "https://medium.com/@hammedoye10/connecting-wallets-the-right-way-understanding-eip-1193-and-eip-6963-3b588b1e48dc" },
  { number: "02", tag: "ETHEREUM", title: "The evolution of Ethereum: from Frontier to Serenity", href: "https://medium.com/@hammedoye10/the-evolution-of-ethereum-from-frontier-to-serenity-9bfdbf414c0e" },
  { number: "03", tag: "WEB3 SYSTEMS", title: "The internet of blockchains: understanding multichain", href: "https://medium.com/@hammedoye10/the-internet-of-blockchains-understanding-multichain-and-why-it-matters-for-web3-485e60a0d7fb" }
];
