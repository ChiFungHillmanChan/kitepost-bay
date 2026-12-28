# Contributing to Kitepost Bay · 參與開發

Thank you for helping. Bug reports, translations, tests, drawings, music and code are all welcome.
歡迎回報問題，亦歡迎提交翻譯、測試、美術、音樂和程式碼。

## Before you start

- For a bug, open an issue with the browser, the language, the renderer (3D or pixel) and the steps.
- For a new feature, open an issue first, so that nobody builds something that does not fit.
- For a security problem, use **Security → Report a vulnerability** on GitHub, not a public issue.
- Be kind. The [code of conduct](CODE_OF_CONDUCT.md) applies everywhere in this project.

## Making a change

1. Fork the repository and make a branch.
2. Run `npm ci`, change the source, then `npm run check` and `npm test`. [AGENTS.md](AGENTS.md) lists the rules of the game and
   which suites belong to which change.
3. Open a pull request. Say what changed, what you tested and what you did not. Add a screenshot for a visual change.

## Licences of what you send

| What | Licence |
| --- | --- |
| Code: scripts, styles, templates, tests, and the drawings and text written inside them | [MIT](LICENSE) |
| Audio (`*.mp3`, `*.wav`), `Orders.json`, `outfits/` and the documents (`*.md`) | [CC BY 4.0](LICENSE-ASSETS.txt) |
| Three.js (`three-bundle.js`) | [MIT, by its authors](THREE-LICENSE.txt) |

Your contribution goes in under the licence of the files it touches. You keep your copyright.

**Sign your commits off** with `git commit -s`. The `Signed-off-by` line says that you agree to the
[Developer Certificate of Origin](DCO.txt): you made the work, or you have the right to send it under that licence. If you used a
generative tool for a picture, a sound or a larger piece of code, say so in the pull request. Never send material from
another game, or music and pictures whose licence you do not know.

提交內容即表示你同意按上表的授權條款發布，並保留自己的版權。請用 `git commit -s` 簽署，確認作品屬於你或你有權提交。
