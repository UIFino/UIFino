import { tmpdir } from 'node:os'
import { join } from 'node:path'

export const meta = {
  name: 'video-entry-batch',
  description: 'Write, gate, independently review and fix a batch of video reference entries (sonnet agents, 2 at a time)',
  whenToUse: 'After vbrief.mjs has scaffolded entries with BRIEF.md; pass entry ids as args.ids. Ids in args.resume already have work and a REVIEW.md: they skip the writer and continue from the review.',
  phases: [
    { title: 'Write', detail: 'one writer per entry builds SPEC, project, PROMPT and passes the gate' },
    { title: 'Review', detail: 'independent read-only reviewer writes REVIEW.md' },
    { title: 'Fix', detail: 'fresh fixer addresses P0/P1, then a re-review' },
  ],
}

const ids = Array.isArray(args?.ids) ? args.ids : []
const resume = new Set(Array.isArray(args?.resume) ? args.resume : [])
const maxFixRounds = typeof args?.maxFixRounds === 'number' ? args.maxFixRounds : 2
const concurrency = typeof args?.concurrency === 'number' ? Math.max(1, args.concurrency) : 2
const ROOT = process.env.UIFINO_ROOT || process.cwd()
const TEMP_ROOT = process.env.UIFINO_TEMP_DIR || tmpdir()
const layerOf = (id) => id.split('-')[0]
const dirOf = (id) => `content/videos/${layerOf(id)}s/${id}`
const absDirOf = (id) => join(ROOT, 'content', 'videos', `${layerOf(id)}s`, id)

// The machine runs the gates, so only `concurrency` agents work at once; the gate itself
// also queues heavy steps machine-wide.
let active = 0
const waiting = []
async function run(prompt, opts) {
  while (active >= concurrency) await new Promise((resolve) => waiting.push(resolve))
  active += 1
  try {
    return await agent(prompt, opts)
  } finally {
    active -= 1
    const next = waiting.shift()
    if (next) next()
  }
}

const WORK = {
  type: 'object',
  properties: {
    gatePassed: { type: 'boolean' },
    gateErrors: { type: 'integer' },
    weakest: { type: 'array', items: { type: 'string' } },
    notes: { type: 'string' },
  },
  required: ['gatePassed', 'gateErrors', 'weakest', 'notes'],
}
const VERDICT = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['PASS', 'REJECT'] },
    p0: { type: 'array', items: { type: 'string' } },
    p1: { type: 'array', items: { type: 'string' } },
    suggestions: { type: 'array', items: { type: 'string' } },
  },
  required: ['verdict', 'p0', 'p1', 'suggestions'],
}

const RULES = (id) => `Rules:
- Work from ${ROOT} in bash. Write only inside ${dirOf(id)}/ (no temp copies of the entry anywhere under content/videos).
- Gate: \`node .agents/skills/uifino-video-crafter/scripts/vgate.mjs ${dirOf(id)}\`. It runs the heavy parts in the local toolchain by itself; the machine runs one heavy job at a time, so when it prints "waiting for ..." it is queued behind another writer: keep waiting. Run it in the foreground with a 10-minute tool timeout, never in the background. Use \`--no-render\` while iterating and \`--at=t1,t2,...\` stills at every fast move or transition (images land in .gate/sheets/at/). Look at the images with the Read tool and judge honestly whether a frame looks AI-generated. Finish with one full gate run with render and 0 errors; fix every warning or justify it in SPEC.md under 「已知取舍」.
- The PNG stills are browser screenshots; the video is rendered frame by frame and can differ. Before you finish, pull two or three frames out of .gate/draft.mp4 with ffmpeg into ${join(TEMP_ROOT, 'vwrite', id)}/ (a folder of your own, create it first: the session scratchpad is shared and holds other files) and check full-bleed layers reach every edge and fast moves really smear.
- Follow SKILL.md rules 6 and 10: local @font-face fonts from the curated list, no explanatory comments in project code (one 来源/licence header line per file at most), every param in entry.json wired as a composition variable or documented exactly in SPEC.md, SPEC numbers identical to the code. Set entry.json canvas.duration to the brief's duration.
- If a single gate command takes longer than 10 minutes, queue time included, stop and report it instead of waiting. At most about 8 gate runs.
- No git operations, no npm installs, do not touch other entries, scripts or SKILL.md.`

const writerPrompt = (id) => `You are a writer in our video reference-library pipeline. Produce one entry end to end: ${absDirOf(id)} (already scaffolded; its BRIEF.md, in Chinese, is your task).

Read first, in this order:
1. ${join(ROOT, '.agents', 'skills', 'uifino-video-crafter', 'SKILL.md')} — follow section 4 step by step; section 3 is the visual law; section 10 lists mistakes earlier writers made.
2. The entry's BRIEF.md.
3. ${join(ROOT, '.agents', 'skills', 'hyperframes', 'SKILL.md')}, then its ${join('references', 'format.md')}, ${join('references', 'motion.md')} and ${join('references', 'look.md')}.
4. ${join(ROOT, 'docs', '调研', '视频画面去AI味.md')} sections 2 and 3.
5. The catalog items the brief names, in ${join(ROOT, '.agents', 'skills', 'hyperframes', 'catalog.json')} — borrow the technique only.

Write SPEC.md before building. End with PROMPT.md (两段：照抄复刻 / 只学手法), complete entry.json with status review. Plain Chinese in the docs.

${RULES(id)}

Return: whether the final full gate passed, its error count, the two weakest points of the result, and short notes on any problem with the manual or scripts.`

const reviewerPrompt = (id, round) => `You are the independent, read-only reviewer for one video reference entry: ${absDirOf(id)}. Someone else wrote it; judge it cold.${round > 0 ? ` This is re-review round ${round}: the writer appended 「修改记录」 to REVIEW.md after the previous review.` : ''}

Read SKILL.md sections 3, 5 and 10 (${join(ROOT, '.agents', 'skills', 'uifino-video-crafter', 'SKILL.md')}), ${join(ROOT, '.agents', 'skills', 'hyperframes', 'references', 'review.md')} and ${join('references', 'motion.md')}, then the entry's BRIEF.md, SPEC.md, entry.json, PROMPT.md, NOTICE.md and project source, then ${join('.gate', 'report.md')} and every image in .gate/. Also extract frames from ${join('.gate', 'draft.mp4')} with ffmpeg (on PATH) into a temp folder OUTSIDE the repo (e.g. ${join(TEMP_ROOT, 'vreview', id)}/): a 0.25 s tiled sheet plus single frames around the fast moments. Look at them; the video frames are the truth when they differ from the PNG stills.

Judge in this order: 1) does any frame look AI-generated, cheap or template-like (exact second, exact element); 2) could a user's AI replicate it from SPEC.md and PROMPT.md alone — numbers complete and equal to the code, variables really wired; 3) does it do what BRIEF.md asked within the manual's rules.

${round > 0 ? 'Rewrite REVIEW.md: first line exactly `结论：PASS` or `结论：REJECT`, then a 「复评」 section (earlier issues resolved or not, new issues), then keep the earlier history below.' : 'Write REVIEW.md: first line exactly `结论：PASS` or `结论：REJECT` (REJECT if any P0), then issues graded P0 / P1 / P2 each with second and element, then at most 3 concrete fixes.'} Plain Chinese, no scores. Write only REVIEW.md; no gate runs, no git.

Return the verdict, the P0 and P1 issues (one line each), and your fix suggestions.`

const fixerPrompt = (id, round, resumed) => `You are fixing one video reference entry after review: ${absDirOf(id)}. Read REVIEW.md in that folder first (the latest verdict is on its first line), then SKILL.md sections 3, 4 and 10 (${join(ROOT, '.agents', 'skills', 'uifino-video-crafter', 'SKILL.md')}), BRIEF.md, SPEC.md and the project.${resumed ? ' An earlier fixer may have stopped half way through, so the project can be ahead of REVIEW.md: check the files against the review before changing anything.' : ''} Fix every P0 and P1; fix P2 when cheap. Keep everything the reviewer said works. Update SPEC.md, PROMPT.md and entry.json so they match the code, keep status review, and append a 「修改记录 ${resumed ? '续修' : `第 ${round} 轮`}」 section at the end of REVIEW.md listing what changed and how you verified it (do not edit the reviewer's text). Never claim a fix you have not seen work in the rendered video.

${RULES(id)}

Return whether the final full gate passed, its error count, the two weakest remaining points, and notes.`

phase('Write')
const results = await pipeline(
  ids,
  (id) => resume.has(id)
    ? run(fixerPrompt(id, 0, true), { label: `resume:${id}`, phase: 'Fix', schema: WORK, model: 'sonnet' })
    : run(writerPrompt(id), { label: `write:${id}`, phase: 'Write', schema: WORK, model: 'sonnet' }),
  async (work, id) => {
    let reviewRound = resume.has(id) ? 1 : 0
    let review = await run(reviewerPrompt(id, reviewRound), { label: `review:${id}`, phase: 'Review', schema: VERDICT, model: 'sonnet' })
    let rounds = 0
    while (review && (review.verdict === 'REJECT' || review.p1.length > 0) && rounds < maxFixRounds) {
      rounds += 1
      const fixed = await run(fixerPrompt(id, rounds, false), { label: `fix${rounds}:${id}`, phase: 'Fix', schema: WORK, model: 'sonnet' })
      if (!fixed || !fixed.gatePassed) {
        log(`${id}: fix round ${rounds} did not pass the gate`)
      }
      reviewRound += 1
      review = await run(reviewerPrompt(id, reviewRound), { label: `rereview${rounds}:${id}`, phase: 'Review', schema: VERDICT, model: 'sonnet' })
    }
    const out = {
      id,
      writerGatePassed: work ? work.gatePassed : false,
      verdict: review ? review.verdict : 'UNKNOWN',
      fixRounds: rounds,
      p0Left: review ? review.p0 : [],
      p1Left: review ? review.p1 : [],
      weakest: work ? work.weakest : [],
      notes: work ? work.notes : 'writer returned nothing',
    }
    log(`${id}: ${out.verdict} after ${rounds} fix round(s)`)
    return out
  },
)
return results.filter(Boolean)
