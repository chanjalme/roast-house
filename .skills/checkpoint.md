# Checkpoint

Run when the session is about to lose context (long output coming, large agent spawn, manual context-resetting). Saves enough state for the next session/turn to pick up cleanly.

## Steps
1. Update `.planning/STATE.md` with the current phase, current plan, and the next concrete action. Be specific. Bad: "continue working on layout." Good: "next: add `<Header>` mobile dropdown — see PLAN.md task L2.3."
2. If there are uncommitted changes, commit or `git stash` them. Never lose work to a context cut.
3. Append a one-line `checkpoint at [timestamp]: [what's next]` to `governance/remaining-todos.md`.
4. Tell the user the checkpoint is saved and what the next concrete action is.
