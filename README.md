# WonkyForge splash page

The front page for [wonkyforge.com](https://wonkyforge.com), Mark's home for the
non-Cru tools he builds with AI. Each tool lives on its own subdomain (like
[directormode.wonkyforge.com](https://directormode.wonkyforge.com)); this page
lists them, has a short personal note, and a contact form.

## Why (Mark's words, 2026-12-06)
"WonkyForge is AI created tools that solve real problems." A little like the
Projects Hub, but public: a tagline, the tools with a short description and how
they work, a bit of personal flair at the end, and a contact form that emails him.

## How it works
- Plain HTML and CSS, no build step: `index.html`, `site.css`, `contact.js`.
- Fonts come from Google Fonts. Tab icons: `favicon.svg`, `favicon-32.png`,
  `apple-touch-icon.png`. Logo mark alone: `mark.svg`.
- Contact form: posts to a Google Apps Script web app (`contact-form/Code.gs`)
  that emails Mark. The email address lives only in the script's Script
  Properties (`TO_EMAIL`), never in this repo, since the code is public.
  The script's web address goes in `data-endpoint` on the form in `index.html`.
  Until then the form says it isn't hooked up yet.
- Preview on this Mac: the "wonkyforge-site" server in ~/.claude/launch.json
  (port 4852).

## Brand (picked 2026-12-06)
Options board: [WonkyForge brand options](https://claude.ai/artifact/B5VZKwM77WxZxfnjPfxojd)
- Logo: B, the "bent W". A W made from one bent rod; the last leg shoots up too
  high and glows ember orange. No sparks.
- Colors, "Ember": paper #F7F4EF, ink #1F1D1B, main #C2410C (buttons and links),
  spark #E8592B (decoration only, too light for text), wins #FBEBC0, lines #E2DBD0.
- Fonts: Bricolage Grotesque (headlines, 800) + Inter (everything else).
- Headline: "Small tools for real problems." Footer line: "Slightly wonky.
  Seriously useful."

## Decisions
- 2026-12-06: Mark picked logo B, Ember colors, Bricolage + Inter.
- 2026-12-06: Own look, not Cru Cornerstone, because WonkyForge is personal.
- 2026-12-06: First two tools: Director Mode (links to its site) and Daily
  (links to the public demo, since the real app needs a sign-in).
- 2026-12-07: Personal (non-Cru) apps move onto wonkyforge.com. Daily's demo is
  daily-demo.wonkyforge.com, the real app daily.wonkyforge.com. wonkyforge.com's
  DNS moved from GoDaddy to Cloudflare (free plan; nameservers jack and mona) so
  Cloudflare apps can use it. GitHub records there are "DNS only" (gray cloud).
  Done the same day: the Daily button links to daily-demo.wonkyforge.com.
- 2026-12-07: Contact form script lives in Mark's personal Gmail ("WonkyForge
  contact form" in his Apps Script projects), so notes come from and go to that
  Gmail. The code sends to the script owner's own address, so no email is
  written in this public repo. Update it with `clasp -u personal push` then
  `clasp -u personal update-deployment <id>` (the id is in index.html's
  data-endpoint); a new deployment would change the address.
- 2026-12-06: Sparks removed from the logo (Mark found them confusing). The
  glowing orange leg alone says "forge".
- 2026-12-06: Tool cards show each app's real logo (director-mode-logo.svg,
  daily-logo.svg, copied from those projects). If an app's logo changes, copy it again.
- 2026-12-06: Each tool's paragraph opens with a sentence or two on the problem
  in Mark's life that started it (no separate box or label), then what it does.

- 2026-12-14: Art Director added: a card here and its own page at wonkyforge.com/art-director/ (art-director/ folder: page, Get it page, setup file "Set up Art Director.md", screenshots of its Simple view). Its page uses The Studio look shared with Director's site (white, Inter, Sunny Studio colors, coral accent for Art Director). The Director card now says Director with its new clapper icon (director-logo.png).

## Wonky surprises (Mark, 2026-12-06)
Mark loved the W tilting on hover and asked for ~20 more surprises: peculiar
but never disorienting, and everything still works. Code: `wonky.js` plus the
"Wonky surprises" block at the end of `site.css`. All motion turns off for
people whose device asks for less motion. The list:
1. Hero W bonks when clicked. 2. Five quick clicks knock it over; it says
"I'm okay!" and pops back with confetti. 3. Nav logo leans. 4. Nav links do a
letter wave. 5. Headline words tilt one at a time. 6. The period in
"problems." falls off when clicked. 7. Kicker stretches out. 8. Buttons tilt
crooked, squish when pressed. 9. "Say hi" flips to "Hi!". 10. Tool cards lean
toward the cursor. 11. App logos hop on hover. 12. App logos spin on click.
13. Step numbers flip. 14. "The tools" letter wave. 15. "Hi," waves like a
hand. 16. Headings settle into place on scroll. 17. Form labels perk up when
typing. 18. Confetti of little rods when a note is sent. 19. Footer "Slightly
wonky." goes wonky while "Seriously useful." goes bold. 20. "2026" becomes
"2026-ish". 21. Clicking empty space throws sparks. 22. Leaving the tab changes
its title to "Come back! The W misses you". 23. Orange text highlight.
24. A hello in the browser's developer console.

## Where it lives (2026-12-06)
- Live at [wonkyforge.com](https://wonkyforge.com) (www forwards there).
- Code: [WonkyForge/wonkyforge-site](https://github.com/WonkyForge/wonkyforge-site)
  (public). GitHub Pages serves the main branch, so a push updates the live site.
- DNS lives in Cloudflare since 2026-12-07 (domain still registered at GoDaddy):
  four A records for @ (185.199.108.153, .109, .110, .111), www CNAME to
  wonkyforge.github.io, directormode CNAME to markmichal.github.io, all "DNS only".

## Not done yet
- Nothing big. See ideas below.

## Ideas for later
- Screenshots of each tool on its card.
- Use the bent W on each tool's own site as a small "a WonkyForge tool" badge.

## History
- 2026-12-06: Options board made, picks chosen, first version of the page built.
- 2026-12-14: Art Director's page moved to its own address, artdirector.wonkyforge.com (served from the art-director repo's docs/ folder, like Director). wonkyforge.com/art-director/ now forwards there; the setup file stays here too so old links still work. Cloudflare needs a CNAME: artdirector to wonkyforge.github.io, DNS only.
- 2026-12-14: Director's site moved to director.wonkyforge.com (Mark: name is Director now). Cloudflare: director CNAME to wonkyforge.github.io (DNS only); directormode record is now Proxied with a Redirect Rule (301, keeps the page path) to the new address.
