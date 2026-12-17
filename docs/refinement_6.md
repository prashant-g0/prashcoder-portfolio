# Work page redesign direction

## Brief

Redesign the lower half of `/work` as two set pieces: **The Journey**, one timeline holding education and achievements, and **The Stack**, a globe of tool icons that unrolls into labelled rows as the visitor scrolls.

- Before coding, read the global CSS, the `Reveal` component, the Experience and Certifications sections and `package.json`. Screenshot the page at 1440px and 390px.
- Reuse the site’s fonts, colour variables, spacing scale and `.eyebrow` style.
- You may restructure the data and replace `.portfolio-detail-grid`. Keep the `#about`, `#achievements` and `#skills` anchors.
- Allowed additions: an SVG icon set (`devicon`) and, a motion library only if required. 
- Invent no skill levels, dates or metrics.

## Section 1: The Journey

Education and achievements share one year axis but stand on their own. An achievement can fall before, during or after any course, or have nothing to do with college.

```
             EDUCATION (spans)        YEAR     ACHIEVEMENTS (points)

             ┃ Pimpri Chinchwad       2027
             ┃ University             2026
             ┃ B.Tech · 8.33 CGPA     2025  ●  FINALIST · Smart India Hackathon
             ┃                        2024  ●  SUBJECT TOPPER · C programming
             ┃                              ●  RUNNER-UP · Project Expo
             ┃                        2023
             ┃ NES Junior College     2022
             ┃ HSC · 85.67%           2021
```

- A central year spine, newest at the top. Education sits on the left as bars spanning its start to end years; achievements sit on the right as nodes at their own year.
- Neither side is nested in the other. A year with only an achievement, including one after graduation, renders normally.
- Row height follows content, not elapsed time. Several achievements in one year stack; empty stretches compress.
- Grades are set at 28–32px with a small caption (CGPA or Score).
- The featured achievement gets a larger title and the accent colour on its node. No boxed cards, trophies or badges.
- The spine draws with scroll, each node filling as the line reaches it, and reverses on scroll up.
- Below 900px, merge both sides into one column sorted by year, each entry labelled Education or Achievement.
- Descriptions are always visible, at most 65 characters per line.

## Section 2: The Stack

One set of icons moves between two layouts, driven entirely by scroll position, so it reverses naturally.

```
progress 0.00–0.15        0.15–0.80                 0.80–1.00

      . o O o .           icons peel off,          Languages  ▢ ▢ ▢ ▢ ▢ ▢ ▢
    o  O  O  O  o         row by row  →            Backend    ▢ ▢ ▢ ▢ ▢
      ' o O o '                                    Frontend   ▢ ▢ ▢ ▢
  globe, slowly turning   in flight                rows, settled
```

**Scroll behaviour**

- Wrapper height 300vh with a `position: sticky` stage of 100vh. Progress `p` runs from 0 to 1 across the wrapper.
- Scrolling down the page turns globe into rows. Scrolling back up turns rows into globe.
- Ease the displayed progress toward scroll progress (about 0.1 per frame), so a fast flick still morphs gradually. Never autoplay the morph or snap the scroll.

**Motion**

- Place icons on a Fibonacci sphere (radius about 240px desktop, 140px mobile). Project in JavaScript and move DOM elements with `transform` and `opacity` only, in one `requestAnimationFrame` loop.
- Front icons are full size and opacity; back icons drop to 0.55 scale and 0.35 opacity.
- Each icon interpolates from its sphere point to its measured slot in the real row layout, with smoothstep easing.
- Stagger by category: Languages lands first, Platforms last. Rotation slows to zero as `p` rises.
- A row’s label fades in as its icons arrive.

**Interaction**

- Globe: drag to spin; rotation pauses on hover.
- Name tooltip on hover, keyboard focus and tap, in both states. Back-facing icons ignore the pointer.
- Icons are monochrome and take their brand colour on hover, adjusted to stay visible on the background.
- A caption under the globe reads “Scroll to unpack” and fades out once the morph starts.

**Practices** (System Design, REST APIs and so on) have no real logos. Show them as one quiet text line below the settled rows.

## Data structure

Separate the data from the layout, and link each achievement to its education entry.

```ts
type Education = {
  id: string; institution: string; degree: string; field: string;
  startYear: number; endYear: number;
  grade: { value: number; unit: "CGPA" | "%" };
};

type Achievement = {
  id: string; year: number;
  position: string; detail?: string;   // "Subject Topper", "C programming"
  event: string; description: string;
  project?: string; featured?: boolean;
};

type Tool = {
  id: string; name: string; iconSlug: string | null; color?: string;
  category: "languages" | "backend" | "frontend" | "databases" | "devops" | "platforms";
};

const practices: string[] = [/* text only */];
```

- Migrate every existing value as required. Achievements carry no link to education; the timeline merges the two lists by year.
- List GitHub once, under DevOps.
- Check that each icon exists in the chosen set. Where one is missing, show a two-letter monogram, not a look-alike logo.

## Fallbacks and acceptance checks

- Server-render the rows as real lists; the globe is a client-side enhancement over the same elements.
- With `prefers-reduced-motion`, or a viewport too short to fit the rows, skip pinning and show static rows.
- Below 900px the sticky label moves above the timeline. On mobile use a 240vh wrapper, 40px icons and wrapped rows.
- Touch scrolling over the globe must still scroll the page; only horizontal drags spin it.

**Done when**

- [ ] Scrolling slowly down then up shows a continuous morph both ways, with no jumps.
- [ ] Reloading or resizing mid-section lands in the correct state.
- [ ] Frame rate stays near 60fps on a mid-range phone, and the loop stops when the section is off screen.
- [ ] Every icon is reachable by keyboard and announces its name.
- [ ] No horizontal overflow at 1440px, 900px or 390px.
- [ ] Lint, type check and production build pass.
- [ ] Changes are reported as concise before/after diffs, with full files only for final review.
