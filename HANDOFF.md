# AidEM website handoff

State as of 2026-11-15. Read `AGENTS.md` first for commands, stack and code conventions; this file covers decisions, content and open items that aren't obvious from the code.

Live site: https://aid-em.org (Netlify, moved from GitHub Pages on 2026-12-02; remote `git@github.com:UFOKN/aidem_website.git`, every push to `main` deploys). Last commit: `bb16218`.

## Audiences

The website is for after the December 8, 2026 event. Its readers are emergency managers (FEMA, county emergency operations centers), public-interest visitors and media. Partners and investors are the audience of the event and the prototype demo, not of the website. Don't mix the two up; the user corrected this once already.

The workshop that set these goals is in `../../Workshop/` (transcript and chat). Earlier feedback is in `../../Feedback/`, and the first website draft is `../V1/AidEM-Website-v1.pdf`.

## Working with the user

- Creative direction is the user's. Build their designs faithfully; suggest ideas, don't invent content or design.
- Copy should sound expert, not simplified. The user rejected an earlier pass as "too simple, doesn't sound like we're experts".
- Write "AidEM", never "AIDEM".
- When a style value is needed and Figma can't give it, look it up in `../data2action.tech-main` (the site this one was copied from) instead of guessing.
- Closing messages in chat stay short: no recap of work done as asked, only surprises and open questions. Explanatory sticky notes in Figma are welcome.
- When the user says "new comments" or "address new comments", read the Figma comments (`figma-comments` skill, file key below) and apply them in Figma and/or code. Skip comments on the Prototype page frames 59:140, 59:160 and 59:180.
- Commit and push after each change set (format, lint, build first). Pushing deploys.

## Figma

File key `FTpE5i6BheiMWE7zVX7N6f`, page "Website" (`109:1572`).

The frames the code follows are the v2 frames:

- "AidEM / Home (v2 suggestions)" `207:618`
- "AidEM / About (v2 suggestions)" `207:709`
- "AidEM / Contact (v2 suggestions)" `207:804`

They sit below the older "AidEM / Home / About / Contact" frames, which are now out of date (AGENTS.md still names those; the v2 frames supersede them). The top row (Product, Solutions, About, Contact) is the original data2action design. Three alternative placements for use cases sit below Home v2 with blue stickies: `217:709` (inside What AidEM delivers), `217:736` (compact Solutions section), `217:753` (inside the demo box). None is built.

The navigation component is "Navigation (AidEM)" `199:442`: plain Home, About and Get in touch items, no dropdown caret.

Figma text is Hanken Grotesk. Text pasted from the data2action file arrives in Lektorat, which the Figma MCP can't load and which isn't licensed for AidEM; convert it to Hanken by weight (Lektorat "Bold" is weight 400–450).

### Known differences between Figma and code

All page text matches the v2 frames (checked 2026-11-13). Layout differences the user chose to leave as they are:

- Section headings use the global data2action line height (60px) rather than Figma's 110%, so headers sit about 10px lower.
- About: Mission, Team and Funding use data2action's two equal 500px columns and 20px body text at 65% opacity; Figma has a 365px title column, text from x=485, and 17px/130% at 70%.
- About: "Our Technology" is the data2action scroll animation, longer than the static Figma frame.
- Contact: intro is 24px (Figma 20px); the form starts 24px higher than in Figma.
- Home hero line ends with a period in code, not in Figma.

## Pages and content

Home (`index.astro`), in order:

1. Header (`HomepageHeader.astro`, the data2action animated flood map with round facility icons, replacing the earlier static map header): tagline "Deep AI Agents for Disaster and Emergency Mitigation" and "We transform government response from reactive and siloed to proactive and collaborative."
2. Try the demo (black box overlapping the header): "Plan a dam failure from the first flood map to an effective evacuation order", button "Launch demo" to `PROTOTYPE_URL`.
3. What AidEM delivers: intro paragraph (dam-failure cascade example) and four grey cards: Proactive Decision Support, Cascading Failure Analysis, Life Safety and Evacuation, Resource Optimization.
4. System capabilities, light blue dot-grid background (`#E6EBF0`, dots `#C4C8CC`): four white cards: Physics-based models simulate flooding, Cascading Failure Analysis, Agentic AI Decision Support, Scalable Emergency Response.
5. CTA bar: "Help us shape AidEM: pilot it with your organization or join the team", "Get in touch".

The Solutions section and the use cases were removed in the user's updated design; `/solutions` redirects home.

About (`about.astro`): intro blockquote, Our mission, Our team, Funding, Our Technology. No CTA bar.

- Team leads with rectangular 80px portraits (from aid-em.org, in `src/assets/content-images/team/`): Lilit Yeghiazarian (Project Lead, University of Cincinnati), Eric Welch (Engagement Lead, School of Public Affairs, Arizona State University), Ilya Zaslavsky (Technical Lead, San Diego Supercomputer Center, UC San Diego), Jordan McMaster (Economist and Consequences Specialist, US Army Corps of Engineers). The user may add rounded corners later.
- Other members as a two-column list with affiliations: Susie Byrd (USACE), Adam Shepherd (Harbor Light Technologies), Kai Lin and Johnny Lei (San Diego Supercomputer Center), Philipp Schmitt (UI/UX Designer), Sadegh Riasi (University of Cincinnati).
- Funding: nonprofit at the University of Cincinnati Research Institute, supported by Google.org and the NSF Convergence Accelerator and Proto-OKN programs. NSF funding was made prominent again on request. The investors block and the "core team has worked together since 2019" sentence were removed on request.
- `/team` and `/company` redirect here.

Contact (`contact.astro`): "We'd love to meet you.", intro about piloting, development or a demo, an Email entry, and the contact form.

Menu: Home, About, Get in touch, with the exact data2action hover (other items dim to `#D7DEE4` at 70%, gradient backdrop fades in below the menu).

## Open items

- Real AidEM email address (placeholder `[AidEM email address]` on Contact).
- The substation-to-hospital example in What AidEM delivers is illustrative; a real statistic or case could replace it.
- Whether and where use cases come back (the three Figma options above).
- The contact form uses Netlify Forms. It only submits on the Netlify deploy, not in the local dev server.
- Images and the Our Technology section are still data2action's or placeholders. The logo (`Logo.astro`, Figma 207:622) and favicon (`public/favicon.svg`) are AidEM's (Nov 2026 annotations).
