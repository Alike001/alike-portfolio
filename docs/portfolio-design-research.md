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
- The photo is delivered as `/home/ali/Desktop/Alike-GitHub-Profile-Photo.jpg` (500×500, under 1 MB), with a high-resolution PNG alongside it. The owner has since updated the GitHub account avatar in settings.

## Third pass — simplify for faster reading (2 December 2026)

The owner asked for a simpler, easier portfolio and corrected his current location to Ogun State, Nigeria. The older dark-gallery pass used oversized type, three separate proof numbers and long project chapters. It made the work feel dramatic but required too much scanning.

### Research and reference lock

- [Mobbin's public personal-website collection](https://mobbin.com/explore/sites/categories/website-personal) surfaces portfolio, minimal and black-and-white examples. Individual screens require a Mobbin sign-in, so only the public category and tags informed this pass.
- [Minimalissimo](https://minimalissimo.com), Refero style `cf246cae-34d9-42e3-8686-5f07fe68322a`: light canvas, regular grotesk and generous whitespace let real imagery carry interest.
- [LocalCan](https://localcan.com), Refero style `2061b03f-4d5e-4805-93c0-b40f9d2d7456`: a developer-facing page uses real interface images and short technical labels to make complex work approachable.
- [Josh Comeau's portfolio guide](https://storage.googleapis.com/joshwcomeau/building-an-effective-dev-portfolio.pdf): place an introduction, selected projects and a contact method on the homepage.
- The GitHub profile screenshots supplied by the owner reinforce a direct identity, concise roles, visible project links and an easy way to connect.

**Leading direction:** an editorial personal page on an off-white canvas, with dark green used for actions and the actual project screens providing most of the color. Use the portrait once in the opening, plain language, and narrow text measures. Preserve the three-state Telya viewer because it shows actual behavior. Keep motion tied to an entered project, selected Telya state or hovered action. Do not reuse Minimalissimo's composition or LocalCan's visual identity; borrow their content clarity.

**Content hierarchy:** identity and contact, Telya, three short project rows, background, three merged upstream PRs, writing and contact. Remove the numerical proof banner, giant decorative counts and repeated case-study framing. Label team work and testnet limits accurately. Location means current residence, so use Ogun State; Lagos State University remains the education fact.

## Fourth pass — owner-directed personal layout (2 December 2026)

The owner rejected the third pass as too large and formal, and supplied a screenshot of a simpler personal site: a centered content column, compact capsule navigation, small avatar, direct name and role, generous whitespace, and one clear contact action. This is the decisive reference for the current design.

**Adapted principles:** a narrow framed page, a small circular portrait, a plain role headline, short introductory copy, compact navigation, and restrained color. The user's own portrait and name, red accent from the portrait, factual project screens, and Telya's three selectable testnet states make the page specific to Alike. The reference site's exact type, avatar, icon navigation and hero composition were not copied.

**Information order:** role and contact first; Telya as the main interactive project; two team hackathon projects in a small image grid; Signet as a clearly marked proof of concept; background and current location; verified upstream contributions; selected writing; contact. The GitHub account bio and profile README now omit Ogun State because the separate location field already displays it. The portfolio mentions Ogun State once in the About section.

**Motion:** selecting a Telya state changes a real screen with a short transition; buttons and cards respond to hover. The page has no automatic scrolling, looping slideshow or scroll-triggered content hiding. Reduced-motion settings remove the screen transition and hover motion.
