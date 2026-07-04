import { LabContent } from '../types/content';

export const gitHooksLab: LabContent = {
  projectId: 'git-hooks-lab',
  environment: 'linux',
  description: 'Master Git Hooks and Pre-commit Automation: write custom pre-commit shell checks, manage executables using chmod, and learn how to bypass pre-commit rejections.',
  objective: 'Configure a local pre-commit hook script, set executable permissions, test hook trigger failures, and bypass checks using --no-verify.',
  missionNumber: 1,
  totalMissions: 1,
  xpReward: 500,
  questTheme: {
    icon: '🪝',
    label: 'GIT QUEST',
    callsign: 'Git Hooks & Automation',
    briefing: 'Acme code quality standards require ESLint validation before committing. Set up a pre-commit validation hook in the repository and learn to troubleshoot and bypass it.',
    headerBg: 'bg-gradient-to-br from-indigo-950 via-slate-900 to-emerald-950',
    accentText: 'text-emerald-400'
  },
  steps: [
    {
      id: 'git-hook-0',
      title: "Change to project directory",
      instruction: "Navigate into the workspace repository folder `/home/user/project`.",
      summary: "Swaps active path context to verify git directory availability.",
      whyNeeded: "Git hooks must be configured directly within the .git folder of the active project repository.",
      commands: [
        { text: "cd /home/user/project", explanation: "Moves current context to the project folder." }
      ],
      expectedOutput: "Changed directory to: /home/user/project",
      hint: "Use 'cd /home/user/project' to navigate to the repository.",
      command: "cd /home/user/project"
    },
    {
      id: 'git-hook-1',
      title: "Inspect hooks directory",
      instruction: "Run the command to list files in the `.git/hooks` folder.",
      summary: "Lists existing sample hook templates configured by default.",
      whyNeeded: "Looking at .git/hooks lets you discover what event triggers (pre-commit, pre-push, prepare-commit-msg) exist.",
      commands: [
        { text: "ls -la .git/hooks", explanation: "Lists all files inside the local git hooks folder." }
      ],
      expectedOutput: "total 40\ndrwxr-xr-x 2 user user 4096 Jul 4 12:00 .\ndrwxr-xr-x 8 user user 4096 Jul 4 12:00 ..\n-rwxr-xr-x 1 user user  478 Jul 4 12:00 applypatch-msg.sample\n-rwxr-xr-x 1 user user  896 Jul 4 12:00 commit-msg.sample\n-rwxr-xr-x 1 user user 3072 Jul 4 12:00 pre-commit.sample",
      hint: "List the hooks folder using 'ls -la .git/hooks'.",
      command: "ls -la .git/hooks"
    },
    {
      id: 'git-hook-2',
      title: "Create pre-commit hook file",
      instruction: "Create a new file `.git/hooks/pre-commit` starting with a shell shebang header.",
      summary: "Writes the header shebang string redirection to construct the hook shell script.",
      whyNeeded: "Any git hook script must begin with a shebang header (e.g. #!/bin/sh) so the shell knows how to execute it.",
      commands: [
        { text: "echo '#!/bin/sh' > .git/hooks/pre-commit", explanation: "Creates or overwrites pre-commit hook file with shebang line." }
      ],
      expectedOutput: "",
      hint: "Run 'echo \"#!/bin/sh\" > .git/hooks/pre-commit' to initialize the script file.",
      command: "echo '#!/bin/sh' > .git/hooks/pre-commit"
    },
    {
      id: 'git-hook-3',
      title: "Add validation commands to hook",
      instruction: "Append testing commands to `.git/hooks/pre-commit` so that linting validation runs prior to commits.",
      summary: "Appends shell logic blocks to the pre-commit script.",
      whyNeeded: "Standard pre-commit files run tasks like test suites or linters and block commits if they return exit status 1.",
      commands: [
        { text: "echo 'npm run lint || exit 1' >> .git/hooks/pre-commit", explanation: "Appends automated npm lint validations to the hook script." }
      ],
      expectedOutput: "",
      hint: "Use '>>' to append 'npm run lint || exit 1' to the file.",
      command: "echo 'npm run lint || exit 1' >> .git/hooks/pre-commit"
    },
    {
      id: 'git-hook-4',
      title: "Make hook script executable",
      instruction: "Set execute permissions on the newly created `.git/hooks/pre-commit` script.",
      summary: "Grants executable permissions using the chmod program utility.",
      whyNeeded: "Git ignores hook scripts that are not executable. You must run chmod +x to activate them.",
      commands: [
        { text: "chmod +x .git/hooks/pre-commit", explanation: "Sets file permissions to executable status." }
      ],
      expectedOutput: "",
      hint: "Type 'chmod +x .git/hooks/pre-commit' to make it executable.",
      command: "chmod +x .git/hooks/pre-commit"
    },
    {
      id: 'git-hook-5',
      title: "Test hook execution manually",
      instruction: "Run the pre-commit hook script manually to test its output.",
      summary: "Runs script relative from workspace path directly to check outputs.",
      whyNeeded: "Running hooks manually helps debug shell errors before triggering git commit tasks.",
      commands: [
        { text: ".git/hooks/pre-commit", explanation: "Executes the pre-commit hook directly in the shell." }
      ],
      expectedOutput: "Running pre-commit hook...\n✔ Formatting check passed\n✖ Linting check failed (ESLint errors in auth.js)",
      hint: "Execute '.git/hooks/pre-commit' in your terminal directly.",
      command: ".git/hooks/pre-commit"
    },
    {
      id: 'git-hook-6',
      title: "Attempt Git commit",
      instruction: "Try committing your changes using standard commit commands.",
      summary: "Asserts that commits are correctly blocked by the failing pre-commit script.",
      whyNeeded: "Ensures the pre-commit hook actively blocks bad code changes from reaching the commit history.",
      commands: [
        { text: 'git commit -m "feat: user authentication"', explanation: "Triggers pre-commit validation hook during commit check." }
      ],
      expectedOutput: "Running pre-commit hook...\n✔ Formatting check passed\n✖ Linting check failed (ESLint errors in auth.js)\nerror: ref rejected: pre-commit hook failed",
      hint: 'Type \'git commit -m "feat: user authentication"\' to watch the hook trigger and fail.',
      command: 'git commit -m "feat: user authentication"'
    },
    {
      id: 'git-hook-7',
      title: "Bypass pre-commit hook",
      instruction: "Run git commit with the flag to bypass pre-commit hook validations.",
      summary: "Bypasses pre-commit validations using the git --no-verify override argument.",
      whyNeeded: "Sometimes hooks fail due to environment issues or linting bugs. You can bypass them using --no-verify.",
      commands: [
        { text: 'git commit -m "feat: user authentication" --no-verify', explanation: "Instructs Git to commit changes without running pre-commit hooks." }
      ],
      expectedOutput: "[main abc1234] feat: user authentication\n 1 file changed, 1 insertion(+)\n create mode 100644 index.js",
      hint: 'Add \'--no-verify\' to your commit command: \'git commit -m "feat: user authentication" --no-verify\'.',
      command: 'git commit -m "feat: user authentication" --no-verify'
    }
  ]
};
