# STATUS — Free Jury Duty Kit

## What was built

A fillable, printable, no-account-required jury duty kit for people summoned to jury service in the United States. Created by **Asdale Dynamics, LLC** (Indiana, formed October 2026), credited in README and LICENSE. No affiliate links, no secrets, no personal data.

Files in the kit:
- `jury-duty-courthouse-checklist.md` + `.html` — before-you-leave, arrival, selection, trial, after-service, expense, and court-specific-notes checklists
- `jury-duty-employer-letter-template.md` + `.html` — fill-in letter to notify a manager or HR of jury service
- `jury-duty-expense-log.md` + `.html` — daily expense and mileage log with reimbursement summary
- `jury-duty-what-to-bring.md` + `.html` — packing list and what to leave at home (court security rules)
- `jury-duty-date-tracker.md` + `.html` — reporting calendar, on-call call-in log, key deadlines, trial schedule
- `idea.md` — Step 0 quality-gate idea record (VERDICT: BUILD)
- `README.md` — overview, Usage section with copy-paste commands, local links, Asdale Dynamics, LLC credit, MIT license pointer
- `LICENSE` — MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`
- `package.json` — `"test": "node --test test.js"`
- `test.js` — 11 automated offline tests (Node built-in test runner)
- `STATUS.md` — this file

## How to run it

Read/print:
```bash
ls
open jury-duty-courthouse-checklist.md      # macOS
xdg-open jury-duty-courthouse-checklist.md  # Linux
# or open any .html in a browser and press Ctrl+P / Cmd+P to print
```

Run the automated test suite (offline, Node only):
```bash
npm install   # no dependencies; installs nothing external
npm test      # runs `node --test test.js`
```

Suggested user workflow:
1. Fill in the Date Tracker first (reporting date, call-in number, deadlines).
2. Complete the Employer Letter and give it to your manager/HR.
3. Print the Checklist and What-to-Bring List the night before your first reporting date.
4. Use the Expense Log each day you serve; save every receipt.
5. After service, file the reimbursement claim and give your employer the proof-of-service document.

## Verification results

`npm test` — 11 tests, 11 pass, 0 fail. Checks cover:
- `idea.md` has VERDICT: BUILD and all required labels
- README has a Usage section with copy-paste commands and credits Asdale Dynamics, LLC
- LICENSE contains the exact copyright line `Copyright (c) 2026 Asdale Dynamics, LLC`
- All 5 Markdown docs and 5 HTML files exist
- 3000+ total words across 3+ substantive docs
- HTML files include print stylesheets
- No stubs, TODOs, or placeholder content
- All README local links resolve to existing files
- Every doc credits Asdale Dynamics, LLC; no affiliate links
- No secrets or personal data patterns detected

## Known gaps

- HTML forms are printable/fillable on screen but do not submit data anywhere (intentional: local-first, no account, no backend).
- Kit is US-focused; court-specific rules vary by jurisdiction — users must confirm details with their local jury clerk.
- General information only, not legal advice (stated in each doc and README).
- Word-count test threshold is 400+ words per doc for 3+ docs and 3000+ total; individual docs vary in length.
