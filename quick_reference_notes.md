# Quick Reference Notes & Code Breakdown

This document serves as a reference manual for the features, bug fixes, and verification tools implemented for the **Filesystem Detective: Navigation Drill** interactive terminal simulator.

---

## 🛠️ Code Breakdown by File

### 1. [Terminal.tsx](file:///Users/raphaelgab-momoh/rcprojects/src/components/Terminal.tsx)

- **Semicolon (`;`) & Logical OR (`||`) Command Chaining** (Lines 1275-1314):
  - Splitting command inputs on `;` and executing sequentially.
  - Splitting on `||` and executing the right-side command if the left-side fails (e.g. `cd /fake-dir` failing to resolve).
- **New Simulators Added**:
  - `file`: Matches directories, ASCII text files, and simulated ELF binary headers (`/bin/bash`).
  - `stat`: Outputting simulated blocks, permissions, timestamps, owner info, and file sizes.
  - `head`: Top-lines extraction supporting `-n <lines>` option.
  - `less` / `more`: Simple interactive text paging simulator with termination footer.
  - `wc`: Fixed argument parsing to ignore flags starting with `-` when identifying target paths.

---

### 2. [LabView.tsx](file:///Users/raphaelgab-momoh/rcprojects/src/components/LabView.tsx)

- **Dynamic XP Counter** (Lines 1285-1293):
  - Changed the static lab reward label (which previously displayed a static `500 XP`) into an active session progress indicator.
  - Formula: `Math.round((currentStepIndex / lab.steps.length) * lab.xpReward)`
  - Renders as: `[Earned XP] / [Total XP] XP Earned` (e.g. `250 / 500 XP Earned`).
- **DevOps Quest Badge Contrast** (Line 1173):
  - Converted the quest type card to a premium dark slate variant using `bg-zinc-900` background and high-contrast styling.

---

### 3. [linuxNavigationDrill.ts](file:///Users/raphaelgab-momoh/rcprojects/src/data/linuxNavigationDrill.ts)

- **Redirection Validation**:
  - Appended `&& cat report.txt` to steps 27 and 28 so redirection outputs print to the terminal instantly for student self-validation.

---

## 📋 Navigation Drill: 32 Commands Step-by-Step Breakdown

Below is the technical breakdown of the 32 target commands executed sequentially in the lab:

1. **`pwd`**
   - *Description*: Print Working Directory. Outputs the absolute path of the current shell session.
2. **`ls`**
   - *Description*: List contents of the current directory (skips hidden files starting with a dot).
3. **`ls -l`**
   - *Description*: Lists directory files in long format, showing owner permissions, size, and timestamp details.
4. **`ls -lh`**
   - *Description*: Long listing format with human-readable file sizes (e.g., `4.2M` instead of raw byte counts).
5. **`ls -la`**
   - *Description*: Long listing of all directory contents, including dotfiles (e.g. `.bashrc`, `.profile`) and links (`.`, `..`).
6. **`tree`**
   - *Description*: Renders a graphic filesystem tree layout starting from the user's active directory.
7. **`sudo find /var/log -type f -exec du -h {} + 2>/dev/null | sort -rh | head -5`**
   - *Description*: Finds regular files under `/var/log`, retrieves human-readable disk usage, sorts numerically in descending order, and returns the top 5 largest files.
8. **`tail -n 50 -f /var/log/syslog`**
   - *Description*: Outputs the final 50 lines of syslog and begins following logs in active real-time.
9. **`cd /etc`**
   - *Description*: Change directory to absolute path `/etc`.
10. **`cd ..`**
    - *Description*: Steps up one level into the parent directory.
11. **`cd ~`**
    - *Description*: Navigates back to the current user's home folder (`/home/user`).
12. **`cd -`**
    - *Description*: Toggles navigation back to the previous working directory (uses `$OLDPWD` log).
13. **`clear`**
    - *Description*: Erases all previous terminal outputs, resetting the shell view window.
14. **`history`**
    - *Description*: Prints the numbered list of executed shell inputs for the session.
15. **`file /bin/bash`**
    - *Description*: Determines file signature/type (identifies `/bin/bash` as an ELF 64-bit LSB executable binary).
16. **`stat /etc/passwd`**
    - *Description*: Outputs detailed inode, block usage, permissions, ownership, and timestamp information.
17. **`cat /etc/hostname`**
    - *Description*: Prints the raw file contents of host naming configuration (`ubuntu-prod-server`).
18. **`less /etc/services`**
    - *Description*: Pages service lookup file dynamically with an interactive pager footer prompt.
19. **`head -n 5 /etc/passwd`**
    - *Description*: Prints the first 5 lines of the password record file.
20. **`tail /var/log/syslog`**
    - *Description*: Prints the last 10 lines of the system log file.
21. **`tail -f /var/log/syslog`**
    - *Description*: Live streams system log lines as they append.
22. **`grep 'ERROR' /var/log/syslog`**
    - *Description*: Filters and prints lines in syslog containing the exact keyword `'ERROR'`.
23. **`grep -i 'error' /var/log/syslog`**
    - *Description*: Filters and prints lines in syslog containing case-insensitive matches for `'error'`.
24. **`grep -n 'ERROR' /var/log/syslog`**
    - *Description*: Prints matches for `'ERROR'` pre-pended by their line number in syslog.
25. **`wc /etc/passwd`**
    - *Description*: Counts lines, words, and character bytes inside `/etc/passwd`.
26. **`echo 'Hello World'`**
    - *Description*: Prints the plain text literal `'Hello World'` to standard output.
27. **`echo 'Investigation started' > report.txt && cat report.txt`**
    - *Description*: Overwrites/creates `report.txt` with string, and outputs content to standard output sequentially.
28. **`echo 'Found timeout error' >> report.txt && cat report.txt`**
    - *Description*: Appends logs to `report.txt`, and verifies contents.
29. **`ls -la | wc -l`**
    - *Description*: Pipes directory entries list to line-counter, reporting total item count (including hidden files).
30. **`mkdir backup && cd backup`**
    - *Description*: Creates new directory `backup` and enters it sequential-chaining style.
31. **`cd /fake-dir || echo 'Directory missing!'`**
    - *Description*: Attempts entry into fake path; prints fallback warning since left side returns exit status 1.
32. **`pwd ; ls`**
    - *Description*: Sequential command statement that reports path, then prints contents of `/backup`.

---

## 📋 Git Hooks & Pre-commit Automation: 8 Steps Command Breakdown

Below is the technical breakdown of the 8 target commands executed in the lab:

1. **`cd /home/user/project`**
   - *Description*: Changes the current working directory to the project repository folder where local git is initialized.
2. **`ls -la .git/hooks`**
   - *Description*: Lists all files inside the local git hooks folder, showing default sample templates.
3. **`echo '#!/bin/sh' > .git/hooks/pre-commit`**
   - *Description*: Initializes a new pre-commit hook file starting with a standard shell shebang header.
4. **`echo 'npm run lint || exit 1' >> .git/hooks/pre-commit`**
   - *Description*: Appends validation command statements (lint checking) that reject commits if they fail.
5. **`chmod +x .git/hooks/pre-commit`**
   - *Description*: Sets execute permissions on the hook script so Git can run it.
6. **`.git/hooks/pre-commit`**
   - *Description*: Executes the script manually to test logic before committing.
7. **`git commit -m "feat: user authentication"`**
   - *Description*: Triggers the pre-commit hook which rejects the commit due to simulated lint errors.
8. **`git commit -m "feat: user authentication" --no-verify`**
   - *Description*: Bypasses pre-commit validations using the `--no-verify` override argument.

---

## 💳 Pricing & Bootcamp Pro Redirection

We integrated the **Upgrade to Pro** banner action in [ProjectGrid.tsx](file:///Users/raphaelgab-momoh/rcprojects/src/components/ProjectGrid.tsx). When a user clicks the "Upgrade to Pro" action button, the application opens the main Bootcamp subscription path in a new browser tab:
- **Target URL**: `https://skill-sch.com/pricing`

---

## 📋 CI Architecture: Webhooks, Runners & Pipelines: 7 Steps Command Breakdown

Below is the technical breakdown of the 7 target commands executed in the lab:

1. **`cd /home/user/actions-runner`**
   - *Description*: Changes the current working directory to the runner configuration workspace.
2. **`cat .github/workflows/ci.yml`**
   - *Description*: Inspects the yaml structure of the repository pipeline workflow definition file.
3. **`./config.sh --url https://github.com/acme/app --token REG_TOKEN`**
   - *Description*: Performs connection and security registration handshakes with GitHub repository endpoints.
4. **`./run.sh`**
   - *Description*: Starts the active loop thread of the self-hosted runner process to listen for queued tasks.
5. **`curl -s http://localhost:8080/webhook-receiver`**
   - *Description*: Tests connection/health parameters of the webhook forwarder API gateway.
6. **`curl -X POST -H "Content-Type: application/json" -d '{"event":"push","ref":"refs/heads/main"}' http://localhost:8080/webhook-receiver`**
   - *Description*: Manually dispatches a push notification webhook trigger payload to queue job pipelines.
7. **`tail -n 15 /var/log/runner.log`**
   - *Description*: Outputs recent logs from the runner listener to verify that the job build task processed successfully.

---

## 🤖 Automated Verification Agent

To guarantee that all steps of the **Navigation Drill**, **Advanced Git Lab**, **Git Hooks Lab**, and **CI Architecture Lab** run with zero errors, we built a command verification suite:

### Execution Command:
```bash
node scripts/verify-drill-outputs.cjs
```

### Purpose and Checks:
1. **Directory Path Resolution**: Asserts that `cd` commands correctly mutate current directory states.
2. **Flag Handling**: Validates that options such as `-la`, `-i`, `-n`, and `-l` parse correctly without operand faults.
3. **No Empty Outputs**: Blocks commands that return undefined or unexpected blank values (except for naturally empty ones like `ls` in empty folders or `cd`).
4. **Error Catching**: Halts execution and prints a diagnostic trace if any command outputs `Command not simulated`, `No such file`, or `command not found`.

---

## ⚡ Deployment & FTP Socket Lock Workaround

When deploying updates via FTP to Hostinger servers, connections can drop or timeout, leaving temporary hidden lockfiles (e.g. `.in..htaccess.`) on the filesystem. Since the daemon holds onto these files:
1. Retried transfers will throw a `550: File already exists` or `Access denied` error.
2. **Workaround**: We rename the remote target directory (`mv rcprojects rcprojects-old`) to release socket locks, perform a clean mirror deployment, and then delete the old directory (`rm -rf rcprojects-old`). This ensures zero deployment downtime.
