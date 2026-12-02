import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://iamalikex.tech"),
  alternates: { canonical: "/" },
  title: "Alike — Frontend & Blockchain Engineer",
  description: "Hammed Ali Oyeleye is a frontend and blockchain engineer in Lagos, building clear interfaces, smart contracts, and practical Web3 tools.",
  openGraph: {
    title: "Alike — Frontend & Blockchain Engineer",
    description: "Portfolio of Hammed Ali Oyeleye. Frontend, blockchain engineering, hackathon projects, writing and open-source work.",
    url: "https://iamalikex.tech/",
    siteName: "Alike",
    type: "website",
    locale: "en_NG",
    images: [{ url: "/images/alike-portrait.png", width: 1254, height: 1254, alt: "Portrait of Alike" }]
  },
  twitter: { card: "summary", creator: "@IamAlikeX", images: ["/images/alike-portrait.png"] }
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
