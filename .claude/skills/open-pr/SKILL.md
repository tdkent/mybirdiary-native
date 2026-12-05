---

name: open-pr
description: Pushes the current branch and opens a GitHub pull request against main, with a title and description written from the branch's commits and diff. Use when the user asks to open, create or raise a PR.
allowed-tools: Bash(git push *) Bash(gh pr create *) Bash(gh pr view *)
---

## Branch

!`git branch --show-current`

## Uncommitted changes

!`git status --short`

## Existing PR for this branch

!`gh pr view --json url,state 2>/dev/null || echo "none"`

## Commits on this branch

!`git log --format='%h %s%n%b' main..HEAD`

## Diff against main

!`git diff --stat main...HEAD`
!`git diff main...HEAD`

## Instructions

1. Stop and say why if: the branch is `main`, there are uncommitted changes, there are no commits ahead of `main`, or a PR already exists (give its URL).
2. Write the title in conventional-commit style (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`), under 70 characters, describing the whole change.
3. Write the body:
   - `## Summary`: 2–4 bullets on what changed and why. Use the diff as the source of truth and the commit messages for intent. No file-by-file list.
   - `## Notes for reviewers`: only if there are user-visible behavior changes, schema or env var changes, or known follow-up work. Otherwise leave this section out.
   - End with: 🤖 Generated with [Claude Code](https://claude.com/claude-code)
4. Run `git push -u origin HEAD`, then `gh pr create --base main --title "<title>" --body-file - <<'EOF'` with the body.
5. Reply with only the PR URL. Don't review the code, fix anything, or watch CI.
