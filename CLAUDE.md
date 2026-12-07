@AGENTS.md

## Git and deploy setup (confirmed by Kaif, 2026-12-07)

- This is the Ciylo website. Upstream it's the `ciylo-site` project, branch `main`.
  - On the Windows laptop it's at `C:\Work\ciylo_web_revamp\ciylo-site`.
  - On the Mac it's at `~/Web/ciylo-website`.
- Remotes:
  - `origin` → https://github.com/kaifsakes/ciylo-website.git, Kaif's personal account. Kaif's personal Vercel project `ciylo-site` deploys production from its `main`. Push with `git push origin main`, with `kaifsakes` active (`gh-switch`).
  - `ciylo-org` → https://github.com/Ciylo/ciylo-site, the Ciylo GitHub org. It deploys to Hamza's Vercel account. Push with `git push ciylo-org main`.
    - On the Mac this remote isn't added yet. Add it with `git remote add ciylo-org https://github.com/Ciylo/ciylo-site.git`.
- The old org repo `Ciylo/ciylo-tech` is not used. It only shows what the team had built before.
- In Kaif's voice transcriptions, "silo" means Ciylo and "Versal" means Vercel.
