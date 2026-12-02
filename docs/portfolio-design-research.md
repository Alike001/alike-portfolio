# Portfolio direction, second pass — 2 December 2026

## Why the first redesign needed another pass

The previous light, cream and serif treatment made the site readable but too familiar. Every main project used the same split card; Telya was reduced to a short secondary card despite being the most substantial recent build. The top of the page did not reveal Alike's visual identity strongly enough. An unwanted secondary project is removed, and Signet is described by its approval flow. The GitHub account avatar also belongs in the account photo field, not inside the profile README.

## Sources inspected

- User screenshots of [Alike's GitHub profile](https://github.com/Alike001) and a friend's profile: the friend's account photo, concise role, experience summary and clear connection paths are useful; its broken stats images and empty streak claims should not be copied.
- [Telya repository](https://github.com/Alike001/telya): Team Bravo build for Stellar Buildathon 2026. The public demo runs on Stellar Testnet and Base Sepolia; no real money moves. Text or voice payment requests, passkey approval, verified receipts, cross-chain routes and an Agent Pass with an on-chain limit are documented. The README distinguishes proved routes from unfinished ones and links to testnet transactions.
- [Büro / Burocratik](https://burocratik.com), Refero style `51ac689d-896e-4318-8e15-6bf8e8e58750`: stark layout, cinematic proof imagery, large regular grotesk, asymmetric composition, very little card chrome.
- [Channel Studio](https://channel.studio), Refero style `18a6de39-5549-40f5-87bd-c247e6ff5426`: black gallery, silver type, compact factual captions, large media panels, color mainly inside projects.
- [Swash](https://swashmotion.com), Refero style `51476eb9-9095-44e3-9d8c-4daed53724c8`: animation tied to a working preview or control rather than constant decorative movement.
- [Ripple case study screen](https://ripple.com/customer-case-study/moneymatch/) via Refero: a specific goal, product demonstration and concrete outcomes are easier to scan than a list of technologies.
- [Nielsen Norman Group portfolio guidance](https://www.nngroup.com/articles/ux-design-portfolios/): show context, process, visuals and outcomes in scannable case studies.
- [web.dev motion accessibility](https://web.dev/learn/accessibility/motion): allow user control, respect reduced-motion settings and avoid unnecessary loops.

## Reference lock

**Primary: Channel Studio's dark exhibition.** Preserve a near-black continuous canvas, silver regular grotesk type, project names as the rare warm accent, actual large media and restrained typographic navigation. The page should feel like a gallery of working systems, not a stack of feature cards.

**Borrow from Büro:** purposeful asymmetry, near-full-width screenshots, thin factual captions, and numbered proof rows with meaningful quantities only. Keep Telya's own green inside its screenshots and walkthrough, not as a global theme.

**Borrow from Swash:** one interactive demonstration whose motion follows user action. Do not borrow its green brand system or orbit artwork.

**Do not repeat:** cream/serif headline plus one italic word, identical split cards, decorative gradient glows, arbitrary statistics, fake terminal decoration, or auto-playing animation that competes with content.

## New content order

1. **Identity opening:** large ALIKE wordmark, real portrait, direct role and availability. A clear work action.
2. **Telya lead story:** explain the problem in one sentence; let visitors step through three real product states (home, delivered receipt, on-chain Agent Pass refusal). Label every state as testnet and link to source, live demo and a verified transaction. A guided viewer changes real screenshots; it does not initiate a payment.
3. **Other selected work:** Zecceipt (verified Zcash Testnet receipt, team first place), ReserveRail (HSK testnet pilot, team third place), Signet (human Ledger approval path, no award language). Each gets its own layout and a direct repository or demo link.
4. **Open source:** link three merged pull requests by their actual titles.
5. **About, writing and contact:** completed Web3Bridge training, Physics degree, skills in context, direct Medium articles, clear availability and email.

## Motion contract

- Opening letters and portrait reveal once, under one second, to establish hierarchy.
- A thin progress indicator follows the actual page scroll. Media enters when first visible; it is readable with JavaScript disabled.
- Telya's viewer changes screen and explanatory copy when a visitor selects a state. A play/pause control can advance the viewer; it never performs a transaction. Transition duration stays under 500 ms.
- Signet's approval path draws when visible, reinforcing the human authorization sequence.
- All nonessential motion stops under `prefers-reduced-motion: reduce`; controls remain operable and content stays visible.

## Accuracy rules

- Say team-built for Telya, Zecceipt and ReserveRail; do not invent Alike's exact individual role or product usage numbers.
- Never call testnet money real money. Link the public Telya transaction only as testnet proof.
- Signet remains a project and is described by its function without an award claim.
- The photo is delivered as `/home/ali/Desktop/Alike-GitHub-Profile-Photo.jpg` (500×500, under 1 MB), with a high-resolution PNG alongside it. GitHub's account photo still requires a signed-in settings upload; the available browser redirects to sign-in.
