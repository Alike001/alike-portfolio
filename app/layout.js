import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://iamalikex.tech"),
  alternates: { canonical: "/" },
  title: "Alike — Frontend & Blockchain Engineer",
  description: "Hammed Ali Oyeleye is a frontend and blockchain engineer based in Ogun State, Nigeria. Explore Telya, Zecceipt, ReserveRail, Signet, open-source work and writing.",
  openGraph: {
    title: "Alike — Frontend & Blockchain Engineer",
    description: "Real interfaces, smart contract work, public testnet evidence and open-source contributions by Hammed Ali Oyeleye.",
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
