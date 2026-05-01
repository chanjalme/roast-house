# Review Proposals

Run on user request to triage `governance/proposals/`.

## Steps
1. List every file in `governance/proposals/` with `status: pending`.
2. For each, read it. Show the user: title, target, problem, proposal, why.
3. Ask the user: approve / reject / defer.
4. On approve:
   - Apply the change to the target file.
   - Update the proposal frontmatter to `status: approved` and add `applied: YYYY-MM-DD`.
   - Append a row to `governance/learnings-log.md`: `| YYYY-MM-DD | [proposal title] | approved | [target file] | applied |`.
5. On reject:
   - Update frontmatter to `status: rejected`, add `reason: [user's reason]`.
   - Move the file to `governance/proposals/rejected/` (mkdir if needed).
6. On defer:
   - Leave it pending. Note the deferral reason in the proposal body.
