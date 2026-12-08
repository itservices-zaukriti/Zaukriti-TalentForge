# Zaukriti Design System

The shared source is in `design-system/`. Import `tokens.css` and `components.css`, then apply `className="zds"` to the product shell. Set `data-theme="dark"` for dark surfaces. The tokens cover typography, semantic colors, focus, borders, spacing and control sizes. Use HTML `lang` and `dir` at the appropriate scope and `dir="auto"` for user-entered text. The layout uses logical properties and the system font fallback so the application can supply script-specific fonts.

The React components cover labeled fields and hints, result states, status indicators, scrollable semantic tables, review timelines, explicit confirmation dialogs, conversation composition, and validated selection of documents, OCR images, voice and video files. Input controls pass typed values or files to their host application. Keep role and tenant authorization, upload validation and storage, OCR, speech and video processing, and audit records in the approved product services.

## Preview on synthetic data

Run `npm run build:design-preview` followed by `npm run test:e2e`. Open `/design-system-preview` using `node scripts/serve-export.cjs` for an interactive preview. The preview covers two roles in each of YuFern, VuHalo, PhalaVista, GaaLume and Zaukriti OS and demonstrates a contributor-to-reviewer transition. The production export excludes the preview route. GitHub Actions and local Playwright use the same test suite.

## Public site motion

Lenis smooths wheel scrolling only on eligible desktop devices. GSAP ScrollTrigger provides parallax and scroll-bound visual changes, using its ticker to advance Lenis and listening for Lenis updates. The horizontal product reel uses browser scroll snap and standard buttons. Touch layouts show a vertical sequence. The motion scripts load on demand and are skipped or torn down under reduced-motion and reduced-data preferences. Product details, text and links are rendered as HTML. The particle field uses decorative CSS elements and the same GSAP timeline.

The storyboard cards reuse the existing Zaukriti artwork and approved scene descriptions. Product maturity descriptions and the supplied logo remain in the published site.

## Integration and library decisions

| Integration | Use in this release |
| --- | --- |
| [Figma MCP](https://developers.figma.com/docs/figma-mcp-server/) | Existing official remote connection verified with the signed-in account. Code is the component source. A Figma library can mirror the tokens when its destination is identified. |
| [shadcn MCP](https://ui.shadcn.com/docs/mcp) | Existing registry connection reused for evaluation. The website uses React and CSS without Tailwind, so no registry components are installed. |
| [Forge UI MCP](https://www.forgeui.org/docs/mcp) | Existing official read-only HTTP entry. Its admin patterns can inform future verified product integrations. |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Official Microsoft package configured for an isolated, headless browser. Repeatable checks run through [Playwright Test](https://playwright.dev/docs/intro). |
| [Animate UI](https://animate-ui.com/) | React animation primitives overlap with the current motion and component work. |
| [Origin UI](https://github.com/shadcn/originui) and [coss ui](https://coss.com/ui) | Useful form and data interface references. Their Tailwind registry is deferred to hosts that already use Tailwind. |
| [daisyUI](https://daisyui.com/docs/install/) | Tailwind plugin with a separate theming system. Shared CSS tokens let the product hosts retain their existing style stacks. |
| [Vengeance UI](https://www.vengenceui.com/) | Evaluated its animated React catalogue. Original Zaukriti storyboard components cover the needed interactions. |
| [Lenis](https://github.com/darkroomengineering/lenis) and [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | Selected for desktop wheel smoothing and the shared scroll timeline. |
| [Motion for React](https://motion.dev/docs/react-use-reduced-motion), [Anime.js](https://animejs.com/documentation/getting-started/using-with-react) | Evaluated their reduced-motion and React integration patterns. GSAP covers the website animation scope. |
| [tsParticles](https://particles.js.org/) | Full particle engine evaluated. The website uses 28 decorative HTML points with reduced-motion support. |

## Product routes

The public website serves /yufern, /vuhalo, /phalavista, /gaalume and /os on zaukriti.ai. The previous /zaukriti-os URL stays available and points search engines to /os. An authenticated workspace requires its own approved application deployment, session boundary and verified API contract.

## Adoption

Confirm each production frontend and its target release branch. Integrate the tokens into the host's current styling and adapt the primitives to its existing localization, authentication, permissions and service APIs. Verify with synthetic workflow fixtures and the domain's approved test environment before releasing to users.
