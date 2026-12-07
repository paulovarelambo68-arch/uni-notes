# Agent notes

Static site of Obsidian uni notes built with Quartz v5, deployed to Cloudflare Pages
(`galway-uni-notes.pages.dev`, since 2026-11-23); GitHub Pages only redirects there. Read
`README.md` first for the user-facing picture; this file covers what isn't obvious from it.

## Pipeline

```
~/Documents/Obsidian Vault     the author writes here; subjects listed in Subjects.md
  │  sync-notes.sh → scripts/sync-vault.mjs (commits and pushes vault/ and site.yaml)
  ▼
vault/<Subject>/*.md, images   repo copy of the notes, flat, source of truth for the build
  │  scripts/build-content.mjs (+ site.yaml)
  ▼
content/<Subject>/<Section>/<Subsection>/<Note>.md   generated, never commit
content/<Subject>/Concepts/…   notes not linked from the index
content/<Subject>/attachments/…
.generated/explorer-order.json   sidebar ranks, read by quartz.ts
  │  npx quartz build
  ▼
public/   the static site
```

Commands: `npm run content`, `npm run site`, `npm run serve` (port 8080).

## Rules

- **Don't edit files in `vault/`** unless the author asks for a content change. It's their
  notes and they write it in Obsidian. Presentation fixes belong in `build-content.mjs` or
  `site.yaml`, so they also apply to notes written later.
- Prefer build-time transforms over asking the author to change how they write. Suggestions
  are fine; required new habits are not.
- Keep upstream Quartz files (`quartz/`, `docs/`, upstream `.github/workflows/*`) unchanged
  where possible, so `npx quartz upgrade` merges cleanly. Changed so far: `quartz.ts`,
  `quartz/styles/custom.scss`, `package.json`, `README.md`, `.gitignore` (`.env`), and
  `.github/dependabot.yml` was deleted.
- **Never commit or print the ElevenLabs or Claude keys.** They live in `.env` (gitignored); the
  repo is public. The Claude key is the author's proxy key, `CLAUDE_PROXY_API_KEY` with
  `CLAUDE_PROXY_BASE_URL` (kept under its own name so nothing takes it for `ANTHROPIC_API_KEY`).

## Non-obvious details

- **The Obsidian vault is mixed.** Neurophysiology is a folder; other subjects are an index
  note with their notes loose at the vault root, and some Neurophysiology notes live at the root
  too. `sync-vault.mjs` therefore copies a subject's folder (if any) and then follows links from
  its index, note by note, resolving by basename anywhere in the vault (skipping dot-folders and
  `__auto_backup__`). A file belongs to one subject only, so basenames stay unique: a note a
  subject's index shows goes to that subject, even from inside another subject's folder (unless
  the folder's own index shows it too; among indexes, the earlier subject in `Subjects.md`
  wins). Other files go to the subject whose folder holds them, or else to the first subject in
  `Subjects.md` that reaches them. The index rule came on 2026-11-23: `Enzymes.md`, a
  Metabolism and Nutrition note, sits in the Obsidian Neurophysiology folder (it replaced
  Neurophysiology's short `enzymes` concept note), and Neurophysiology was taking it and every
  note it links to. Subjects
  whose index links to nothing are skipped, and the home page shows them as plain text.
- **Subject order** in the sidebar follows the link order in `Subjects.md`.
- **Publishing part of a subject.** `publish: [Heading, …]` under a subject in `site.yaml`
  limits it to those index headings. Levels follow the sidebar, not Markdown: a `#` heading
  includes the subsections under it, but `##`…`######` are sibling subfolders (that is how
  `build-content.mjs` places notes), so `## A` does not include a following `### B`.
  `scripts/index-sections.mjs` decides
  which index lines that covers, matching a heading as written or after the `headings` fixes,
  without bold, ignoring case; `sync-vault.mjs` and `build-content.mjs` both use it.
  The index is read without its frontmatter. An empty `publish:` (key present, no entries) is an
  empty list, not "everything". With a `publish` list, lines above the index's first heading
  are under no published heading and stay off the site (Metabolism and Nutrition links the
  author's `Class Notes Dr Shafat`, exam hints, there); without one, everything is published.
  - **Single notes of a heading.** An entry `- Heading:` followed by `- Note` lines (a YAML
    mapping inside the list; `publishList()` returns `{ heading, notes }`, notes null for a whole
    heading) publishes only those notes of it, and what they link to. Write the names one per
    line: most contain commas, which a `[a, b]` flow list splits. A name YAML reads as a mapping
    (a line ending in `:`) is taken back as text. The heading's other notes are held back like
    those of an unpublished heading, also when a published note links to them. A `#` heading's
    list applies to its subsections too, an entry for the whole heading wins over a list, and a
    heading may be named as written and as fixed in two entries.
    - Because one index line can link to several notes, `indexLines()` decides per link:
      consumers ask `publishes(i, target)`. `published[i]` (which lines the subject page shows)
      is decided per list item (`listedLines()`): an item, with the lines nested in it or lazily
      continuing it, shows when it links to a listed note and hides when it links only to others,
      and one with no note links follows its parent. An unlisted item that holds a listed one
      stays as plain text, or the listed one would become an indented code block.
    - Attachments (images, PDFs) in the index follow their line. Each consumer passes an `isNote`
      classifier that knows its files (sync: the Obsidian vault, build: all of `vault/`), with
      `ATTACHMENT` (media extensions only, as note names can contain dots) as the fallback. A
      link to another subject's note counts like any note of the heading: list it to show its
      line.
    - Limits: the per-item rule is built for bullet lists of links, which is how every index is
      written. Hiding lines inside a callout, a multi-line paragraph that mixes listed and
      unlisted links, a numbered list whose first item is hidden right after text, or an item
      that embeds an unlisted note (`- ![[Note]]`) can break the subject page's Markdown (a
      leftover fragment, a code block, items run into a paragraph). Two reviews found these with
      made-up indexes. If an index ever uses such shapes, have `listedLines()` keep those lines
      (their unlisted links then show as plain text) rather than add more Markdown heuristics.
    - A note matches by its link's name or its `rename` title. `matchKey()` compares headings and
      notes ignoring case and extra whitespace, with hyphens equal to dashes and straight quotes
      to curly ones (note names here use en dashes and `’`), but spaces around a dash count.
      `publishProblems()` gives the shared error text: an empty list, an unknown heading, a
      heading with no notes, or a listed note that nothing under its heading links to (also when
      it sits under another heading, or has no file yet) all stop the sync and the build.
  - **Sync:** follows only the index's published links (a subject folder is then followed
    link by link too, not copied whole). A note file listed only under unpublished headings (or
    left off its heading's list), in any subject's index, is held back site-wide (by path) and
    never followed; subject indexes and attachments never are. A note one subject's index hides
    but another's shows is held back from the first only (`ownHeld`), as the build does, so the
    first can't take it into its folder and lose it for the second. An empty `publish`, one naming no
    heading or note, or a site.yaml subject
    with `publish` that Subjects.md doesn't link makes the sync fail before copying, so
    `sync-notes.sh` commits nothing. `sync-notes.sh` commits `site.yaml` with `vault/`, since CI
    builds with the committed `publish` lists. A subject left with no notes besides its index
    is skipped.
  - **Build:** applies the same rule to `vault/` (for notes written straight into it; held back
    by name, per subject), places and shows only published index lines, gives a subject with no
    notes no page (links to it become text), and exits non-zero on an empty or unmatched
    `publish` (heading or note) before writing anything, so CI keeps the last deployed site.
  - Links to notes that aren't on the site become plain text: wikilinks and markdown links to
    `.md` files (`[t](Note.md)`, `[t](<Note.md>)`, `[t](Note.md "title")`), but not inside code
    (inline, fenced, indented or quoted fences). Links to notes and attachments of other
    subjects are kept (`siteNotes` reads aliases like Quartz: `aliases` or `alias`, a list or
    comma-separated).

- **`content/` can't be in `.gitignore`.** Quartz globs with `gitignore: true` and would find
  zero files. `build-content.mjs` adds `/content/` and `/.generated/` to `.git/info/exclude`
  on each run instead. If `git status` ever shows `content/`, that step didn't run.
- **Sidebar order.** The explorer's `sortFn` runs in the browser and is serialised with
  `.toString()`, so it can't close over variables. `quartz.ts` builds it with `new Function`
  and inlines the ranks from `.generated/explorer-order.json`. Ranks are keyed by display
  name (page title or folder name).
- **Explorer titles are shortened.** `mapFn` in `quartz.ts` drops a " – subtitle" (spaced
  hyphen, en or em dash) from note names in the sidebar only, unless that would give two notes
  in one folder the same name: then all that folder's notes keep their full titles (no folder
  needs it at the moment; it would if, say, "MCQ 1 – Immunology I" and "MCQ 1 – Immunology II"
  shared a folder). The trie calls `mapFn` on a folder before its children, so the folder sets
  its notes' names.
  The plugin ignores its `order` option and always runs filter, map, sort, so `sortFn` looks
  ranks up by `node.data.title` (the full title), falling back to `displayName` for folders.
- **Highlights with markup inside.** The OFM plugin keeps `==…==` content as raw text, so
  `==**bold**==`, links or math inside showed their syntax. `expandHighlights()` turns such
  highlights into `<span class="text-highlight">…</span>` (inline HTML, so the content is
  still parsed); plain ones are left to Quartz.
- Heading anchor links (the chain icon on hover) are hidden in `custom.scss`.
- **Overriding Quartz styles.** Quartz wraps `base.scss` and every component's CSS in
  `@layer quartz-base`; `custom.scss` is unlayered, so it wins whatever the specificity. That
  also means an override applies at every width unless it sits in a media query: scope desktop
  tweaks with `@media all and not ($mobile)` or `($desktop)`.
- **Page layout** (`custom.scss`, no breadcrumbs since 2026-10-28): the site title and the
  note title both start `$topGap` (2.5rem) from the top. The note column is `$noteWidth`
  (1000px) at 1.125rem on desktop, 1.12× both in reader mode; article headings are in em so they
  follow. These rules target `.center > article`, so popovers keep Quartz's sizes. The
  separator `hr` and the `footer` under the note get the same column, or they span the window.
- **Explorer look** (`custom.scss`): no "Explorer" heading on wider screens (it only collapsed
  the whole tree, and that state isn't saved, so nothing can get stuck collapsed). Subjects
  use the header font; sections and notes the body font. Each row has 0.5rem padding for the
  hover tint, and `.explorer` has -0.5rem side margins so the text lines up with the site
  title. Folder rows toggle anywhere along their width.
- `npx quartz build --serve` sometimes misses a `custom.scss` save. If a change doesn't show,
  compare the time of `.preview-public/index.css` and restart the server.
- **Plugin option overrides** (`componentRegistry.setOptionOverrides`) are keyed by the
  plugin's full source string from `quartz.config.yaml`, e.g. `"@quartz-community/explorer"`,
  not `"explorer"`.
- **A note named like its folder.** Quartz turns `X/X.md` into the folder's page, which the
  sidebar only toggles, so the note couldn't be opened from it. `build-content.mjs` writes such a
  note as `X note.md` (title unchanged; links and narration follow `outName`). It applies to
  Thermoregulation and EEG and the Stages of Sleep; EEG's old address now shows the folder list.
- **Link rewriting.** Notes are placed into folders and some are renamed, so the build rewrites
  every `[[wikilink]]` to the output name, keeping the written text as the alias. In tables,
  Obsidian escapes the alias pipe as `\|`, and the rewrite keeps that.
  A heading link without an alias gets
  `Note > Heading` as its alias, the text Quartz shows for such links, or a renamed note's
  heading links would show only the note's name. Links resolve with
  Quartz's `shortest` strategy, so basenames must stay unique within the site.
- **Quote and dash slips in links.** Note names here use curly `’` and en dashes, but links are
  sometimes typed with `'` or `-` (`[[Pressure–Volume Loop, Starling's Law and Contractility]]`
  in three cardiovascular notes), and clicking one in Obsidian creates an empty note under the
  typed name. The sync resolves a link whose name has no note, or only an empty one, to the note
  with text whose name is equal under `matchKey()`, so the empty note isn't published; the build's
  `resolveNote` does the same within a subject, for links in notes and in the index, keeping the
  written text. An exact match wins otherwise. Not covered: such a link to another subject's
  note still becomes plain text, since Quartz resolves those and needs the exact name; and an
  empty note created inside `vault/` itself (Obsidian opened on the repo) is published like any
  other note, with exact links going to it, as the build doesn't drop empty notes.
- **Dates.** `content/` is generated, so Quartz can't get dates from git. The build writes a
  `modified` frontmatter field from the last commit touching each vault file (CI checks out
  with `fetch-depth: 0` for this).
- **Callout heuristics** in `addCallouts()`: the note's first block being a quote → Definition;
  a quote right after a heading containing "summary" → Summary; a quote starting with a bold
  `Label:` → tip titled Label. Existing `> [!…]` callouts are left alone. A subject's
  `openingQuote` in `site.yaml` renames the first: Introduction to Exercise Physiology sets
  `Question`, as each of its notes opens with the exam question as a quote (a question callout). Practice tests
  (`type: test`) skip all of this: their quotes are the questions' explanations. Instead
  `dropTestIntro()` leaves out a test's introduction (the plain paragraphs before its first
  heading; the author found them useless on the page), while Obsidian keeps it. An introduction
  holding a figure, list, quote, table or code is kept whole.
- **Base URL.** The deploy workflow sets `baseUrl` to the Cloudflare address
  (`CLOUDFLARE_PROJECT` in `site.yaml`) and the footer "Source" link to the repo at build time. The values committed in `quartz.config.yaml` are
  placeholders for local builds.
- **Cloudflare Pages** (since 2026-11-23) has no total size cap on the free plan: 20,000 files
  and 25 MiB per file (906 files on 2026-11-23; the largest MP3, Altitude, 18.5 MB). At mono
  128 kbps a narration track reaches 25 MiB at about 27 minutes, so a longer note needs a lower
  bitrate or a split. `wrangler pages deploy` uploads only changed files. Secrets:
  `CLOUDFLARE_API_TOKEN` (Pages: Edit, own account), `CLOUDFLARE_ACCOUNT_ID`.
  Pages' static server ignores HTTP `Range` and always sends the whole file, so the narration
  player couldn't seek (the track's seekable range was 0–0) and Safari wouldn't play.
  `functions/[subject]/audio/[track].js` is a Pages Function, run only for `/*/audio/*`, that
  answers `Range` with 206 and streams just those bytes. Production asset responses carry
  `Content-Length`; `wrangler pages dev` (the `cloudflare` entry in `.claude/launch.json`,
  port 8788) streams without one, so the function reads the file there to get its size. GitHub Pages now
  gets only a redirect page (`index.html` and `404.html`, made in `site.yaml`) that sends any
  github.io path to the same path on Cloudflare, so old links still reach their note. The 1 GB
  notes below are history.
- **Site size and deploy time.** GitHub Pages caps a published site at 1 GB, recommends at most
  1 GB for the repo, and times a deployment out after 10 minutes. On 2026-11-09 the built site
  was 862 MB (a 748 MB Pages artifact): 625 MB of narration MP3s (92 tracks, mono 128 kbps)
  and 174 MB of images. Two deploys sat in "syncing_files" until the 10-minute timeout; a
  re-push deployed in 2 minutes. `site.yaml` gives `actions/deploy-pages` a 30-minute timeout,
  but GitHub's own 10-minute limit still applies, so keeping the site small is what helps.
  Since then the build shrinks images (next point), which brought the site to 742 MB. Before
  narrating a new subject, check the size (`du -sh public`); the options weighed then were
  64 kbps narration (half the size per track) and moving the audio to its own repo and site.
- **Images are shrunk at build time.** `build-content.mjs` scales PNG and JPEG attachments
  down to 2000px wide (the note column is 1000px) and recompresses them, JPEG at quality 82
  and PNG losslessly, keeping the original when that is smaller; vault/ keeps the originals.
  That took the images from 174 to 85 MB. Results are cached in `.generated/images`, keyed by
  the image and the settings, so a rebuild takes seconds and CI (no cache) about 15 s more.
  Note that sharp's `png({ effort })` or `quality` switches to a 256-colour palette, which is
  not lossless: it would reach about 41 MB, and was left out for that reason.
- `hard-line-breaks` is on, matching Obsidian's default: a single newline is a line break.
- Mobile fix in `custom.scss`: the closed explorer drawer leaked open folder titles, because
  `.folder-outer.open` sets `visibility: visible` inside a `visibility: hidden` parent.

## Local plugins (`plugins/`)

Five plugins live in the repo, registered in `quartz.config.yaml` (`narration-player` is
described under Audio narration below, `practice-test` under Practice tests):

- **`back-button`**: arrow in front of the title of concept pages (`/concepts/`) that returns
  to the note at its previous scroll position. Renders a `<button class="concept-back">` in
  the page header of every page; the inline script shows it only on concept pages (toggling
  `html.bb-visible`, which makes the header a flex row) and restores scroll. It used to float
  in the top-left corner, where it now would cover the site title. Styles in `custom.scss`.
- **`explorer-scroll`**: script-only, in `beforeDOMLoaded` so it runs before the Explorer
  renders. Without a saved Explorer position (a new tab), the Explorer calls
  `scrollIntoView()` on the open note, which also scrolled the page about 300px down, past
  the note's title. The script wraps `Element.prototype.scrollIntoView` so that, for elements
  inside `.explorer-ul`, only that list scrolls (centring the item if it's out of view).
- **`focus-fullscreen`**: script-only (component returns `null`). Listens for
  `readermodechange` and toggles the browser Fullscreen API, so focus mode also hides the
  browser chrome. Syncs back: a `fullscreenchange` exit (e.g. Esc) while `reader-mode="on"`
  clicks `.readermode` to turn focus mode off.

Pattern for another script-only plugin: `package.json` with a `quartz` block
(`category: "component"`), `index.js` re-exporting from `components/index.js`, a component
whose `afterDOMLoaded` string is the inline script, then a `- source: "./plugins/<name>"`
entry in `quartz.config.yaml`.

## Audio narration

```
audio/<Subject>/<Note>.md      narration script (committed): frontmatter note, voice, source;
                               "## Section" per part, one sentence per line
  │  npm run audio (scripts/narrate.mjs → ElevenLabs, one request per section)
  ▼
audio/<Subject>/<Note>.mp3     joined track (committed)
audio/<Subject>/<Note>.json    sentence and section start times (committed)
  │  build-content.mjs addNarration()
  ▼
content/<Subject>/audio/<Note>.mp3 + a `narration` frontmatter field → narration-player plugin
```

- **Writing a script.** Ask nothing of the author; write it from the vault note. Rules: cover
  every fact, add none, never read tables, images or figure references ("as in cells B and C"),
  spell out symbols, units and abbreviations, no parentheses/slashes/dashes/semicolons/arrows,
  British/Irish spelling, varied connectors (no connector more than twice), sentences under 35
  words. Section titles must equal the note's heading text, callout title or list-item bold
  label (without the colon) so the player can highlight and offer "listen from here"; the
  first section is the opening and is never matched. The player compares them ignoring case,
  spacing and straight versus curly quotes (Quartz renders `Starling's` as `Starling’s`). A
  heading the note repeats gets one section, which the player attaches to the first. `source` is the first 12 hex characters
  of the SHA-1 of the vault note (`shasum -a 1`), which lets the build flag stale scripts.
  Alternate `voice` between notes. The first two scripts were written by one agent and then
  checked by separate fidelity and listenability reviewers; do the same for new ones. A
  sentence that only points to another note ("covered in [[…]]") is left out; a fact in it is
  kept. The scripts of Introduction to Respiratory Physiology, Gas Exchange and Transport
  (2026-11-07) and Breathing Control and Oxygen Uptake (2026-11-08) were written, reviewed and
  revised by Claude Opus 5.5 at max effort through the API, except the Gas Exchange revisions,
  done in the session while the key was refused. On 2026-11-07 requests thought for 30,000 to
  110,000 tokens, so allow the 128,000-token output cap. On 2026-11-08 the same requests thought
  only 2,500 to 16,000, yet the effort setting did reach the API (an invalid value came back as
  the API's own error) and the reviews stayed thorough.
- **`scripts/write-narration.mjs`** (since 2026-11-23) runs that pipeline on the author's proxy:
  `node scripts/write-narration.mjs "<Subject>/<Note>" … --voice irish-male`, one writer, the two
  reviewers in parallel, then the revision, at max effort, notes in parallel. It writes
  `audio/<Subject>/<Note>.md` with its frontmatter and prints mechanical checks (section titles
  against the note's headings, sentences of 35 words or more, symbols, figure mentions,
  connectors opening more than two sentences); read what they flag. Steps are cached in
  `audio/.cache/scripts/` under the note's hash. On 2026-11-23 the stream showed no thinking
  text and each call took 0.5 to 7 minutes; the Metabolism scripts still came out clean.
  `--effort high` (default max) and `--skip "Heading"` (leave out each section whose heading
  starts with that text, ignoring case and bold; repeatable) came on 2026-12-03 for the Movement
  notes, at the author's request: high effort was enough, and their `### Key numbers and names to
  memorise` lists are not narrated (`--skip "Key numbers"`). Use the same for the later
  Neurophysiology notes, which have that section too; two older tracks, The Action Potential and
  The Dark Current and Phototransduction, do read theirs. Non-default options get their own cache
  folder; `source` still hashes the whole note.
- **Metabolism and Nutrition** (on the site since 2026-11-23): every index section is listed in
  `publish`, which keeps the class notes above the first heading off. Narrated: Energy Basics,
  ATP and the Fuel Map, Burning Glucose, Fat, Protein and the Whole Picture and Thermoregulation
  (fourteen notes). The three Glycogen and McArdle Disease notes went up without audio for the
  author to review on the site; once they say a note is ready, sync only its edits and narrate
  it. Voices alternate in index order, skipping none: Glycogen and Blood Glucose gets Jessica,
  the McArdle notes Patrick then Jessica (Thermoregulation is Patrick, Exercise in Heat and Cold
  Jessica).
- **Regeneration is cached.** `<Note>.json` stores a fingerprint of the sentences, voice id,
  model and settings; `npm run audio` skips scripts whose fingerprint matches, so editing
  frontmatter alone costs nothing. `--force` regenerates.
- **MP3 joining.** No ffmpeg: `mp3Frames()` drops ID3 and the Xing/Info frame of each section
  and concatenates frames, so browsers compute duration from the constant bitrate. Section
  offsets are frame counts × 1152 / sample rate, so timings stay exact. ElevenLabs ends each
  request almost without silence, so `joinSilence()` adds `audio.sectionPause` seconds of
  all-zero frames between sections (verified silent by decoding with `afconvert`).
- **Stray syllables at section ends.** With `next_text`, eleven_v4 sometimes ends a section by
  starting on the next one: after the last word and a 200–450 ms pause, 40–140 ms of (mostly
  voiced) sound, cut off by the end of the request. Found in 33 of 301 non-final sections on
  2026-10-27 and never in final sections, which get no `next_text`. The character timings don't
  show it (they stretch the last letters over the pause and run late), so `trimTail()` decodes
  each non-final section with `afconvert` or `ffmpeg`, looks at 10 ms RMS windows over its last
  1.2 s, and cuts whole frames in the middle of the pause when a burst of at most 200 ms follows
  at least 120 ms of quiet and the last word is timed to start at least 0.1 s before the burst
  (so a real short last word is never cut). It cut 38 sections; every cut section still ends in
  at least 160 ms of silence. One faint unvoiced breath (-43 dBFS) remains in Membrane Potential.
  `TAIL.version` is in the fingerprint, so changing the rule rebuilds tracks from the cache.
- **Loudness.** A voice's `gain` in `site.yaml` is applied by `applyGain()` before joining, the way
  mp3gain works: it adds `gain / 1.5` to the 8-bit `global_gain` of every Layer III granule that
  has coded audio, which scales the decoded sound by exactly 1.5 dB per step (verified: decoded
  output equals the original × the gain to within 1 LSB, same sample count). It enters the
  fingerprint only when non-zero, so changing it rebuilds tracks from `audio/.cache` for free.
  Values were picked by measuring active-speech RMS and peaks after decoding: v4 Patrick was
  5.7 dB quieter than Jessica with peaks near -2 dBFS, hence +1.5 / -4.5 (both about -22 dBFS
  speech, Patrick's peak -0.4 dBFS). Re-measure before raising a voice: it must not clip.
- **Credit.** ElevenLabs' free plan requires attribution; `audio.credit` in `site.yaml` is shown
  under the player. Remove it only on a paid plan.
- **Model.** `eleven_v4` for every track since 2026-10-27 (chosen by ear over `eleven_v3` on the
  Cytokines note; v4 reads about 7% faster and about 4 dB quieter). It takes `previous_text`/
  `next_text`, timestamps and the voice settings, and up to 10,000 characters per request.
  `eleven_v3` rejects `previous_text`/`next_text` and takes 5,000, so `narrate.mjs` special-cases
  it (`STITCH`, `MAX_CHARS`).
- **The key's permissions.** Text to Speech is required, and is enough to use any voice-library
  voice by its id (checked 2026-10-27). Voices: Read is needed for `--find-voices`; Voices: Write
  only if ElevenLabs ever answers `voice_not_found` for a library voice (`owner` set in
  `site.yaml` makes `narrate.mjs` add it then). Without Voices: Read, library voice ids can be
  read from the public page elevenlabs.io/text-to-speech/irish-accent (voice ids are in the
  preview URLs).
- **Player contract.** One `.narration` per page; `narration.inline.js` sets up on `nav` and
  tears down via `window.addCleanup` with an `AbortController`, because micromorph reuses the
  player's DOM between two narrated notes. Speed (0.5–3.0, steps of 0.1) is stored in
  `localStorage["narration:speed"]`, the position per page in `narration:<pathname>`. The `×`
  badge (`.nar-close`) shows only while docked; it pauses and sets `closed`, which keeps the
  player undocked until `play()` runs again.

## Reader-mode ("focus mode") contract

The sidebar button comes from `@quartz-community/reader-mode` (npm), restyled in
`custom.scss` (sidebar-toggle glyph; pinned top-left while active; hidden on concept pages).
Clicking it toggles `reader-mode="on|off"` on `<html>` and synchronously dispatches
`readermodechange` (`CustomEvent`, `detail.mode`) on `document` from inside the click
handler, so listeners still count as a user gesture. State persists across SPA navigation
(module-level flag, re-applied on `nav`/`render`). React to focus mode by listening for
`readermodechange`, never by re-binding the button.

## Practice tests (`plugins/practice-test`)

A note with frontmatter `type: test` is a multiple-choice test (format in README.md: a heading
per question, a task list of options with `[x]` on the right ones, anything after the list is
the explanation). In Integrated Physiological Responses to Exercise, each lecture's section
ends with its two tests (`MCQ 1`/`MCQ 2 – Immunology I`, `– Immunology II`,
`– Exercise Immunology`), and the `## Immunology Tests` heading holds the ones that span the
lectures: `Sample MCQ – Exercise Immunology` (wording copied from the course's quiz,
explanations ours) and `MCQ 1`–`3 – Immunology (All Lectures)`. `## Cardiovascular Tests`,
right after `## Cardiovascular System`, holds `Sample MCQ – Cardiovascular System` (the
professor's 30 practice questions in his order and with his key; the explanations of 1, 16 and
18 say where the key seems to contradict the slides) and `MCQ 1`–`3 – Cardiovascular System
(All Lectures)`; they embed `PV_loop_lettered_A-F.png` and two `ECG_strip_lead_II_…` images.
The five respiratory sections each end with their tests (`MCQ 1`–`3`, and `MCQ 4 – The
Respiratory System under Stress`), and `## Pulmonary Tests`, after `## Lung Immunity and
Disease`, holds `Sample MCQ – Pulmonary Responses to Exercise` (the lecturer's five example
questions in his wording and option order) and `MCQ 1`–`2 – Pulmonary (All Lectures)`. All
fourteen respiratory notes are on the site with narration (2026-11-07 to 09). The last six went
up on 2026-11-08 before the author had finished checking them, so classmates could read them,
and got their edits and narration once the author said each was ready. When only some notes are
ready, a publish keeps the others' Obsidian edits and new figures out: the sync copies
everything, so restore those notes and drop their new images before committing. Six figures
that the three `## Lung Immunity and Disease` notes embed (`Pulm5_…`) were not in the Obsidian
vault on 2026-11-09, so the build drops them with a warning until they are added.
Every set links each explanation to the section that covers the point (`[[Note#Heading]]`,
which the site shows as "Note > Heading").
`## Physiological Response to Exercise`, after `## Pulmonary Tests`, has no notes, only Dr Burns'
`Sample MCQ – Training and Exercise Response` (her five practice questions and key) and
`MCQ 1`–`10 – Training and Exercise Response (Both Lectures)`. Its two lectures have no notes
yet, so those explanations cite the lecture slide ("See Training & Detraining, slide 15 (…)")
instead of linking; swap in `[[Note#Heading]]` links once the notes exist.
`## Final MCQ Tests`, at the end of the index, holds `Final MCQ Test 1` and `2 – All Sections`:
mock papers in the exam's format, 40 questions each, ten per lecturer in the paper's order
(immunology, cardiovascular, respiratory, training and exercise response) under a `#` heading
per section, in each lecturer's style from `ET1501 sample MCQ and written questions.pdf`, with
the two papers on different points. Claude Opus 5.5 wrote them on 2026-11-07 at max effort, one
request per section with the notes (Dr Burns' slides for the last), and they were checked
against the notes and evened out like the others. At max effort a request this size needs a
task budget (`output_config.task_budget`), or it can spend all 128K output tokens thinking.
Both have `mode: exam`, so they run as exams (below), not as practice.

Neurophysiology (2026-12-04) has one test note per `#` section, `MCQs – <Section>`, listed at
the end of the section under `### Test <Section>` (the author's wording), so the sidebar shows
"Test Hearing > MCQs". Each note holds four tests of ten, `# MCQ 1` to `# MCQ 4` (several tests
in one note, below). The author asked that they come from the lecture slides, not the notes, in
the style of the module's past paper (`Practice multiple choice questions (2).pdf` in
~/Downloads, SI209 2014/15), with short explanations linked to the note section. The slides are
in ~/Downloads: `neuronesglia3sci2627.pdf`; `Somatosensory, modalities and sensory ctx.pdf` and
`Pain.pdf`; `vision3Sci2627.pdf`; `hearinglanguage2627.pdf`; `sleep2627.pdf`; `Reflexes.pdf`,
`Motor Cortex.pdf`, `Basal ganglia.pdf` and `Cerebellum.pdf`; `Appetite, thirst and
thermoregulation.pdf` and `Emotion .pdf`; `memory2627.pdf`, `exercise plasticity2627.pdf` and
`Depression and Exercise ET1515.pdf`. `scripts/write-tests.mjs` wrote them with Claude Opus 5.5
at high effort on the author's proxy: the slides and the sample go in as PDF documents (cached,
so later steps cost a tenth), the writer gets only an outline of the notes (headings and
highlighted terms) to choose links, and the right answers' letters are assigned in advance (ten
per letter per section, no runs or cycles). A reviewer then checks every question against the
slides. Told to avoid long right answers, both overshot: the right option came out the longest
in 0 to 4 of 40 and the shortest in up to 12, a cue of its own. Making right options longer
failed (the edits added cues: only the right sequence kept its last step, numbers spelled out,
distractors from outside the slides), so a trim step instead shortens wrong options that stand
out as the longest (the code rejects any edit to the right option), and an edit check keeps,
reverts or fixes each trimmed question. In the end the right option is at least tied for the
longest in 100 of 320 questions; 62 still have a visibly longer wrong option. Steps are cached in
`.generated/tests/<Subject>/<Section> <hash>/` (`draft`, `final`, `trimmed`, `trim-checked`),
and `render()` writes `.generated/tests/<Subject>/MCQs – <Section>.md`, which was copied into the
Obsidian folder. One hand edit, in its `trim-checked.json`: Vision MCQ 2 Q10 (V4) had the only
four-item right option.

The `# Mock Exam` section, at the end of the Neurophysiology index, holds `Neurophysiology Mock
Exam` (2026-12-07, `mode: exam`): the 45 questions of the SI209 repeat paper of 2014/15 (the
sample above) in its order and wording, spelling slips fixed, then five more on topics it misses
(hunger, exercise and BDNF, depression, the corticospinal tract, Alzheimer disease), 50 in all,
the length the author expects the exam to be. The paper has no key, so the answers were worked
out from this year's slides, and the explanations say where a statement comes from the 2014/15
course rather than the slides (septal rage, the 21 to 41 °C tolerance, the infant comparison,
outer hair cells focusing on part of a sound). Q34 prints "la nociceptors": read as Ia, which
makes it the incorrect statement. Q5 is (a), the N1 slowing to 4 to 6 Hz, not "None".

- **Options appear in the order written**; nothing shuffles them, so spread the right answers
  over the letters when writing a test. The cardiovascular `MCQ 1`–`3` arrived with the right
  answer first in 63 of 72 questions and had their option lines moved (not retyped) to about
  six per letter; option sets with a natural order (figure letters, numbers) keep it. Avoid
  cycles too: the training `MCQ 2`, `3` and `9` arrived reading A B C D A B C D… and had a few
  right answers moved to other letters, keeping each letter's count. A figure
  shared by several questions goes after a `---`, or the previous question's explanation
  swallows it (the Sample does this before question 11).
- **Option length gives answers away too.** The pulmonary tests arrived with the right option
  the longest in 95 of 180 questions, often twice as long, carrying detail that belongs in the
  explanation. On 2026-11-07, 40 of them were evened out (right answers kept their letter): the
  right option was cut to its point and the detail moved into the explanation, and in 19 a
  wrong option became the longest, built from a neighbouring fact the explanation rules out.
  The cardiovascular `MCQ 1`–`3` had it longest in 45 of 72, though rarely by much, and 19 were
  trimmed the same way (26 of 72 now). The training `MCQ 1`–`10` arrived with it longest in 52
  of 100 and went up evened out: 25 trimmed, 12 of them with a longer wrong option (28 of 100).
  The lecturers' Samples keep their wording. Write new tests the same way.

- **One plugin, two halves.** `category: ["transformer", "component"]`: the loader instantiates
  `index.js`'s default export (`PracticeTestTransformer`, `transformer.js`) and loads the
  component from `./components`. The component renders nothing; it carries the CSS and the
  inline script.
- **Build time** (`transformer.js`, an `htmlPlugins` rehype step at order 95, so after OFM has
  rewritten checkboxes to `input.checkbox-toggle` and after KaTeX): a top-level heading whose
  section (up to the next heading or `hr`) contains a `.contains-task-list` becomes a
  `section.pt-question`. The heading stays (class `pt-stem`, keeps its id), options become
  `button.pt-option`s in a `div[role=group]`, the explanation goes in a `div.callout.pt-feedback`
  (plain quotes unwrapped) that starts `hidden`. `data-pt-answer` holds the right indexes and
  `data-pt-id` a hash of the question's text (`-2`, `-3` on identical questions). A `.pt-bar`
  goes before the first heading, a `.pt-results` box after the questions, and GFM's footnotes
  section after that (otherwise the last explanation would swallow it). Only `[x]` is right
  (OFM marks `[-]`, `[/]` and the like as checked too; they're read as wrong, with a warning).
  A button can only hold inline content, so in options links are unwrapped to text and blocks
  (sub-lists, quotes, code) are left out with a warning; questions with no `[x]` stay plain
  lists. Option parsing copies nodes, so a list that isn't a question is output untouched.
  When every option is a single capital letter (points on a figure, as in the PV-loop
  questions), each button shows only that letter as its badge, so the badge and the verdict
  ("the answer is D") name the point; positional letters there read "B C", "C D" and named
  the wrong point.
- **Markup avoids `p` and `li`.** `custom.scss` styles `article p` (justified) and `article li`
  (margins), and unlayered rules beat the plugin's layered CSS whatever the specificity. For the
  same reason the question's size on the page is set in `custom.scss`, where
  `.center > article .pt-stem` outranks `.center > article h2`; the plugin CSS sizes it
  elsewhere (popovers).
- **In the browser** (`practice-test.inline.js`): same lifecycle as the narration player (set up
  on `nav`, one delegated click listener on the content with an `AbortController`, torn down in
  `addCleanup`). Answers are stored per page in `localStorage["practice-test:<pathname>"]` as
  `{ <data-pt-id>: [indexes] }`, so editing a question forgets only its answer, and a `storage`
  listener keeps two tabs of the same test in step. A single-answer question locks on the first
  click; with several `[x]` the options toggle until "Check answer". Each question has a
  `role=status` element that announces its verdict (and, for the last one, the final score);
  `.pt-score` is deliberately not live, since it also changes on load. Right and wrong use the
  success and failure callout colours, with darker fills behind the white letters for contrast.
  Popovers and search previews show the questions inert, without bar, results or Check button.
- **Exam mode** (`mode: exam` beside `type: test`; `isExam()`): the author wanted the final
  tests to feel like the exam, with only the result and the explanations of the errors at the
  end. The transformer marks the bar `data-pt-mode="exam"` and the questions `.pt-exam`, drops
  the Check button, and ends the page with `.pt-exam-results` (Finish, `.pt-grade`,
  `.pt-review`, Retake, a `role=status` line). `setupExam()` keeps picks in
  `localStorage["practice-exam:<pathname>"]` as `{ answers, finished }`, apart from practice
  answers. Before Finish a pick is only `.pt-picked` (changeable, a second click clears it) and
  the bar counts answers; Finish (confirming if some are blank, which count as wrong) marks every
  question right/wrong in place, explanations stay hidden there, and the results show the
  percentage in its University of Galway honours band (`BANDS`: First ≥ 70, 2.1 ≥ 60,
  2.2 ≥ 50, Third ≥ 45, Pass ≥ 40, Fail; colours set per band for light and dark themes), a
  message picked by score from the band's list, and only the wrong or blank questions with
  their explanation cloned from the hidden callout (links kept; cloned links get no popover).
- **Several tests in one note** (practice mode only): when the note's top heading level sits
  above the questions' headings (`# MCQ 1` over `## question`; the build moves a note's top
  heading to h2, so the transformer finds the level with `testLevel()`, not by tag), each such
  heading is followed by a `section.pt-test` with its own bar, numbering from 1, results and
  saved answers (`practice-test:<pathname>#<heading id>`); "Start again" clears only that test.
  No other practice test mixes heading levels, so they are unchanged.
- **Not built:** numeric questions (`answer:`/`tolerance:` lines were the original sketch).

## Checking a change

1. `npm run content`: read the per-subject summary and warnings (dropped embeds, missing
   index).
2. `npm run site`: it must finish without errors.
3. For visual changes, `npm run serve` and look at a topic page, a Concepts page, the subject
   index, and a phone-width viewport. Hover a link to check popovers. For the practice test,
   answer a question, reload, and navigate away and back.
