# Safety Rules

Hard blocks. Never violate without explicit user confirmation.

## Never run without asking
- `git push --force` to any branch
- `git reset --hard` when there are uncommitted changes
- `rm -rf` of any directory under `~/sites/`, `~/Documents/`, `~/.claude/`, the home directory itself, or the Obsidian vault
- Any deletion of `.git/`, `.planning/`, `governance/`, `memory/`, `.rules/`, or `.skills/`
- `npm publish`
- `git push` to a branch the user did not explicitly name in the current session
- Force push to `main`

## Never bypass without asking
- Pre-commit hooks (`--no-verify`)
- GPG signing (`--no-gpg-sign`)
- SSL verification

## Always confirm before
- Installing packages globally (`npm install -g` outside `~/.local`)
- Modifying `~/.claude/`, `~/.zshrc`, `~/.gitconfig`, `~/.gitignore_global`
- Changing remote URLs
- Deploying to production (Netlify/Vercel) — preview/branch deploys are fine
- Deleting any file the user did not author this session
- Any action with multi-second irreversibility (DNS changes, account deletes, public repo deletion)

## Authorization scope
A user approving an action once does not approve it forever. Match action scope to the most recent explicit instruction.
