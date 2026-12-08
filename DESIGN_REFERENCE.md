# Design Reference — `https://www.bigdirty.agency/`

> **Inspection Status:** Live-inspected via headless browser at desktop (`1440×900`) and mobile (`390×844`) viewports.

---

## 1. Observed Section Sequence (Desktop Left-to-Right / Mobile Top-to-Bottom)

1. **Fixed Navigation Rail / Top Bar (`.sidebar-wrapper`)**
   - Desktop: `62px` wide fixed left dark bar (`#1C1C1C`) with top orange heart emblem, vertical rotated orange uppercase anchor link, and bottom 3-line hamburger trigger.
   - Mobile: `40px` tall fixed top bar with heart icon (left) and hamburger menu (right); vertical rotated link hidden.
   - Slide-over navigation drawer (`720px` wide on desktop, full `390px` width on mobile) with large condensed uppercase links, brush-stroke underline wipe on hover, custom illustration at bottom, and dynamic copyright year.

2. **Welcome / Hero (`#welcome` — `660px` desktop width)**
   - Warm cream (`#F9F3E8`) canvas.
   - Top-left stacked wordmark + original monochrome ink/etching emblem with burnt-orange accents.
   - Large condensed uppercase `h1` headline (`5` crisp stacked lines, tight leading).
   - Overlapping two-tone CTA card straddling into Section 2: top burnt-orange (`#DE6D3E`) positioning block + bottom charcoal (`#1C1C1C`) interactive CTA with rotating heart icon.

3. **Editorial Visual Panel (`#cover` — `520px` desktop width, hidden on mobile)**
   - Full-height editorial portrait/visual frame (`900px` tall on desktop) overlapped on its bottom-left corner by the Welcome two-tone CTA card.

4. **Capabilities / What I Build (`#what-i-build` — `850px` desktop width)**
   - Burnt-orange (`#DE6D3E`) panel with scalloped/notched cream inset border frame (`border-corner` cutouts) and top-centered handwritten script `.card-title` badge straddling the border.
   - Bold condensed uppercase `h3` statement, concise editorial paragraphs, and dark button with left-to-right wipe hover and rotating heart icon.

5. **Approach & Workflow (`#how-i-build` — `1040px` desktop width, seamlessly joined with `#process`)**
   - Warm cream (`#F9F3E8`) panel with left-side inset border (`no-right` seamless join into dark `#process` panel), top script `.card-title`, two editorial sub-blocks, original monochrome etching spot illustrations, and action button.

6. **Step-by-Step Process (`#process` — `2040px` desktop width)**
   - Charcoal black (`#1C1C1C`) panel (`no-left` seamless join from `#how-i-build`) with top script `.card-title`.
   - Horizontal timeline rule with equal `300px` step columns on desktop (`01`..`04`), converting to vertical stack with pill/oval step number badges (`43×28px`) on mobile.
   - Ends with a sitting spot illustration + cream/tan CTA button (`#F9F3E8` fill, `#FFFFFF` hover wipe).

7. **Education & Credentials / Dual-Column Panel (`#education` — `1040px` desktop width)**
   - Burnt-orange (`#DE6D3E`) panel with scalloped inset border, top script `.card-title`, clean 2-column CSS Grid on desktop (collapsing to 1 column on mobile), bold condensed figures/institutions, and concise footer CTA.

8. **Featured Projects (`#projects` — `1300px` desktop width)**
   - Mustard yellow (`#DFAC45`) panel with scalloped inset border and top script `.card-title`.
   - Side-by-side large case-study project cards on desktop (stacked vertically on mobile) with teal (`#47BEAE`) custom cursor/highlight accent, `"View Project"` + rotating heart icon.

9. **About / Beyond Technology (`#about` — `1040px` desktop width)** *(only rendered when published in Admin)*
   - Layered editorial visual backdrop behind a centered dark charcoal box (`#1C1C1C`) with burnt-orange condensed heading (`#DE6D3E`) and cream body copy.

10. **Hackathons & Leadership (`#hackathons` — `1040px` desktop width)**
    - Warm cream (`#F9F3E8`) panel with scalloped orange border, top script `.card-title`, burnt-orange condensed heading, editorial narrative & event highlights, and original ink spot illustration.

11. **Technical Skills & Certificates (`#skills-certificates` — `2040px` desktop width)**
    - Burnt-orange (`#DE6D3E`) panel with scalloped inset border, horizontal columns on desktop (vertical numbered/categorized blocks on mobile), and prominent Drive CTA footer.

12. **Contact (`#contact` — `1040px` desktop width)**
    - Charcoal black (`#1C1C1C`) panel with top script `.card-title`, mustard yellow (`#DFAC45`) condensed heading, direct email (`mailto:`), phone (`tel:`), GitHub, LinkedIn, and Resume download action.

13. **Footer (`#footer` — `500px` desktop width)**
    - Warm cream (`#F9F3E8`) closing panel with signature oval emblem, `"Where to find me online"` links, positioning summary, navigation links, and dynamic copyright year.

---

## 2. Color System (Sampled from Live Render + CSS Tokens)

| Token | HEX | Usage |
| :--- | :--- | :--- |
| `--color-black` | `#1C1C1C` | Left sidebar, Process panel, Contact panel, primary buttons, dark typography |
| `--color-black-hover` | `#2F2F2F` | Button `::before` left-to-right hover wipe fill |
| `--color-tan` | `#F9F3E8` | Welcome, Approach, Hackathons, Footer backgrounds; body copy on dark surfaces |
| `--color-orange` | `#DE6D3E` | Capabilities, Education, Skills/Certificates panels; CTA top card; heart accents & borders |
| `--color-yellow` | `#DFAC45` | Featured Projects panel background; Contact heading accent |
| `--color-teal` | `#47BEAE` | Project card hover / cursor highlight accent |
| `--color-white` | `#FFFFFF` | Tan button `::before` hover wipe fill |

---

## 3. Typography Mapping

- **Display Condensed (`h1`, `h3`, `h4`, nav links, sidebar rail, big numbers):** `Barlow Condensed` (700/800, uppercase, tight `0.94`–`1.02` line-height) — matches the tall, punchy condensed display aesthetic of the reference.
- **Handwritten Script (`.card-title` section badges & footer oval badge):** `Caveat` (600/700) — matches the hand-lettered label straddling top borders.
- **Body & UI Sans:** `Roboto` (400, 500, 700) + `Montserrat` (500, 600, 700) — identical Google Font families declared in the reference `<head>`.

---

## 4. Scroll, Motion, and Accessibility Rules

- **Desktop (`>= 1024px`)**: Vertical page scroll smoothly drives horizontal `.track` translation via GSAP + ScrollTrigger (scrubbed horizontal track), while top-level section anchors and navigation drawer links smoothly scroll to the exact mapped vertical scroll position corresponding to each horizontal panel.
- **Mobile & Tablet (`< 1024px`)**: Pure vertical scrolling (`overflow-x: hidden`), natural stacked sections, fixed `48px` top bar, visible numbered ovals on timeline items, single-column grids.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: Disables GSAP scroll scrubbing / transforms and enables crisp native horizontal/vertical scrolling (`flex-wrap` or native scroll-snap / vertical flow) with instant focus and zero blocking motion.
- **Original Assets Only**: All ink/etching illustrations (circuit jackalope/compass, owl/code motif, geometric badge, winged craft emblem) are custom-authored original SVGs tailored to Sushant's developer & AI identity—zero proprietary Big Dirty assets or copy are reused.
