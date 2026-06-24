# The 6-Month Roadmap: From "It Works" to "I Understand Why"

**Built for:** 4 years of JS/TS/React experience, 10–15 hrs/week, full-time job
**Core rule:** Never read about something you haven't first tried to break.

---

## How This Roadmap Actually Works

Every week follows the same four-step loop. This structure is the entire point — it's what breaks the tutorial-overwhelm cycle, because you're never passively consuming for more than ~25% of your time.

```
1. BREAK IT   (30%) — Try to predict/break behavior before reading docs
2. READ       (20%) — Read ONLY the specific doc section that explains what confused you
3. BUILD      (35%) — Apply it in a tiny real project, not a tutorial-along
4. EXPLAIN    (15%) — Write or say out loud, in your own words, what you learned
```

The "Explain" step is not optional. Writing a 5-sentence explanation of a concept is the single highest-leverage thing you can do for retention — it's the difference between recognizing something and actually owning it.

**Weekly time budget (10–15 hrs):**
- 3 weekday sessions × 1.5–2 hrs (after work) = 4.5–6 hrs
- 1 weekend session × 3–4 hrs (deep build time) = 3–4 hrs
- 1 short session × 1–2 hrs (explain/write-up + open source scouting) = 1–2 hrs

If a week gets disrupted, **protect the weekend build session above all else** — that's where real understanding compounds.

---

## Month 1–2: JavaScript Fundamentals, Properly

You already use JS daily. This phase is not "learn JS from zero" — it's "stop having gaps in the 20% of JS that explains 80% of your confusion."

### Week 1: Execution Context & `this`
**Break it first:** Before reading anything, write 5 short snippets using `this` in different contexts (regular function, arrow function, object method, class method, event handler) and *predict* the output before running them.
**Read:** MDN's "this" page — only the sections covering the contexts where your predictions were wrong.
**Build:** A tiny `EventEmitter` class from scratch (no libraries) that correctly binds `this` in callbacks.
**Explain:** Write 5 sentences: "`this` is determined by ___, not by ___."

### Week 2: Closures & Scope
**Break it first:** Write a counter using a closure. Then break it — make three counters share state by accident. Figure out why.
**Read:** Only the closure section of "You Don't Know JS: Scope & Closures" (free on GitHub).
**Build:** A `debounce` and `throttle` function from scratch, no libraries. These are *the* canonical closure exercises and you'll use them for real.
**Explain:** Why does a closure "remember" variables after the outer function returns?

### Week 3: Prototypes & `class`
**Break it first:** Create an object, log `__proto__` chains. Predict what `Object.create(null)` breaks.
**Read:** MDN "Object prototypes" — skip everything about `class` syntax sugar, you already know that part.
**Build:** Implement your own `Object.create()` and a basic inheritance chain without using `class`.
**Explain:** What does `class` in JS actually compile down to?

### Week 4: Async JS — Callbacks → Promises → async/await
**Break it first:** Write a function with 3 chained `setTimeout` callbacks (callback hell, on purpose). Then predict what happens if you `console.log` something between two `await` calls.
**Read:** Jake Archibald's "Tasks, microtasks, queues and schedules" (the best explanation of the event loop that exists).
**Build:** A `Promise.all` clone from scratch (`myPromiseAll`), and a simple retry-with-backoff async function.
**Explain:** Draw (literally, on paper) the event loop: call stack, microtask queue, macrotask queue.

### Week 5: Array/Object Methods Deep Dive
**Break it first:** Reimplement `map`, `filter`, `reduce` using only `for` loops — then reimplement `reduce` using only `map`+`filter` tricks (forces you to understand reduce's generality).
**Read:** Only the parts of MDN that explain mutation vs non-mutation (sort, splice vs slice, etc.) — this is the #1 source of "weird bugs" in production code.
**Build:** A small data-transformation utility — take a flat array of objects and build a grouped/nested structure (this mirrors real backend → frontend data shaping you already do).
**Explain:** List every array method that mutates in place vs returns a new array.

### Week 6: Modules, Bundlers conceptually
**Break it first:** Create two files with circular imports. Watch it break. Figure out why.
**Read:** "ESM vs CommonJS" — just enough to explain why `require` and `import` aren't interchangeable.
**Build:** Nothing new — instead, go back through your last 3 production PRs and explain, out loud, every import/export pattern you used.
**Explain:** Why can ESM do tree-shaking but CommonJS can't?

### Week 7–8: Consolidation Project
**Build:** A small **vanilla JS** (no React, no framework) app: a Kanban board with drag-and-drop, localStorage persistence, debounced search, and undo/redo using a command-pattern history stack. This single project forces you to use closures, async (saving to storage), array methods, and proper event handling — everything from weeks 1–6, with zero framework to hide behind.

This is also your **first open-source-ready repo.** Clean it up, write a README, push it public. It's small, but it's real, finished, and demonstrates fundamentals — exactly what interviewers want to see, and a legitimate thing to point to.

---

## Month 3: TypeScript — Beyond "Adding Types"

You already use TS daily, so this phase skips basics and goes straight to the parts that actually trip people up and that interviewers probe.

### Week 9: The Type System Is Structural, Not Nominal
**Break it first:** Create two interfaces with identical shapes but different names. Try to use them interchangeably. Predict what happens.
**Read:** TS Handbook section on structural typing only.
**Build:** Refactor your Kanban board (from Month 2) into TypeScript. Don't add types after the fact — restructure as if you were writing it TS-first.
**Explain:** Why does TS care about shape, not name?

### Week 10: Generics — Actually Understanding Them
**Break it first:** Write a generic `identity<T>` function. Then try writing a generic function that constrains `T` to objects with an `id` field, before reading how.
**Read:** TS Handbook generics + generic constraints sections.
**Build:** A generic `usePagination<T>` hook (you'll reuse this in Month 4+ for real).
**Explain:** What problem do generics solve that `any` doesn't?

### Week 11: Utility Types & Type Narrowing
**Break it first:** Try to use `Partial`, `Pick`, `Omit`, `Record` on a real type from your day job before looking up their definitions — guess what they do from the name.
**Read:** Only the utility types you guessed wrong.
**Build:** A type-safe form validation function using discriminated unions for error states (`{ status: "error", message: string } | { status: "success", data: T }`) — this exact pattern shows up constantly in real apps and interviews.
**Explain:** What's the difference between type narrowing via `typeof` vs a discriminated union?

### Week 12: Strictness, `unknown` vs `any`, and Real-World Config
**Break it first:** Take a `tsconfig.json` with `strict: false`, flip it to `true`, and fix every resulting error in a small existing project of yours.
**Read:** TS Handbook's strictness flags page.
**Build:** Nothing new — instead, audit one real file from your work codebase and document every place `any` is used and what the correct type should have been.
**Explain:** Why is `unknown` safer than `any`, and when would you actually choose `any` anyway?

---

## Month 4–5: React — Mental Models, Not Just Syntax

You already ship React in production. This phase targets the conceptual gaps that cause "I don't know why this works" — reconciliation, rendering behavior, and the hooks rules that feel like magic until they don't.

### Week 13: How React Actually Renders
**Break it first:** Build a component that re-renders on every keystroke of an unrelated sibling input. Predict why before using DevTools Profiler to confirm.
**Read:** "A (Mostly) Complete Guide to React Rendering Behavior" by Mark Erikson (the best resource on this topic, period).
**Build:** Fix the re-render problem you just created, three different ways (memo, state colocation, composition) — and explain which is best and why.
**Explain:** What actually triggers a re-render in React? (Hint: it's not what most people think.)

### Week 14: useEffect — The Rules, Not the Recipes
**Break it first:** Write a `useEffect` with a missing dependency on purpose. Predict the bug before it happens.
**Read:** Dan Abramov's "A Complete Guide to useEffect" — yes, it's long, read the whole thing this once.
**Build:** A `useDebouncedValue` hook and a `useFetch` hook with proper cleanup/abort-on-unmount handling, with zero bugs around stale closures.
**Explain:** Why does the dependency array exist, and why is "just add eslint-disable" almost always wrong?

### Week 15: Custom Hooks as a Real Abstraction Tool
**Build:** Extract 3 custom hooks from real logic in your work codebase (or rebuild similar logic from scratch if you can't use work code) — e.g. `useLocalStorage`, `useMediaQuery`, `useOutsideClick`. The goal is recognizing when logic *should* become a hook, not just knowing the syntax.
**Explain:** What makes something a good candidate for a custom hook vs. just a regular function?

### Week 16: State Management Mental Models
**Break it first:** Take a prop-drilled component tree (5 levels deep) and identify exactly where state should live using the "lift state up only as far as needed" principle — before reaching for Context or a library.
**Read:** React docs' "Thinking in React" + "You Might Not Need an Effect."
**Build:** Implement the same small app three ways: (1) prop drilling, (2) Context, (3) a lightweight state library (Zustand). Compare tradeoffs directly.
**Explain:** When is Context the wrong tool, even though it "works"?

### Week 17–18: A Real Framework — Next.js or Remix
Pick **one** based on what's more relevant to your job market (Next.js is the safer bet for most job postings).
**Build:** Rebuild your Kanban board (now TypeScript) as a Next.js app with real data persistence (a simple backend — even just a JSON file API route or Supabase), proper loading/error states, and at least one server component + one client component used correctly.
**Explain:** What's the actual difference between a server component and a client component, and when does it matter?

---

## Month 6: Interview Readiness + Open Source

### Week 19–20: Algorithmic Fluency (Just Enough)
You don't need to grind LeetCode for 6 months. You need **pattern recognition** for the ~8 patterns that cover 80% of frontend-adjacent interview questions: two pointers, sliding window, recursion/tree traversal, basic DP, array/string manipulation.
**Plan:** 1 problem/day, 5 days/week, using NeetCode's roadmap (free, structured by pattern, not random difficulty). After solving, explain your approach out loud before checking the solution.

### Week 21: Mock Interviews
- Record yourself explaining your Kanban board project end-to-end as if in an interview: what it does, why you made specific architecture decisions, what you'd do differently now.
- Do 2 mock technical interviews (Pramp, or a friend) focused specifically on React/JS, not generic algorithms.

### Week 22: Open Source — Finding the Right First Contribution
**Don't start with a huge project.** Use these to find genuinely approachable issues:
- `goodfirstissue.dev` — filtered by JS/TS/React
- Search GitHub: `label:"good first issue" language:TypeScript` with the repo sorted by recently updated
- Target **documentation fixes or small bug fixes** first — not features. This builds the muscle of reading unfamiliar code and following a contribution process (fork, branch, PR, review) without the added pressure of a complex feature.

**Realistic target:** 1 merged PR by the end of this week. Even a typo fix in a popular repo's docs counts — it's your first real open-source commit, and it removes the psychological barrier completely.

### Week 23–24: Second Contribution + Portfolio Consolidation
- Attempt a slightly more substantial contribution — a small bug fix with an actual code change, in a project you genuinely use (a library from your own stack is ideal, since you already understand the problem domain).
- Polish your GitHub profile: pin your Kanban board project (vanilla JS version AND the Next.js version, showing growth), pin any merged PRs, write a clear profile README.
- Update your resume/LinkedIn with the specific, real things you built — not "learned React" but "built and shipped [specific project] using [specific technique]."

---

## The Weekly Rhythm (Repeat Every Week)

| Day | Time | Activity |
|---|---|---|
| Mon | 1.5–2 hrs | Break it + Read (Step 1–2 of the week's topic) |
| Tue | 1.5–2 hrs | Build (Step 3, continued) |
| Wed | Rest or light reading | Recovery — this matters for avoiding burnout |
| Thu | 1.5–2 hrs | Build (Step 3, finish) |
| Fri | Rest | Recovery |
| Sat | 3–4 hrs | Deep build session — finish the week's project |
| Sun | 1–2 hrs | Explain (write it up) + scout next week's open source issues |

**Built-in burnout prevention:** two full rest days every week, no exceptions. The "Explain" step doubles as a personal blog/notes archive — six months from now, this becomes a portfolio of your own thinking, which is worth more in interviews than almost anything else you could show.

---

## What Success Looks Like at Month 6

By the end, you should be able to:
- Explain *why* a piece of JS/React code behaves a certain way, not just that it does
- Point to 2–3 finished projects that show clear technical growth, not tutorial clones
- Have at least 1–2 merged open source PRs
- Walk into a technical interview and talk through your own projects with real depth
- Read unfamiliar code (in interviews, in open source, at a new job) without the disorientation you're feeling now

The feeling of "I'm not where I need to be" doesn't fully disappear — most senior engineers still feel it. What changes is your relationship to it: confusion becomes a signal to investigate, not a signal that something is wrong with you.
