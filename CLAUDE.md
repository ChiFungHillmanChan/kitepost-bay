@AGENTS.md

## Claude cloud sessions

A cloud session is a fresh Ubuntu VM with a clone of this repository and nothing from anyone's computer. Use the
**Default** environment. No secret and no extra domain is needed.

- **Start one** at claude.ai/code or in the mobile app: pick this repository and a branch. From a terminal in a checkout
  of this repository: push the branch, then `claude --cloud "<task>"`.
- **It prepares itself.** `.claude/hooks/cloud-session-start.sh` puts Node 24 on the PATH, installs Playwright, links the
  VM's Chrome to the place where Playwright looks and builds the game. If it says that it failed, read
  `/tmp/cloud-session-start.log` first.
- **Checks:** `npm run check` (syntax, embedded assets and motion rules), then `npm run test:flat` (a short browser
  batch, pixel only). For one suite: `node qa/batch.cjs <suite> <suite>:flat`. Run anything over two minutes in the
  background, wait for its exit code, and quote the counts. A session that started is not a pass.
- **The VM has no graphics card.** 3D runs in software and is slow, so a timeout in a 3D suite there is not proof of a
  bug: run the same suite with `:flat`, then on a computer with a graphics card. Leave the `performance` suites to that
  computer.
- **Finish on a branch.** Push `claude/…` or a feature branch and open a draft PR with
  `gh api repos/{owner}/{repo}/pulls -f title=… -f head=… -f base=main -f body=… -F draft=true`, because `gh pr` does not
  work there. `.claude/hooks/cloud-guard.py` refuses a push to `main`, a force-push and a merge that the owner did not ask
  for.
- **Back to a terminal:** `claude --teleport <session-id>`, in a clean checkout of this repository, signed in to the same
  Claude account, once the cloud branch is pushed. Only what was pushed survives the VM.
