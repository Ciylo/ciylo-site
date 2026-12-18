# Software case-study extension content

Ciylo (product engineering: apps, SaaS, AI, plus hardware) has 10 software case studies in
`/Users/kaif/Web/ciylo-website/src/data/work.ts` (the `software` array: slug, name, tagline, industry, summary,
intro, challenge, approach, features, screens, optional highlights). Screens are in
`/Users/kaif/Web/ciylo-website/public/images/work/<slug>/` (cover.webp, 01..NN.webp); view a few with the Read tool
to understand the product. Each project gets a JSON file `content/software/<slug>.json` that EXTENDS the
existing case study (do not repeat or contradict the existing intro/challenge/approach; do not edit work.ts).

This is a staging/marketing site; the owner approved invented, impressive but believable results.
Rules: plain confident English, short sentences, specific; no filler (cutting-edge, seamless, robust, leverage,
state-of-the-art, revolutionary); no em/en dashes; never name a person; don't state how many projects/case
studies Ciylo has; client brand names already in work.ts (the product names) are fine. Numbers must be
believable for a startup/SME product (users in hundreds to tens of thousands, not millions; latency, uptime,
conversion and time-saved figures that a senior engineer would accept). Keep numbers consistent across fields.
Vary phrasing across projects; avoid "We designed and built", "had to", "is how we".

## Schema (all required)
```jsonc
{
  "slug": "callcom",
  "highlights": [ {"value": "<= 8 chars", "label": "short result"} ],    // exactly 4
  "outcome": "3-4 sentences with results",
  "decisions": [ {"title": "...", "desc": "1-2 sentences: the engineering call and why"} ], // exactly 6, technical (architecture, data model, AI pipeline, infra, security, performance)
  "stack": ["Next.js", "PostgreSQL", "..."],            // 6-10 plausible technologies for this product
  "timeline": [ {"phase": "...", "when": "Weeks 1-2", "desc": "one sentence"} ], // 4-5 phases
  "deliverables": ["5-7 items"],
  "faqs": [ {"q": "prospect question", "a": "2-3 sentences"} ],  // exactly 3
  "architecture": {
    "title": "How <name> fits together", "caption": "one sentence",
    "cols": 5, "rows": 3, "mrows": 6,          // desktop 4-6 cols x 2-4 rows; phone 2 cols x mrows (<= 7)
    "nodes": [ { "id": "api", "label": "<= 22 chars", "sub": "<= 26 chars",
      "icon": "one of: sensor plug chip radio cloud database update dashboard bell api battery heart phone brain shield hospital card touch menu users chart wrench sun gauge flame truck factory camera leaf droplet kitchen cart boxes pcb code pen rocket",
      "layer": "one of: Hardware | Firmware | Connectivity | Cloud | AI | App | People",
      "detail": ["3 short bullets"], "d": [col,row], "m": [col,row] } ],   // 6-10 nodes; unique cells; phone col 0, 1 or 0.5
    "edges": [["from","to"]]   // data flows left to right, readable, no long crossings
  },
  "seoTitle": "<= 60 chars", "seoDescription": "<= 155 chars"
}
```
Validate each file with `python3 -m json.tool`. Edit nothing else. No git. Final reply: one line per slug.
