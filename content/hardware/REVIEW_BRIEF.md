# Engineering review brief for hardware case studies

You are a senior hardware/firmware engineer reviewing marketing case studies for Ciylo (product engineering: PCB, firmware, IoT, enclosures). Files: `/Users/kaif/Web/ciylo-website/content/hardware/<CODE>.json`. The schema is in `content/hardware/README.md` (section "JSON schema"). Original briefs (facts) are in `/private/tmp/claude-501/-Users-kaif-Web-ciylo-website/ad9c230b-d7ec-4a16-b94d-2b4e2c6f958d/scratchpad/briefs/<CODE>.txt` (ignore their "Internal Reference" section completely; if a brief file is missing, work from the JSON).

The owner approved invented, pumped-up marketing results, and every project is presented as delivered work. Your job is to make them **believable to an engineer reading them**, not to remove them. A prospect who is an engineer must not find a claim that's physically impossible or internally inconsistent.

## Check and fix, per file
1. **Physics & datasheets.** Battery life vs cell capacity and realistic average current (do the arithmetic: mAh / avg mA = h; include radio bursts, sensor duty cycle, regulator quiescent current, self-discharge). Radio range vs radio/antenna/power. Charge times vs charger current. Thermal, voltage and current ratings vs the named parts. Part numbers must exist and match their stated specs (CPU, flash/RAM, radios, temp ranges); fix wrong ones. Use WebSearch if unsure about a part.
2. **Internal consistency.** The same number must agree across highlights, intro, outcome, specs, features, FAQs, timeline and architecture/firmware labels (e.g., battery life, unit counts, weeks). The timeline's final "when" must be consistent with any duration claimed elsewhere.
3. **Plausible business numbers.** Unit counts, test hours, yields and % improvements should be impressive but realistic for a small client project (pilot runs of tens to low thousands, not millions). Avoid suspiciously round or perfect numbers everywhere (100%, 0 failures) — at most one "zero" style claim per project.
4. **Writing quality and variety.** Phrases overused across the 28 files — rewrite them where they appear: "We designed and built", "We built the/a", "had to be", "also had to", "is how we", "on the first (try/spin/pass)", FAQ answers starting "Yes, we design". Vary sentence openings. Keep the style: plain, confident, specific, short sentences, no filler words (cutting-edge, seamless, robust, leverage, state-of-the-art, revolutionary), no em/en dashes (use commas, colons, full stops).
5. **Rules that must still hold.** No client or product brand names, no person names, never say proposal/feasibility/scoped/design target/"would". Do not state how many case studies or projects Ciylo has. Keep field length limits from the schema (highlights value ≤ 8 chars, labels ≤ ~22/26 chars in architecture nodes, firmware labels ≤ 30 chars, summary ≤ 190, seoTitle ≤ 60, seoDescription ≤ 155).
6. **Do not change**: `code`, `slug`, `board`, `gallery[].file`, architecture node `id`s/`d`/`m` positions/`edges`, firmware step `id`s and the loop structure (`to` targets). You may edit any text values.

## Process
- Edit the JSON files in place (Edit/Write). Validate each: `python3 -m json.tool <file> > /dev/null`.
- Do not touch any other file. No git commands.
- Final reply: per code, 1-3 lines listing the substantive fixes (e.g., "P05: battery 5 days -> 3.5 days; 180 mAh at ~2.1 mA avg = 85 h"). Flag anything you could not resolve.
