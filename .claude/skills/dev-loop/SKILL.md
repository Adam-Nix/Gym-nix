---
name: dev-loop
description: Build, review, fix and merge Just Lift changes with agents that check each other's work. Use when the user runs /dev-loop, or asks for the agent loop, with tester feedback or a list of changes.
---
# Development loop

Input: feedback or a list of changes. If there is none, ask what testers said. Do not invent features to keep the loop busy.

1. **Sort.** Group the changes into small pull requests, most urgent first. Say what you would leave out and why. A feature must make logging a set faster or clearer, or be out of the way.
2. **Build.** One builder agent per pull request, each in its own git worktree and branch. Almost everything is in `WorkoutLogger/web-app.js`, so agree on names and who owns what first, and stack the branches in order. Use Sonnet for small changes and second checks, Opus for changes to saved data and for the first review.
3. **Join and test.** Copy the web files to Android with `npx cap sync android`, then `npm test`, the app driven in a browser, and an update from the last released version with a workout half done.
4. **Check.** Start a `reviewer` and an `app-tester` agent who did not write the code.
5. **Fix and repeat.** Fix every BLOCKER and SHOULD FIX, then send the same reviewers the fix to check again. After 3 rounds without approval, stop and tell the user what is disputed.
6. **Merge.** Merge into `master` only when the reviewer and the tester both say APPROVE and the tests pass.
7. **Report.** Short and plain: what changed, what the reviewers found, what was not checked.

Never without asking the user: upload to Google Play, change the website, delete branches, or touch signing keys. GitHub does not let an account approve its own pull request, so approval here is the reviewers' verdict, noted in the pull request.

User data stays on the phone. Every new data field must survive a reload, an update, and a backup in both directions.
