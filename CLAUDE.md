@AGENTS.md

## Git and deploy setup (confirmed by Kaif, 2026-12-07)

- This is the Ciylo website. Upstream it's the `ciylo-site` project, branch `main`.
  - On the Mac it's at `~/Web/ciylo-website`.
- Remotes:
  - `origin` → https://github.com/kaifsakes/ciylo-website.git, Kaif's personal account. Kaif's personal Vercel project `ciylo-site` deploys production from its `main`. Push with `git push origin main`, with `kaifsakes` active (`gh-switch`).
  - `ciylo-org` → https://github.com/Ciylo/ciylo-site, the Ciylo GitHub org. It deploys to Hamza's Vercel account. Push with `git push ciylo-org main`.
    - The remote is added on the Mac. Before a push, run `git fetch ciylo-org` and merge any newer commits from Hamza first; never force-push.
- The old org repo `Ciylo/ciylo-tech` is not used. It only shows what the team had built before.
- In Kaif's voice transcriptions, "silo" means Ciylo and "Versal" means Vercel.
