#!/usr/bin/env node
// Writes the practice tests of one index section (a `#` heading) from the lecture slides with
// Claude: a writer, then a reviewer that checks every question against the slides and fixes it.
//   node scripts/write-tests.mjs "<Subject>" "<Section>" --slides a.pdf [--slides b.pdf ...]
//     [--sample paper.pdf] [--tests 4] [--questions 10] [--effort high] [--dry]
// Questions come from the slides only. The writer also gets an outline of the section's notes
// (their headings and highlighted terms) to link each explanation to `[[Note#Heading]]`.
// The right answers' letters are assigned here, evenly and without runs, so the tests don't
// lean on one letter. Prints mechanical checks (letters, the right option being the longest,
// links that don't resolve) and writes `MCQs – <Section>.md` to .generated/tests/<Subject>/,
// one `# MCQ n` heading per test, for the practice-test plugin. Steps are cached there too.
// Needs CLAUDE_PROXY_API_KEY (and CLAUDE_PROXY_BASE_URL) in .env, like write-narration.mjs.

import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..")
const MODEL = "claude-opus-5-5"
const LETTERS = ["A", "B", "C", "D"]

const args = process.argv.slice(2)
const take = (flag, fallback) => {
  const at = args.indexOf(flag)
  return at >= 0 ? args.splice(at, 2)[1] : fallback
}
const slides = []
for (let i; (i = args.indexOf("--slides")) >= 0; ) slides.push(args.splice(i, 2)[1])
const sample = take("--sample", null)
const nTests = Number(take("--tests", 4))
const nQuestions = Number(take("--questions", 10))
const effort = take("--effort", "high")
const dry = args.includes("--dry") && args.splice(args.indexOf("--dry"), 1)
const [subject, section] = args
if (!subject || !section || !slides.length)
  fail('usage: node scripts/write-tests.mjs "<Subject>" "<Section>" --slides deck.pdf ...')

loadDotEnv()
const KEY = process.env.CLAUDE_PROXY_API_KEY
const BASE = (process.env.CLAUDE_PROXY_BASE_URL || "https://api.anthropic.com").replace(/\/$/, "")
if (!KEY) fail("CLAUDE_PROXY_API_KEY is not set (put it in .env)")

const outline = sectionOutline()
const pdfs = slides.map((file) => ({ name: path.basename(file), data: fs.readFileSync(file) }))
const samplePdf = sample && { name: path.basename(sample), data: fs.readFileSync(sample) }
const hash = crypto.createHash("sha1")
for (const p of [...pdfs, samplePdf].filter(Boolean)) hash.update(p.name).update(p.data)
hash.update(outline.text).update(JSON.stringify({ nTests, nQuestions, effort }))
const cache = path.join(ROOT, ".generated/tests", subject, `${section} ${hash.digest("hex").slice(0, 8)}`)
fs.mkdirSync(cache, { recursive: true })

const plan = answerPlan()
const planText = plan
  .map((letters, t) => `MCQ ${t + 1}: ${letters.map((l, q) => `${q + 1}${l}`).join(" ")}`)
  .join("\n")

// Everything up to the slides is the same in both requests, so the second reads it from cache.
const SYSTEM = `You write and review multiple-choice exam questions for a university neurophysiology module (University of Galway, MSc Exercise Physiology). You work only from the lecture slides you are given. British and Irish spelling.`
const documents = [
  ...(samplePdf
    ? [
        {
          type: "document",
          title: `SAMPLE PAPER: ${samplePdf.name}`,
          source: { type: "base64", media_type: "application/pdf", data: samplePdf.data.toString("base64") },
        },
      ]
    : []),
  ...pdfs.map((p, i) => ({
    type: "document",
    title: `SLIDES: ${p.name}`,
    source: { type: "base64", media_type: "application/pdf", data: p.data.toString("base64") },
    ...(i === pdfs.length - 1 ? { cache_control: { type: "ephemeral" } } : {}),
  })),
]

const FORMAT = `Return only JSON, no prose around it, in this shape:
{"tests":[{"questions":[{"stem":"...","options":["...","...","...","..."],"answer":0,"slide":"<slide file name> p.<page>","explanation":"...","link":"<Note title>#<Heading>"}]}]}
"answer" is the index (0 to 3) of the one right option. "slide" names where the slides support the answer. "link" is a note title and one of its headings exactly as the outline writes them, joined by "#", or just the note title when no heading fits.`

const RULES = `What the tests are for: ${nTests} practice tests of ${nQuestions} questions each (${nTests * nQuestions} in all) on the "${section}" part of the module, for students preparing for the end-of-semester MCQ exam.

Source of every fact: the lecture slides (the documents titled SLIDES). Every question, every option and every explanation must rest on what the slides show, in text or in a figure. Do not use outside knowledge or the outline's wording as a source of facts; the outline below is only there to choose links. A fact that is not on the slides is not tested.

Style and topic choice: imitate the SAMPLE PAPER closely. It is a past paper of this module by the same lecturers. Take from it:
- Its stem forms, in about its proportions: "Regarding X, which of the following statements is TRUE?" / "FALSE?" / "INCORRECT?" (the key word in capitals), short direct recall ("In the ear, which ossicle is in contact with the tympanic membrane?"), incomplete stems that the options finish ("Rods" / "Metabotropic receptors:"), a short clinical vignette now and then (like Joe's stroke), sequences of steps joined by arrows (like the inverse stretch reflex), and occasional "None of the above are correct", "All of the above are TRUE" or "BOTH a and b are true" options.
- Its choice of topics: named structures and what they do, cell types, receptors and channels, numbers the slides give, mechanisms in order, pairs that students confuse, and what a lesion or disease causes.
- Its level: mostly direct knowledge of the slides, some application.
Write new questions; do not copy the sample's questions.

Coverage: spread the ${nTests * nQuestions} questions over all the slide decks and the whole range of each, roughly in proportion to how much each topic gets on the slides. Each test should range over the section like a short paper of its own, not one test per lecture. No two questions may test the same fact, even reworded.

Each question has exactly four options and exactly one right answer, which a student who knows the slides can tell apart with certainty. Options are written without letters ("a)").

Avoid the usual MCQ design errors. These matter as much as accuracy:
- Length and detail: the right option must not be longer, more precise, more qualified or better explained than the others. Make all four options about the same length and build, and put detail in the explanation, not in the option. Across each test, the right option may be the longest in no more than three of the ten questions.
- In TRUE questions the three wrong statements are clearly wrong by the slides; in FALSE or INCORRECT questions the three true statements are plainly true by the slides, and the false one is made false by one meaningful change (a swapped structure, direction, number or fibre type), as the sample does, and is not longer than the rest.
- No grammatical cues (a or an, singular or plural, a verb that only fits one option), no word from the stem echoed only in the right option, no "always" or "never" used only in wrong options, no options that overlap or include each other, no two options that mean the same, no joke or absurd distractors. Distractors should be facts or terms from the same slides that a half-prepared student would pick.
- "None of the above", "All of the above" and "BOTH a and b" options always go last, as option D. Use them sparingly and only when every option they refer to can be judged from the slides.

Position of the right answer: the right option of each question must be at the letter assigned here (A is options[0], D is options[3]). Write the question so that the right answer sits there naturally; options with a natural order (numbers, steps) keep that order, so choose values that put the right one at its letter. An "All/None of the above" option can only be right when the assigned letter is D.
${planText}

Explanations: one to three short sentences that say why the right answer is right, using the slides, and where useful why the most tempting wrong option is wrong. No "the slide says", no letters ("option B"), no Markdown, no links in the text.

Writing: plain text; symbols as the sample uses them (Na+, K+, Ca2+, Cl-, α, β, γ, →) are fine. No Markdown, no asterisks, no square brackets.

Outline of the notes of this section, for choosing links only (headings, with some highlighted terms after each):
${outline.text}`

if (dry) {
  console.log(`${outline.text}\n\n${planText}\n\ncache: ${path.relative(ROOT, cache)}`)
  process.exit(0)
}

const draftFile = path.join(cache, "draft.json")
const finalFile = path.join(cache, "final.json")
let draft = readJson(draftFile)
if (!draft) {
  draft = await ask(
    `${RULES}\n\nWrite the ${nTests} tests now.\n\n${FORMAT}`,
    `${section} / writer`,
  )
  fs.writeFileSync(draftFile, JSON.stringify(draft, null, 2))
}
let final = readJson(finalFile)
if (!final) {
  const report = checks(draft).join("\n") || "none"
  final = await ask(
    `${RULES}

You are now the reviewer. Below is a draft of the ${nTests} tests by another writer. Check every question against the slides and the rules above, and fix what is wrong by editing it:
1. Is the marked answer right by the slides, and is every other option wrong by them (or, for FALSE/INCORRECT stems, true by them)? Could a careful student argue for a second answer? Rewrite or replace a question that fails; never keep a fact that is not on the slides.
2. Design errors: compare the four options of each question for length, detail, qualification and grammar. Shorten a right option that stands out, or lengthen the wrong ones with plausible content from the slides. Check the other cues in the rules.
3. Style: does it read like the sample paper? Fix stems that are wordy or unlike it.
4. Overlap and coverage across all ${nTests * nQuestions} questions: replace questions that test the same fact as another, and even out coverage of the slide decks.
5. Explanations: brief, accurate, from the slides. Links: an exact note title and heading from the outline that covers the point; pick the most specific heading.
Keep each right answer at its assigned letter. Mechanical checks of the draft flagged:
${report}

Draft:
${JSON.stringify(draft)}

Return the complete revised tests, all ${nTests * nQuestions} questions, plus a "changes" array of short strings saying what you changed and why.
${FORMAT.replace('{"tests"', '{"changes":["..."],"tests"')}`,
    `${section} / reviewer`,
  )
  fs.writeFileSync(finalFile, JSON.stringify(final, null, 2))
}

for (const c of final.changes ?? []) console.log(`  change: ${c}`)

// Told to keep the right option from being the longest, writers overshoot: an option that is
// clearly the longest is then almost never the right one (3 of 105 in the first Neurophysiology
// run), a cue of its own ("rule out the long one"). Making right options longer brought other
// cues, so the balancing step only trims a wrong option that stands out as the longest, until
// it is within about a tenth of the next one.
const balancedFile = path.join(cache, "trimmed.json")
let balanced = readJson(balancedFile)
if (!balanced) {
  const targets = balanceTargets(final)
  if (!targets.length) balanced = final
  else {
    const edits = await ask(
      `${RULES}

The ${nTests} tests below are final apart from one thing. In the questions listed here, one wrong option is clearly longer than all the others. Across the tests an option that stands out as the longest is almost never the right one, so students would learn to rule it out. For each listed question, rewrite only that wrong option more concisely so that it no longer stands out: about as long as the next longest option, or shorter.
${targets.map((t) => `- ${t.id}: shorten option ${t.letter}`).join("\n")}

How to edit: keep the option's meaning, its build and register parallel to the other options, and keep it wrong by the slides and as tempting as before (it must not become vaguer, sillier or different in kind). Use the slides' own terms. Do not touch the right option or the stem. If an option cannot be shortened without spoiling it, leave the question out of your answer.

Tests:
${JSON.stringify(final.tests.map((t, ti) => ({ test: ti + 1, questions: t.questions.map((q, qi) => ({ id: `MCQ ${ti + 1} Q${qi + 1}`, stem: q.stem, options: q.options, answer: q.answer, explanation: q.explanation })) })))}

Return only JSON: {"tests":[],"edits":[{"id":"MCQ 1 Q3","options":["...","...","...","..."],"explanation":"..."}]}, "tests" an empty array, one entry per question you edited, with all four options; give the explanation only if it needed changing.`,
      `${section} / trim`,
    )
    balanced = structuredClone(final)
    for (const e of edits.edits ?? []) {
      const m = String(e.id).match(/MCQ (\d+) Q(\d+)/)
      const q = m && balanced.tests[m[1] - 1]?.questions[m[2] - 1]
      if (!q || !Array.isArray(e.options) || e.options.length !== 4) continue
      if (e.options[q.answer] !== q.options[q.answer]) continue // the right option stays as it was
      q.options = e.options
      if (e.explanation) q.explanation = e.explanation
    }
  }
  fs.writeFileSync(balancedFile, JSON.stringify(balanced, null, 2))
}
// Length edits can trade one cue for another (only the right option keeps a step the others
// lost, numbers spelled out to pad them). A last look at each edited question keeps, reverts or
// fixes the edit.
const checkedFile = path.join(cache, "trim-checked.json")
let checked = readJson(checkedFile)
if (!checked) {
  const pairs = []
  final.tests.forEach((t, ti) =>
    t.questions.forEach((q, qi) => {
      const b = balanced.tests[ti].questions[qi]
      if (JSON.stringify(q.options) !== JSON.stringify(b.options))
        pairs.push({ id: `MCQ ${ti + 1} Q${qi + 1}`, stem: q.stem, answer: q.answer, before: q.options, after: b.options, explanation: b.explanation })
    }),
  )
  if (!pairs.length) checked = balanced
  else {
    const verdicts = await ask(
      `${RULES}

Another editor shortened a wrong option in each question below, because it stood out as clearly the longest and such options were almost never right across the tests. Judge each edit against the slides and the rules. Keep it if the question is at least as good as before. Revert it if the edit added a new cue (for example only the right option keeps a step, word or form the others lost; one option now differs in kind, format or number style from the rest; numbers spelled out or padded unnaturally) or reads less naturally than the sample paper, or if any option is now wrong by the slides where it should be right, or arguably right where it should be wrong. A trimmed wrong option that is now vaguer, less tempting or no longer parallel to the others is a fault too. Fix it yourself if a small change keeps it from standing out without those faults. Being the longest is not in itself a fault for the right option.

${JSON.stringify(pairs)}

Return only JSON: {"tests":[],"verdicts":[{"id":"MCQ 1 Q3","verdict":"keep|revert|fix","options":["...","...","...","..."],"explanation":"...","why":"..."}]}, one entry per question; give options (and the explanation if it changes) only for "fix".`,
      `${section} / edit check`,
    )
    checked = structuredClone(balanced)
    for (const v of verdicts.verdicts ?? []) {
      const m = String(v.id).match(/MCQ (\d+) Q(\d+)/)
      if (!m) continue
      const [ti, qi] = [m[1] - 1, m[2] - 1]
      const q = checked.tests[ti]?.questions[qi]
      if (!q) continue
      if (v.verdict === "revert") checked.tests[ti].questions[qi] = structuredClone(final.tests[ti].questions[qi])
      else if (v.verdict === "fix" && Array.isArray(v.options) && v.options.length === 4) {
        q.options = v.options
        if (v.explanation) q.explanation = v.explanation
      }
      console.log(`  ${v.id}: ${v.verdict}${v.why ? ` (${v.why})` : ""}`)
    }
  }
  fs.writeFileSync(checkedFile, JSON.stringify(checked, null, 2))
}
final = checked
const problems = checks(final)
for (const p of problems) console.log(`  check: ${p}`)
const out = path.join(ROOT, ".generated/tests", subject, `MCQs – ${section}.md`)
fs.writeFileSync(out, render(final))
console.log(`${section}: wrote ${path.relative(ROOT, out)} (${problems.length} checks flagged)`)

// --- helpers ---

// The headings of the notes the index lists under `# <section>`, with highlighted terms.
function sectionOutline() {
  const dir = path.join(ROOT, "vault", subject)
  const index = fs.readFileSync(path.join(dir, `${subject}.md`), "utf8").split("\n")
  const start = index.findIndex((l) => l.replace(/^#\s+/, "").trim() === section && /^#\s/.test(l))
  if (start < 0) fail(`no "# ${section}" heading in ${subject}.md`)
  let end = index.findIndex((l, i) => i > start && /^#\s/.test(l))
  if (end < 0) end = index.length
  const names = []
  for (const line of index.slice(start, end))
    for (const m of line.matchAll(/\[\[([^\]|#]+)/g)) if (!names.includes(m[1].trim())) names.push(m[1].trim())
  const notes = new Map()
  const parts = []
  for (const name of names) {
    const file = path.join(dir, `${name}.md`)
    if (!fs.existsSync(file) || name.startsWith("MCQs – ")) continue
    const headings = []
    let current = null
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      const h = line.match(/^#{1,6}\s+(.*?)\s*$/)
      if (h) {
        current = { text: h[1].replace(/\*\*/g, ""), terms: [] }
        headings.push(current)
      } else if (current)
        for (const m of line.matchAll(/==([^=]+)==/g))
          if (current.terms.length < 6) current.terms.push(m[1].replace(/\[\[[^\]|]*\|?([^\]]*)\]\]/g, "$1").replace(/\*\*/g, ""))
    }
    const kept = headings.filter((h) => !/^(summary|key numbers)/i.test(h.text))
    notes.set(name, new Set(headings.map((h) => h.text)))
    parts.push(
      `- ${name}\n` +
        kept.map((h) => `  - #${h.text}${h.terms.length ? ` (${h.terms.join("; ")})` : ""}`).join("\n"),
    )
  }
  return { text: parts.join("\n"), notes }
}

// Letters of the right answers: per test as even as possible, each letter used equally over
// all tests, no letter three times in a row and no A B C D cycle. Seeded by the section name.
function answerPlan() {
  let seed = parseInt(crypto.createHash("md5").update(section).digest("hex").slice(0, 8), 16)
  const rand = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648)
  const tests = []
  for (let t = 0; t < nTests; t++) {
    const counts = LETTERS.map((_, k) => Math.floor(nQuestions / 4) + ((k - t + 4) % 4 < nQuestions % 4 ? 1 : 0))
    for (;;) {
      const bag = counts.flatMap((n, k) => Array(n).fill(LETTERS[k]))
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1))
        ;[bag[i], bag[j]] = [bag[j], bag[i]]
      }
      const s = bag.join("")
      if (/(.)\1\1/.test(s) || /ABCD|DCBA|ABC|BCD/.test(s)) continue
      tests.push(bag)
      break
    }
  }
  return tests
}

// Questions where a wrong option stands out as the longest (more than a tenth longer than the
// next), with the letter of that option.
function balanceTargets(data) {
  return data.tests.flatMap((t, ti) =>
    t.questions.flatMap((q, qi) => {
      const lens = q.options.map((o) => o.length)
      const sorted = [...lens].sort((a, b) => b - a)
      const top = lens.indexOf(sorted[0])
      return sorted[0] > 1.1 * sorted[1] && top !== q.answer
        ? [{ id: `MCQ ${ti + 1} Q${qi + 1}`, letter: LETTERS[top] }]
        : []
    }),
  )
}

function checks(data) {
  const problems = []
  const tests = data?.tests ?? []
  if (tests.length !== nTests) problems.push(`${tests.length} tests instead of ${nTests}`)
  const stems = new Map()
  tests.forEach((test, t) => {
    const qs = test.questions ?? []
    if (qs.length !== nQuestions) problems.push(`MCQ ${t + 1} has ${qs.length} questions`)
    let longest = 0
    qs.forEach((q, i) => {
      const where = `MCQ ${t + 1} Q${i + 1}`
      if (!Array.isArray(q.options) || q.options.length !== 4) return problems.push(`${where}: not 4 options`)
      if (![0, 1, 2, 3].includes(q.answer)) return problems.push(`${where}: answer ${q.answer}`)
      const want = plan[t]?.[i]
      if (want && LETTERS[q.answer] !== want)
        problems.push(`${where}: right answer at ${LETTERS[q.answer]}, assigned ${want}`)
      const lens = q.options.map((o) => o.length)
      const others = lens.filter((_, k) => k !== q.answer)
      if (lens[q.answer] > Math.max(...others)) {
        longest++
        const ratio = lens[q.answer] / (others.reduce((a, b) => a + b, 0) / 3)
        if (ratio > 1.4) problems.push(`${where}: right option ${ratio.toFixed(1)}× the others' length`)
      }
      const key = q.stem.toLowerCase().replace(/\W+/g, " ").trim()
      if (stems.has(key) && !/which of the following/.test(key)) problems.push(`${where}: same stem as ${stems.get(key)}`)
      stems.set(key, where)
      const [note, heading] = String(q.link ?? "").split("#")
      if (!outline.notes.has(note)) problems.push(`${where}: link to unknown note "${note}"`)
      else if (heading && !outline.notes.get(note).has(heading))
        problems.push(`${where}: "${note}" has no heading "${heading}"`)
      if (/[[\]*_]{1}/.test(q.stem + q.options.join("") + q.explanation))
        problems.push(`${where}: Markdown characters in the text`)
    })
    if (longest > 4) problems.push(`MCQ ${t + 1}: right option is the longest in ${longest} of ${qs.length}`)
  })
  return problems
}

function render(data) {
  const lines = [
    "---",
    "type: test",
    "---",
    `${nTests} practice tests of ${nQuestions} questions on ${section}, written from the lecture slides in the style of the module's past paper. Each answer comes with a short explanation and the note and section that cover it.`,
    "",
  ]
  data.tests.forEach((test, t) => {
    lines.push(`# MCQ ${t + 1}`, "")
    for (const q of test.questions) {
      lines.push(`## ${q.stem.trim()}`, "")
      q.options.forEach((o, k) => lines.push(`- [${k === q.answer ? "x" : " "}] ${o.trim()}`))
      const link = q.link ? ` See [[${q.link}]].` : ""
      lines.push("", `> ${q.explanation.trim()}${link}`, "")
    }
  })
  return lines.join("\n")
}

async function ask(prompt, label) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const text = await call(prompt, label)
    try {
      const json = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1))
      if (Array.isArray(json.tests)) return json
      throw new Error("no tests array")
    } catch (e) {
      console.log(`${label}: unreadable JSON (${e.message}), asking again`)
    }
  }
  fail(`${label}: no usable answer`)
}

async function call(prompt, label) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    const t0 = Date.now()
    try {
      const res = await fetch(`${BASE}/v1/messages`, {
        method: "POST",
        headers: {
          "x-api-key": KEY,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 128000,
          thinking: { type: "adaptive" },
          output_config: { effort },
          stream: true,
          system: SYSTEM,
          messages: [{ role: "user", content: [...documents, { type: "text", text: prompt }] }],
        }),
      })
      if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 300)}`)
      let buf = ""
      let text = ""
      let stop = null
      let usage = {}
      const dec = new TextDecoder()
      for await (const chunk of res.body) {
        buf += dec.decode(chunk, { stream: true })
        let i
        while ((i = buf.indexOf("\n\n")) >= 0) {
          const data = buf
            .slice(0, i)
            .split("\n")
            .find((l) => l.startsWith("data:"))
          buf = buf.slice(i + 2)
          if (!data) continue
          let ev
          try {
            ev = JSON.parse(data.slice(5))
          } catch {
            continue
          }
          if (ev.type === "message_start") usage = { ...usage, ...ev.message?.usage }
          if (ev.type === "content_block_delta" && ev.delta?.type === "text_delta") text += ev.delta.text
          if (ev.type === "message_delta") {
            stop = ev.delta?.stop_reason
            usage = { ...usage, ...ev.usage }
          }
          if (ev.type === "error") throw new Error(JSON.stringify(ev.error))
        }
      }
      if (stop !== "end_turn" || !text.trim()) throw new Error(`stopped (${stop}), ${text.length} chars`)
      const secs = Math.round((Date.now() - t0) / 1000)
      console.log(
        `${label}: done in ${secs} s (input ${usage.input_tokens ?? "?"}, cached ${usage.cache_read_input_tokens ?? 0}, output ${usage.output_tokens ?? "?"})`,
      )
      return text.trim()
    } catch (e) {
      console.log(`${label}: attempt ${attempt} failed: ${e.message}`)
      if (attempt === 4) throw e
      await new Promise((r) => setTimeout(r, 20000 * attempt))
    }
  }
}

function readJson(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"))
  } catch {
    return null
  }
}

function loadDotEnv() {
  const file = path.join(ROOT, ".env")
  if (!fs.existsSync(file)) return
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/)
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2")
  }
}

function fail(message) {
  console.error(message)
  process.exit(1)
}
