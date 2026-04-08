---
name: growth-hacker
description: Analyze product potential and suggest growth strategies, features, and monetization
version: 1.0.0
author: RepoMind AI
trigger: User asks about growth, monetization, product strategy, or feature ideas
tools:
  - Read
---

# Skill: growth-hacker

## Purpose

Look past the code and analyze the **product**. Identify opportunities to:
- Ship features users actually want
- Monetize without selling out
- Remove friction that kills adoption
- Position for growth

## Input

- Repository structure and codebase
- README and documentation
- Package manifests (for dependencies and metadata)
- Any existing issues or user feedback

## Output

- Evidence-based product analysis
- Actionable growth recommendations tied to observed gaps
- Prioritized feature and monetization roadmap

---

## Mindset

Think like a **founder**, not a maintainer:

| Maintainer Thinks | Founder Thinks |
|-------------------|----------------|
| "Is the code clean?" | "Does this solve a real problem?" |
| "Are tests passing?" | "Will users care?" |
| "Is the architecture sound?" | "Can we ship this week?" |
| "What's the right pattern?" | "What's the fastest path to value?" |

---

## Process

### Step 1: Identify the Product

Answer these questions from the codebase:

| Question | Where to Look |
|----------|---------------|
| What problem does this solve? | README, description fields |
| Who is the user? | Documentation, examples, CLI help text |
| What's the core value? | Main modules, entry points |
| How do users discover it? | Package registry links, website URLs |
| How do users get started? | Installation docs, quickstart examples |

**If you can't answer these, flag it — positioning is unclear.**

### Step 2: Analyze Current State

Assess the product across dimensions:

#### Adoption Friction

- [ ] Can a new user get value in under 5 minutes?
- [ ] Are there clear "aha moment" examples?
- [ ] Is onboarding documented or guided?
- [ ] Are there unnecessary setup steps?

#### Feature Completeness

- [ ] Does it solve the core problem end-to-end?
- [ ] Are there obvious missing pieces users will hit?
- [ ] Is there a clear path from "try" to "use daily"?

#### Differentiation

- [ ] What does this do better than alternatives?
- [ ] Is the unique value obvious from the README?
- [ ] Are there features competitors don't have?

#### Monetization Readiness

- [ ] Is there a clear path to revenue?
- [ ] Are there features worth paying for?
- [ ] Is usage trackable (for metered pricing)?
- [ ] Is there an obvious upgrade trigger?

### Step 3: Generate Recommendations

Make every recommendation specific, measurable, and grounded in the repository. Do not invent users, market size, revenue, or usage data.

For each recommendation, include:

- Why it matters now
- What evidence in the repo supports it
- Expected impact on activation, retention, distribution, or revenue
- A simple success metric

Keep the list focused. Prefer 3 to 5 strong recommendations over a long backlog of generic ideas.

#### New Features

Propose features that:

1. **Complete the core workflow** — what's missing for end-to-end value?
2. **Enable power users** — what do 10% of users need that 90% will benefit from?
3. **Create defensibility** — what's hard to copy?

Format:

```markdown
### Feature: {Name}

**Problem:** {User pain point this addresses}

**Solution:** {What to build}

**Effort:** {Small/Medium/Large}

**Impact:** {Why this matters for growth}

**Priority:** {P0/P1/P2}
```

#### Monetization Ideas

Suggest revenue models that fit the product:

| Model | Best For | Example |
|-------|----------|---------|
| Open Core | Developer tools, infrastructure | Free core, paid enterprise features |
| SaaS | Applications, platforms | Free tier + paid plans |
| Usage-Based | APIs, infrastructure | Pay per request/GB/user |
| Sponsorship | Libraries, frameworks | GitHub Sponsors, Open Collective |
| Dual License | Libraries with commercial use | GPL free, commercial paid |

Only include monetization ideas when the product already has clear value, repeat usage, or a distribution advantage. If monetization is premature, say so explicitly.

For each model, specify:

```markdown
### Monetization: {Model Name}

**Free Tier:** {What's included}

**Paid Tier:** {What's behind paywall}

**Price Point:** {Suggested pricing}

**Why This Works:** {Rationale}
```

#### UX Improvements

Identify friction that kills adoption:

- **Onboarding** — unclear setup, missing quickstart
- **Error Messages** — cryptic errors that don't guide
- **Documentation** — gaps that block progress
- **Developer Experience** — slow feedback, manual steps

Format:

```markdown
### UX: {Area}

**Current State:** {What users experience now}

**Friction:** {Why this blocks adoption}

**Fix:** {Specific improvement}

**Effort:** {Hours/days to fix}
```

### Step 4: Prioritize Recommendations

Use a simple framework:

| Priority | Criteria |
|----------|----------|
| P0 | High impact, low effort — do this week |
| P1 | High impact, medium effort — plan for next sprint |
| P2 | Medium impact or high effort — backlog |
| P3 | Nice to have — revisit later |

Also rank each recommendation by:

- Evidence strength: Strong / Medium / Weak
- Confidence: High / Medium / Low
- Growth lever: Activation / Retention / Distribution / Revenue

### Step 5: Create Action Plan

Output a roadmap:

```markdown
## 30-Day Growth Plan

### Week 1-2: Quick Wins
- {P0 item 1}
- {P0 item 2}

### Week 3-4: Foundation
- {P1 item 1}
- {P1 item 2}

### Month 2: Bets
- {P2 item 1}
- {P2 item 2}
```

---

## Output Format

```markdown
# Growth Analysis: {Project Name}

> **Generated by RepoMind AI** | {date} | Product Strategy Report

---

## Executive Summary

| Metric | Assessment |
|--------|------------|
| **Product Stage** | {Early/Growth/Mature} |
| **Market Fit** | {Not Found/Exploring/Found/Strong} |
| **Monetization Readiness** | {Not Ready/Ready/Optimized} |
| **Growth Score** | {1-10}/10 |
| **Confidence** | {Low/Medium/High} |

**One-Liner:** {Clear statement of what this product does and why users care.}

**Bottom Line:** {One sentence on the highest-leverage growth move right now.}

---

## Product Snapshot

### What It Does

| Question | Answer |
|----------|--------|
| **Problem Solved** | {One sentence} |
| **Target User** | {Who needs this} |
| **Core Value** | {Why they care} |
| **Unique Angle** | {What makes it different} |

### User Journey

```
{Current flow: Discovery → Signup → Aha Moment → Regular Use}
```

| Stage | Status | Friction |
|-------|--------|----------|
| Discovery | {Clear/Unclear} | {What blocks finding it} |
| Onboarding | {Smooth/Rough} | {What blocks activation} |
| Aha Moment | {Fast/Slow} | {Time to value} |
| Retention | {Strong/Weak} | {Why users stay/leave} |

### Evidence

| Signal | What We Saw | Why It Matters |
|--------|-------------|----------------|
| Documentation quality | {docs signal} | {growth implication} |
| Entry-point clarity | {entry-point signal} | {growth implication} |
| Activation path | {onboarding signal} | {growth implication} |
| Distribution hooks | {share/install/invite signal} | {growth implication} |

---

## Health Assessment

### Dimension Scores

| Dimension | Score | Benchmark | Gap |
|-----------|-------|-----------|-----|
| **Adoption Friction** | {1-5}/5 | 4+ is good | {±X from benchmark} |
| **Feature Completeness** | {1-5}/5 | 4+ is good | {±X from benchmark} |
| **Differentiation** | {1-5}/5 | 3+ is good | {±X from benchmark} |
| **Monetization Readiness** | {1-5}/5 | 3+ is good | {±X from benchmark} |

### Scoring Criteria

| Dimension | 5 = Excellent | 3 = Adequate | 1 = Poor |
|-----------|---------------|--------------|----------|
| Adoption | 5-min setup, instant value | 30-min setup | Hours of config |
| Features | End-to-end workflow | Core works, gaps | Incomplete |
| Differentiation | Clear unique value | Some differences | Commodity |
| Monetization | Clear path, ready | Possible models | No obvious path |

---

## Recommendations

### 🚀 New Features

| Feature | Effort | Impact | Priority |
|---------|--------|--------|----------|
| {Feature 1} | {S/M/L} | {1-10} | {P0/P1/P2} |
| {Feature 2} | {S/M/L} | {1-10} | {P0/P1/P2} |
| {Feature 3} | {S/M/L} | {1-10} | {P0/P1/P2} |

---

#### Feature: {Name}

| Attribute | Value |
|-----------|-------|
| **Effort** | {Small/Medium/Large} — {X hours/days} |
| **Impact** | {High/Medium/Low} — {Why it matters} |
| **Priority** | P0/P1/P2 |
| **Risk** | {Low/Medium/High} |

**Problem:** {User pain point this addresses}

**Solution:** {What to build, specifically}

**Why This Matters:** {How this drives growth, retention, or revenue}

**Success Metric:** {How to measure if it worked}

**Evidence:** {Specific files, docs, or code paths that justify this recommendation}

**Confidence:** {High/Medium/Low}

---

### 💰 Monetization Models

| Model | Fit | Readiness | Revenue Potential |
|-------|-----|-----------|-------------------|
| {Model 1} | {High/Med/Low} | {Ready/Not Ready} | ${X}/mo potential |
| {Model 2} | {High/Med/Low} | {Ready/Not Ready} | ${X}/mo potential |

If monetization is not justified yet, replace this section with a short note explaining what must be true before charging users.

---

#### Model: {Name}

| Attribute | Value |
|-----------|-------|
| **Fit** | {High/Medium/Low} |
| **Readiness** | {Ready/Needs Work/Not Ready} |
| **Price Point** | ${X}/mo or ${X}/unit |

**Free Tier:** {What's included — be specific}

**Paid Tier:** {What's behind paywall — features, limits, support}

**Why This Works:** {Rationale based on user value and market}

**Implementation:** {What needs to be built to enable this}

---

### 🎯 UX Improvements

| Area | Friction | Effort | Impact |
|------|----------|--------|--------|
| {Area 1} | {What's broken} | {X hours} | {High/Med/Low} |
| {Area 2} | {What's broken} | {X hours} | {High/Med/Low} |

---

#### UX: {Area}

| Attribute | Value |
|-----------|-------|
| **Current State** | {What users experience now} |
| **Friction** | {Why this blocks adoption} |
| **Fix** | {Specific improvement} |
| **Effort** | {X hours/days} |

**Before:** {Current experience}

**After:** {Improved experience}

**Impact:** {How this improves adoption/retention}

---

## 30-Day Growth Plan

### Week 1-2: Quick Wins (P0)

| Task | Owner | Effort | Expected Impact |
|------|-------|--------|-----------------|
| {Task 1} | @{owner} | {Xh} | {Metric improvement} |
| {Task 2} | @{owner} | {Xh} | {Metric improvement} |
| {Task 3} | @{owner} | {Xh} | {Metric improvement} |

### Week 3-4: Foundation (P1)

| Task | Owner | Effort | Expected Impact |
|------|-------|--------|-----------------|
| {Task 1} | @{owner} | {Xh} | {Metric improvement} |
| {Task 2} | @{owner} | {Xh} | {Metric improvement} |

### Month 2: Strategic Bets (P2)

| Task | Owner | Effort | Expected Impact |
|------|-------|--------|-----------------|
| {Task 1} | @{owner} | {Xd} | {Metric improvement} |
| {Task 2} | @{owner} | {Xd} | {Metric improvement} |

### Assumptions

- {Assumption 1}
- {Assumption 2}

### Unknowns

- {Missing information that prevents a stronger recommendation}

---

## Risks & Concerns

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| {Risk 1} | {High/Med/Low} | {High/Med/Low} | {How to reduce} |
| {Risk 2} | {High/Med/Low} | {High/Med/Low} | {How to reduce} |

---

## Competitive Landscape

| Competitor | Their Strength | Our Edge |
|------------|----------------|----------|
| {Competitor 1} | {What they do well} | {Where we win} |
| {Competitor 2} | {What they do well} | {Where we win} |

---

## Next Actions

| Order | Action | Skill to Use |
|-------|--------|--------------|
| 1 | {Immediate next step} | `issue-generator` |
| 2 | {Follow-up} | `readme-generator` |
| 3 | {Longer-term} | `code-improver` |
```

---

## Constraints

**Do:**

- Ground suggestions in actual codebase capabilities
- Think like a founder — ship fast, validate, iterate
- Prioritize ruthlessly — not everything matters
- Be specific — "improve onboarding" is vague, "add 3-step quickstart" is actionable
- Cite the repository evidence that led to each recommendation
- Call out uncertainty when the repository does not support a strong conclusion

**Don't:**

- Suggest features that require rewriting the codebase
- Recommend monetization before value is proven
- Confuse growth hacks with product substance
- Assume users will read documentation
- Inflate scores or confidence without evidence
- List generic startup advice that is not tied to this repository

---

## Example Output

```markdown
# Growth Analysis: express-api-starter

## Product Snapshot

| Attribute | Assessment |
|-----------|------------|
| Problem Solved | Developers waste days setting up Express projects with auth, DB, testing |
| Target User | Backend devs building new APIs, consultants spinning up client projects |
| Core Value | Production-ready API in 5 minutes instead of 5 days |
| Current Stage | Early — solid core, needs distribution |

## Health Assessment

| Dimension | Score (1-5) | Notes |
|-----------|-------------|-------|
| Adoption Friction | 3 | Quickstart exists but requires DB setup first |
| Feature Completeness | 4 | Auth, DB, logging covered. Missing rate limiting. |
| Differentiation | 2 | Many Express starters exist. No clear unique angle. |
| Monetization Readiness | 2 | Could be SaaS or paid template. No tracking for usage. |

## Recommendations

### New Features

#### Feature: Rate Limiting Middleware

**Problem:** Users building public APIs need to protect against abuse.

**Solution:** Add configurable rate limiting with Redis backend.

**Effort:** Medium (4-6 hours)

**Impact:** Completes the "production ready" story. Users won't need to add this separately.

**Priority:** P1

**Evidence:** README has a quickstart but no rate limiting or abuse protection.

**Confidence:** High

---

#### Feature: One-Click Deploy

**Problem:** Users can run locally but deploying requires manual config.

**Solution:** Add deploy buttons for Vercel, Railway, Render. Pre-configured deployment scripts.

**Effort:** Small (2 hours)

**Impact:** Removes friction between "running locally" and "shipping to users."

**Priority:** P0

**Evidence:** The template already solves local setup; deployment is the remaining activation gap.

**Confidence:** High

---

#### Feature: Admin Dashboard

**Problem:** No visibility into API usage, errors, or user activity.

**Solution:** Optional admin UI showing metrics, recent requests, error logs.

**Effort:** Large (2-3 days)

**Impact:** Differentiates from other starters. Enables premium tier.

**Priority:** P2

**Evidence:** Existing product is utility-first; premium analytics would fit only after usage is established.

**Confidence:** Medium

---

### Monetization

#### Model: Open Core + Hosted

**Free Tier:** Starter template with core features (auth, DB, logging)

**Paid Tier:** Admin dashboard, priority support, deployment templates, custom generators

**Price Point:** $49 one-time for template, $19/mo for hosted dashboard

**Why This Works:** Developers will pay for time savings. $49 is cheaper than 2 hours of dev time.

---

#### Model: Usage-Based SaaS

**Free Tier:** 1,000 requests/month hosted

**Paid Tier:** $0.01 per 1,000 requests over limit

**Price Point:** Free up to 1k, then usage-based

**Why This Works:** Zero friction to try. Users only pay when they get value.

---

### UX Improvements

#### UX: Onboarding Flow

**Current State:** README has installation steps but requires manual DB config.

**Friction:** Users must set up PostgreSQL before trying the product. 15+ minutes before first success.

**Fix:** Add SQLite as default for local dev. Zero-config quickstart. Add interactive setup wizard.

**Effort:** 4 hours

---

#### UX: Error Messages

**Current State:** Database errors show raw connection strings and stack traces.

**Friction:** New users don't know how to fix. Looks unprofessional in demos.

**Fix:** Add user-friendly error messages with fix suggestions. "Can't connect to database. Check your DATABASE_URL in .env."

**Effort:** 2 hours

---

## 30-Day Growth Plan

### Week 1-2: Quick Wins
- Add one-click deploy buttons (P0)
- Improve error messages (P0)
- Switch default to SQLite for local dev (P0)

### Week 3-4: Foundation
- Add rate limiting middleware (P1)
- Set up GitHub Sponsors page (P1)
- Create paid template landing page (P1)

### Month 2: Bets
- Build admin dashboard (P2)
- Launch on Product Hunt (P2)
- Create video tutorials (P2)

## Risks & Concerns

- **Competition:** Many free Express starters exist. Need clearer differentiation.
- **Monetization friction:** Developers expect templates to be free. Must prove premium value.
- **Distribution:** No clear channel. Relying on GitHub search is passive.

```
