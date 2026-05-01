# Feedback (file proposal)

Run when the agent identifies an improvement to its own rules, skills, or workflow.

## When to file
- A rule was wrong or unclear and the agent had to ask the user for clarification more than once.
- A skill was missing for a routine action.
- A pattern emerged that should be promoted to a rule (3+ occurrences).
- A workaround was applied that should be a permanent fix.

## How to file
1. Create `governance/proposals/YYYY-MM-DD-slug.md` with this frontmatter:
   ```
   ---
   title: [short title]
   type: rule | skill | workflow
   target: [path of file to change, or "new file"]
   status: pending
   filed: YYYY-MM-DD
   ---
   ## Problem
   [What's broken or missing, with concrete example]

   ## Proposal
   [Specific change. Show diff or new file content.]

   ## Why
   [Reason it should change. Tie to a real moment from the session.]
   ```
2. Tell the user a proposal is filed and where. Don't apply it yet.
3. The user runs `.skills/review-proposals.md` to approve, reject, or defer.
