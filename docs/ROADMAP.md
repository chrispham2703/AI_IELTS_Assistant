# Roadmap and who builds what

**Rule of the project:** the person who owns a task writes its code. The other person reviews it.
Claude writes boilerplate, specs, tests and reviews. **You** build the parts that are valuable on your CV.

Legend: 🧑‍💻 = you own it · 🤖 = Claude scaffolds, you review · 🤝 = pair on it

---

## Phase 0: Foundations (week 1)

| # | Task | Owner | Skill you're training |
|---|---|---|---|
| 0.1 | Next.js + TypeScript + Tailwind + Vitest setup | 🤖 done | Reading a project structure |
| 0.2 | **Scoring module** `src/lib/scoring/bands.ts`: make the tests pass | 🧑‍💻 | TDD, pure functions, edge cases |
| 0.3 | GitHub Actions CI: run lint + tests on every push | 🧑‍💻 | CI/CD (in almost every job ad) |
| 0.4 | Supabase project, DB schema and migrations (see spec §6) | 🤝 | SQL, data modelling |

## Phase 1: MVP (weeks 2–4)

| # | Task | Owner | Skill you're training |
|---|---|---|---|
| 1.1 | Auth + onboarding form (target band, exam date, hours/week) | 🤖 | |
| 1.2 | Reading placement test UI + auto-marking | 🤝 | React state, server actions |
| 1.3 | **Writing marker v1**: Claude API + structured JSON output (scores per criterion + error tags) | 🧑‍💻 | LLM integration, prompt design, schema validation (Zod) |
| 1.4 | **RAG for the marker** (details below) | 🧑‍💻 | **RAG, embeddings, pgvector** |
| 1.5 | **Evals: is the marker accurate?** (details below) | 🧑‍💻 | **LLM evaluation (very in demand)** |
| 1.6 | Study plan rules engine `src/lib/planner/` | 🧑‍💻 | Algorithm design, TDD |
| 1.7 | Results and progress dashboard | 🤖 | |

## Phase 2: AI automation (after the MVP)

| # | Task | Owner | Skill you're training |
|---|---|---|---|
| 2.1 | **Content generation pipeline**: AI writes reading passages + questions → a second AI call checks them → a human review queue → question bank | 🧑‍💻 | **AI automation, multi-step LLM pipelines** |
| 2.2 | **Weekly re-plan job**: a scheduled job looks at last week's errors, updates the plan and emails a summary | 🧑‍💻 | Cron jobs, background workers |
| 2.3 | **AI tutor chat** that knows *your* mistakes (RAG over your own history) | 🧑‍💻 | Conversational RAG, tool use |
| 2.4 | Speaking: record → speech-to-text → marking | 🤝 | Audio APIs |

---

## Deep dive: RAG in this project (task 1.4)

**10-year-old version:** before a teacher marks your essay, they look at the marking rules and at a few essays they've already marked, so their marks stay fair. RAG lets the AI "look things up" in the same way before it answers.

What we retrieve, and why it helps:
1. **Band descriptors** for the essay's likely band (for example the band 6 and 7 descriptors for Lexical Resource). This grounds the score in the official rules.
2. **Calibration essays**: 2–3 human-marked sample essays on a similar topic and at a similar level. This makes scores more consistent.
3. **Grammar notes** for the error tags found. The feedback then explains the rule, not just "wrong".

Pipeline: `chunk documents → embed → store in Postgres (pgvector) → on each essay: embed essay → similarity search → put top results into the prompt`.

Docs: Supabase "AI & Vectors" guide (supabase.com/docs/guides/ai), pgvector README (github.com/pgvector/pgvector), Claude API docs (docs.claude.com), the "Embeddings" page in the Claude docs (Claude has no embedding model of its own; the page points to Voyage AI).

**Interview story:** "I used RAG to ground an LLM marker in official rubrics plus human-marked examples, and measured that it cut scoring error from X to Y." ← that number comes from task 1.5.

## Deep dive: Evals (task 1.5)

**Problem:** how do you *know* the AI marker is any good? You test it, just like code.
1. Collect about 30 essays that already have human band scores (public sample essays with examiner comments).
2. Run the marker on all of them.
3. Measure the **mean absolute error** between the AI band and the human band, and the % within ±0.5.
4. Run it again after every prompt or RAG change, so you know whether a change made things better or worse.

This is what companies building AI products actually spend their time on, and few junior candidates can show it.

---

## How we work together
1. Pull the branch into VS Code: `git fetch origin && git checkout claude/gifted-ramanujan-9xduef`
2. `npm install`, then `npm run test:watch` (tests re-run every time you save)
3. Make the tests pass, commit, push.
4. Tell Claude "review my code": you get a code review like at a real company.
