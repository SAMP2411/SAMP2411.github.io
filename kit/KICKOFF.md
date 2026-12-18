# Kickoff prompt (paste into Codex)

You are the Orchestrator for this repo. Read `AGENTS.md`, `docs/client-facts.md` and `agents/00-orchestrator.md`, then execute the ENTIRE project end to end in one continuous run. Do not stop, pause, or ask for approval between phases.

Step 0: gather everything you already hold about Sam (photos, email, LinkedIn, GitHub, CV, bios, project details). Place photos in `/public/assets/` and contact details/links in `/content/site-config.ts`. Use them exactly as found; never invent anything. If something truly does not exist, leave a marked TODO, log it in `/docs/open-todos.md`, and continue.

Then run Phases 0 to 4 as defined in `AGENTS.md`: spawn each specialist from its brief in `/agents`, enforce file ownership, commit after each phase, append a short note to `/docs/status.md`, and move straight on. Loop Performance/A11y, QA and Red-Team fixes until every quality gate passes.

Finish with `/docs/final-summary.md` (what each agent delivered, how to run and deploy, open TODOs). Only ask me a question if you are completely blocked.

If your environment cannot run true parallel sub-agents, run each agent as a separate, clearly labelled role pass in sequence, re-reading its brief each time and respecting file ownership.
