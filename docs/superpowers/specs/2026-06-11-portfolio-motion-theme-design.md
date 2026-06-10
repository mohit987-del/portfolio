# Portfolio Motion + Theme Redesign

## Goal

Upgrade the portfolio from a functional developer-themed site into a more premium editorial-tech experience while preserving the strong content and the CLI mode identity.

The redesign should:

- improve the overall theme and visual tone
- add advanced but intentional motion
- make the projects section feel like the strongest part of the site
- keep the CLI mode as a differentiated second experience
- add controlled terminal audio without turning the UI into a gimmick

## Constraints

- The site remains a static HTML/CSS/JS portfolio.
- The existing split entry between visual portfolio and CLI mode stays.
- The live profiles flow remains intact and continues to use `/api/profiles`.
- Motion must not reduce readability or make the site feel noisy.
- Terminal sound must be optional and must not play on every keystroke.
- The result should remain deployable on Vercel without introducing a build step.

## Chosen Approach

Use `GSAP` plus `ScrollTrigger` as the primary motion system, with the current static site architecture preserved.

Why this approach:

- It gives precise control over reveal timing, layering, hover states, and SVG choreography.
- It fits a non-React codebase better than React-specific animation libraries.
- It is strong enough for premium motion without requiring a rewrite.
- It allows the projects section and CLI mode to feel deliberately designed rather than patched together.

## Rejected Alternatives

### 1. CSS-only / Web Animations API-only

Pros:

- no dependency weight
- simple deployment

Cons:

- harder to orchestrate premium multi-section motion
- weaker tooling for scroll choreography and staggered systems
- likely to devolve into scattered one-off animation code

### 2. Lottie-heavy animation system

Pros:

- quick access to flashy motion

Cons:

- strong risk of feeling pasted-in
- inconsistent visual language across sections
- harder to integrate naturally with the existing cards and layout

## Visual Direction

### Theme

Shift from the current terminal-dominant dark theme to a premium editorial-tech dark theme.

The new visual language should use:

- dark graphite or deep charcoal instead of pure black
- warmer text tones instead of cool gray-white
- one strong electric accent and one secondary restrained accent
- stronger panel contrast for hero, featured profiles, and featured project cards

The CLI styling remains visually related, but it should read as a specialized mode rather than the site’s entire personality.

### Typography

Keep the mono font for:

- CLI mode
- labels
- metadata
- chip details where appropriate

For display/body typography:

- keep or upgrade the current body/display pairing toward a more premium editorial feel
- preserve strong readability and high contrast

### Section Emphasis

The visual hierarchy should prioritize:

1. hero
2. featured LeetCode profile
3. featured `CodeArena` project
4. experience and remaining sections

## Motion System

## Global Principles

- Motion should feel deliberate, not decorative.
- Reveals should use depth, timing, and sequencing rather than generic fade-ins.
- Idle background motion must be subtle.
- Scroll interactions should support hierarchy, not distract from content.
- Reduced-motion handling should be respected.

### Entry Selector

The initial mode selector should animate in with:

- staggered card entrance
- soft depth lift
- background glow drift

When entering a mode:

- selected mode should feel pulled forward
- non-selected content should recede quickly and cleanly

### Header

The header stays structurally stable.

No shape-shifting sticky effect should return.

Allowed motion:

- first-load fade/slide
- subtle hover transitions for links and chips

### Hero

Hero sequence:

- eyebrow reveals first
- name reveals second
- summary and CTA row follow in stagger
- background glows drift slowly with soft parallax

The hero should feel premium and confident rather than flashy.

### Profiles

Profiles motion:

- LeetCode card reveals first
- secondary cards reveal with stagger
- donut chart animates from 0 to final state
- compact cards can use subtle lift and glow on hover

The LeetCode section should continue to read as the anchor of the coding profile area.

### Experience

Experience cards should reveal on scroll with:

- horizontal or upward translation
- opacity and depth transition
- scene activation only when the card enters the viewport

The company SVG scenes should remain restrained. They support the cards but should not dominate them.

### Projects

Projects receive the strongest visual treatment.

The `CodeArena` card should become the visual centerpiece with:

- more prominent framing
- stronger layered background treatment
- richer hover interaction
- stack chip stagger
- deliberate CTA animation

Project card motion may include:

- reveal on scroll
- spotlight or gradient sweep on hover
- shallow tilt/parallax
- richer card border/glow transitions

The goal is to make the projects section feel memorable and polished rather than static.

### Skills

Skills should get cleaner alignment and subtle reveal motion only.

This section should remain structured and readable, not heavily animated.

### CLI Mode

CLI mode should feel like an intentional product surface.

Motion system:

- boot-up sequence when entering CLI mode
- typed system lines for intro/help messages
- cursor pulse
- command echo reveal
- subtle output-print progression

The terminal should feel alive but not theatrical.

## Terminal Audio

### Behavior

Add a light terminal sound effect layer with strict limits.

Play sound on:

- entering CLI mode
- command submission
- simulated output batches

Do not play sound on:

- every typed key
- focus changes
- cursor movement
- suggestion updates

### Controls

CLI mode must include a mute/unmute toggle.

The default may start enabled, but user control must be immediate and visible.

### Asset Strategy

Use a small local audio asset or tiny embedded asset rather than an external runtime dependency.

The sound should be:

- short
- soft
- mechanical/digital
- non-intrusive across repeated playback

## Technical Design

### Libraries

Add:

- `GSAP`
- `ScrollTrigger`

These should be loaded via CDN in `index.html` to preserve a no-build deployment flow.

### Markup Changes

`index.html` will need:

- motion hook classes or data attributes for key sections and cards
- CLI sound toggle control
- stronger featured-project markup if needed for `CodeArena`

### Styling Changes

`styles.css` will be refactored to:

- update theme tokens
- redefine background atmosphere
- restyle hero, project cards, and major surfaces
- add non-animated resting states that GSAP will animate from
- improve consistency across sections

### Script Changes

`app.js` will centralize motion and terminal behavior in clearly separated initializers.

Expected functional split:

- `initLandingAnimations()`
- `initHeroAnimations()`
- `initProfileAnimations()`
- `initExperienceAnimations()`
- `initProjectAnimations()`
- `initCliAnimations()`
- `initTerminalAudio()`

The script should avoid turning into one large monolithic animation block.

## Accessibility and Performance

### Accessibility

- Respect `prefers-reduced-motion`
- Keep all content readable without animation
- Keep sound optional and controllable
- Maintain keyboard usability in CLI mode

### Performance

- avoid expensive continuous effects on many elements
- use GPU-friendly transforms where possible
- keep idle motion minimal
- limit simultaneous animated layers

## Testing and Verification

Verification should include:

- local visual verification in the browser
- regression check that both mode selector and CLI mode still work
- regression check that `/api/profiles` rendering still works
- JS syntax check
- existing markup tests

Manual checks should confirm:

- portfolio mode entry works
- CLI mode entry works
- `portfolio` command still switches back correctly
- terminal sound only plays for allowed cases
- mute toggle works
- reduced-motion behavior is acceptable

## Implementation Order

1. Introduce GSAP and motion hooks
2. Refactor theme tokens and global surfaces
3. Redesign hero and entry selector motion
4. Upgrade profiles and experience reveals
5. Redesign and animate projects section
6. Add CLI boot animation and terminal audio
7. Verify regression and polish timing

## Success Criteria

The redesign is successful if:

- the site feels visually premium instead of template-like
- the projects section becomes the standout area
- CLI mode feels intentional and polished
- motion adds quality without harming readability
- terminal sound adds personality without becoming irritating
- the site remains simple to deploy on Vercel
