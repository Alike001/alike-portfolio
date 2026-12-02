# Portfolio redesign direction — 2 December 2026

## Audience and goal

This site should help a hiring manager or collaborator see Alike as a frontend and blockchain engineer, inspect real work quickly, understand what was built and in what context, and contact him without searching. The user confirmed that he completed Web3Bridge's 16-week blockchain engineering program, earned a Physics degree from Lagos State University, participates in hackathons, contributes to open source, and is looking for opportunities.

## Evidence checked

- Live site: https://iamalikex.tech/ — name and typography are clear, but the current section order puts About, Journey and Skills before projects. Project cards are primarily text, and article cards link to the Medium home instead of individual pieces.
- GitHub profile and project repositories: https://github.com/Alike001, https://github.com/Alike001/zecceipt, https://github.com/Alike001/reserverail-hsk, https://github.com/Alike001/signet, https://github.com/Alike001/telya. Project descriptions distinguish team work, testnet prototypes, and Signet's Ledger bounty.
- GitHub's portfolio guidance recommends a short bio, best projects, useful repository details, and working links: https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume
- Nielsen Norman Group's portfolio research favors scannable case studies that explain context, process, visuals and outcomes: https://www.nngroup.com/articles/ux-design-portfolios/
- Refero styles inspected: Dylan Brouwer (`4002933e-e3a1-4cf6-81f3-811e07386cb6`), Firecrawl (`65cb9c89-e617-4393-b0e0-e473c907b4d0`), Sourcegraph (`243e5bba-b6bc-483d-9a0b-6413968ba15c`), and Josephmark (`8325ac5f-c044-4b27-98fb-b16b09a75a00`).

## Chosen concept

**A technical editorial portfolio with a human face.** Use a cool pale workbench canvas, large compact type, exposed rules and numbered work, and a dark navy proof section. The new portrait adds a recognizable maroon signal that can be used sparingly in links and small highlights. Real screenshots from the user's public projects provide the strongest color and evidence.

### Reference lock

- **Primary: Firecrawl.** Preserve the light technical workbench, tiny mono markings, almost invisible ruled panels, and the alternation between spacious introductions and dense proof.
- **Secondary: Dylan Brouwer.** Borrow exposed grid alignment, oversized straightforward headline, compact metadata and numbered work. Do not copy its orange palette or massive footer lettering.
- **Secondary: Sourcegraph.** Use a dark technical proof chapter with real interfaces and precise evidence. Do not reuse its coral token or decorative perspective grid.
- **Media role: Josephmark.** Let project imagery carry the work section rather than filling equal cards with generic text. Do not copy its black studio identity.

### Decision ledger

| Decision | Source | Role in this site |
| --- | --- | --- |
| Lead with role, face and work | User's career goal, current-site audit, GitHub profile guidance | Give an immediate answer to who Alike is and what he builds |
| Work follows hero | Current-site audit, NN/g scannability | Show proof before biography and long skill inventory |
| Real project screenshots | Refero media guidance and public project demos | Allow visitors to judge actual interfaces and outcomes |
| Team/testnet/bounty labels | Project repositories and user correction | Keep every achievement truthful and understandable |
| Direct article URLs | Public Medium profile | Make writing cards open the promised article |
| Maroon signal from portrait | User's own image | Make the identity recognizable without copying a reference palette |

## Information architecture

1. **Hero:** Alike's name, frontend and blockchain engineering role, one concrete sentence, availability, portrait, work and contact actions.
2. **Selected work:** Three large project stories — Zecceipt, ReserveRail, Signet — with factual status and direct code/demo links. Telya and OyaCheck follow as additional work.
3. **Open source:** Direct links to merged Ethereum.org and Erigon pull requests.
4. **About and toolkit:** Physics degree, completed Web3Bridge study, focus areas, short tool list.
5. **Writing:** Three real Medium posts with direct URLs.
6. **Contact:** Email and recognizable cross-platform Alike links.

## Implementation rules

- Prioritize legible content and real work over animation. Use only restrained hover motion and respect reduced-motion settings.
- Every project should state team or independent context and testnet/pilot limitations where applicable. Do not invent personal role or production usage.
- Use accessible semantic headings, visible focus, descriptive image alt text, mobile navigation and responsive image sizes.
- Use the generated portrait on the site and in the GitHub profile README. GitHub's account avatar still needs website upload because the available API does not provide an avatar update operation.
