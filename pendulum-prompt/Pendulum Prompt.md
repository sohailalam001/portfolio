# Pendulum Wipe Hero Prompt

Build a polished, full-screen interactive pendulum-wipe hero section for this project.

First inspect the existing app structure, styling, navigation, and package manager. Fit the hero into the project's existing setup. Don't add a duplicate navbar if the app already has one. Keep the rest of the site working below the hero.

Requirements:
- Use React JSX and plain external CSS. Don't use TypeScript or Tailwind.
- Use Framer Motion for the pendulum animation and wipe.
- Make the background a single consistent warm cream color (#EAE5DC) across every slide. The wipe should reveal changing text, not different background colors.
- Create five editable slides with a category, headline, supporting line, badge, and a distinct font style:
  1. “I BUILD\nFOR THE WEB.”
  2. “INTERFACES\nWITH IMPACT.”
  3. “SYSTEMS\nTHAT SCALE.”
  4. “DESIGN\nTHAT FEELS RIGHT.”
  5. “IDEAS MADE\nINTO PRODUCTS.”
- Give each slide its own typography: bold display, rounded sans-serif, technical monospace, editorial serif, and pixel style. Use a suitable pixel font with a fallback. If it requires an external font, make sure the project's Content Security Policy allows only the required font hosts; prefer a local font asset when practical.
- Center the headline in a large, responsive display style. Keep all slide text in the same position so the wipe changes the words without making them jump.
- Add a dark hanging badge at the end of a shaded rope. Anchor the rope at the top center and rotate it from -68° to +68°. Extend the rope far enough down the viewport to make the swing feel substantial.
- Stack the current and incoming slides at identical full-viewport dimensions. Use the rope's angle and the live viewport aspect ratio to calculate the diagonal clip-path edge. Reveal the incoming text on the side behind the swinging rope, switching sides when the pendulum reverses.
- Keep the angle, rope rotation, clip-path, and slide changes synchronized. Update the active slide, queued slide, and swing direction together at each completed wipe so there is no flash or abrupt text switch. Use a subtle opacity ramp at reversal if needed to hide the layer swap.
- Make the pendulum swing continuously without a long pause at either end. Tune the duration so it feels deliberate and readable rather than fast.
- Make the hero responsive and check mobile headline sizing, rope length, badge placement, and supporting text.
- Keep the implementation accessible: use semantic headings, provide useful slide labels, and respect reduced-motion preferences where practical.
- Add the component to the existing app's opening section. Preserve the rest of the site, and don't leave unused styles or imports.
- After implementation, summarize the files changed and mention whether a build or tests were run.
