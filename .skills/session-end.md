# Session End

Run when wrapping up a session. Ensures memory survives.

## Steps
1. Append a session entry to `governance/learnings-log.md`:
   - date + duration (rough is fine)
   - phases / plans touched
   - key decisions logged
   - feedback received from user
   - blockers carried over
2. Append remaining todos to `governance/remaining-todos.md` under a `## YYYY-MM-DD session end` header.
3. Update `memory/project.md` if anything significant changed (focus, blockers, decisions).
4. Update `memory/feedback.md` if user gave new feedback this session. Log it with **Why:** and **How to apply:**.
5. If a meaningful event happened (project milestone, real decision, new tool), update the user's Obsidian Memory.md at `/Users/chanjalme/Documents/ClaudeProject/Obsedian/sample/smaple1/Memory.md`. Append a date entry to the **Activity log** section. Bump the `updated:` frontmatter.
6. Tell the user the session is wrapped. List the 1–3 things to pick up next session.

## Don't
- Don't write a summary the user can read off the diff.
- Don't update memory for trivial things (typos, single-shot questions).
- Don't run `git push` as part of session-end.
