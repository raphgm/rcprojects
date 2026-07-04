import { LabContent } from '../types/content';

export const gitAdvancedLab: LabContent = {
  projectId: 'advanced-git-lab',
  environment: 'linux',
  description: 'Master advanced Git operations: rebasing branch histories, cherry-picking specific commits across branches, and navigating Git reflogs to trace or recover commits.',
  objective: 'Complete the advanced branch operations, apply a hotfix patch, perform a rebase, and inspect reflogs in the repository.',
  missionNumber: 1,
  totalMissions: 1,
  xpReward: 500,
  questTheme: {
    icon: '🐙',
    label: 'GIT QUEST',
    callsign: 'Advanced Git Operations',
    briefing: 'Your team is preparing for a production release. A critical patch exists in a hotfix branch, but your features must be rebased on main. Use cherry-pick, rebase, and reflogs to align history.',
    headerBg: 'bg-gradient-to-br from-indigo-950 via-slate-900 to-zinc-950',
    accentText: 'text-indigo-400'
  },
  steps: [
    {
      id: 'git-adv-0',
      title: "Check repository status",
      instruction: "Run the command to check the status of your current Git working tree.",
      summary: "Inspects which branch you are on and if you have unstaged changes.",
      whyNeeded: "Checking git status is the primary baseline operation before running rebases or merges.",
      commands: [
        { text: "git status", explanation: "Shows active branch name and working tree status." }
      ],
      expectedOutput: "On branch main\nYour branch is up to date with 'origin/main'.\n\nnothing to commit, working tree clean",
      hint: "Type 'git status' and press Enter to inspect the active directory.",
      command: "git status"
    },
    {
      id: 'git-adv-1',
      title: "List branches",
      instruction: "Run the command to list all local branches in the repository.",
      summary: "Prints list of branches and flags the current active branch with an asterisk (*).",
      whyNeeded: "Checking existing branches avoids creating duplicate branches and helps confirm names.",
      commands: [
        { text: "git branch", explanation: "Lists all local branches in the repository." }
      ],
      expectedOutput: "* main\n  main\n  feature/auth\n  hotfix-patch",
      hint: "Use 'git branch' to view list of repository branches.",
      command: "git branch"
    },
    {
      id: 'git-adv-2',
      title: "Switch branch",
      instruction: "Run the command to switch your working branch to feature/auth.",
      summary: "Checks out the feature branch to prepare for the cherry-pick task.",
      whyNeeded: "You must checkout a branch before applying rebases or committing files to it.",
      commands: [
        { text: "git checkout feature/auth", explanation: "Switches working directory refs to feature/auth." }
      ],
      expectedOutput: "Switched to branch 'feature/auth'",
      hint: "Checkout 'feature/auth' to swap workspace branches.",
      command: "git checkout feature/auth"
    },
    {
      id: 'git-adv-3',
      title: "Inspect commit logs",
      instruction: "Run the command to print a one-line summary of commits in the history.",
      summary: "Displays commit hashes and their messages on the current branch.",
      whyNeeded: "Log inspections provide the commit SHA hashes required for cherry-picking.",
      commands: [
        { text: "git log --oneline", explanation: "Lists commits on the current branch in single-line format." }
      ],
      expectedOutput: "* a7b8c9d (HEAD -> feature/auth) feat: add user authentication\n* e1f2a3b fix: resolve API endpoint collision\n* 9b8c7d6 initial commit",
      hint: "Run 'git log --oneline' to view a condensed list of commit history.",
      command: "git log --oneline"
    },
    {
      id: 'git-adv-4',
      title: "Cherry-pick hotfix commit",
      instruction: "Run the command to cherry-pick the hotfix commit 'c3f5a2b' into feature/auth.",
      summary: "Applies a specific commit from another branch without doing a full merge.",
      whyNeeded: "Cherry-picking is used when you need a single isolated change or patch from another branch immediately.",
      commands: [
        { text: "git cherry-pick c3f5a2b", explanation: "Copies the changes from commit c3f5a2b onto your active branch." }
      ],
      expectedOutput: "[feature/auth c3f5a2b] hotfix: patch memory leak in Auth handler\n 1 file changed, 15 insertions(+)\n create mode 100644 auth-patch.js",
      hint: "Type 'git cherry-pick c3f5a2b' to apply the memory leak patch.",
      command: "git cherry-pick c3f5a2b"
    },
    {
      id: 'git-adv-5',
      title: "Rebase onto main",
      instruction: "Run the command to rebase your feature branch changes onto main.",
      summary: "Reapplies commits on top of another base tip to keep branch history linear.",
      whyNeeded: "Rebasing avoids messy merge commits and keeps the repository history clean and readable.",
      commands: [
        { text: "git rebase main", explanation: "Reapplies feature/auth commits on top of the main branch commits." }
      ],
      expectedOutput: "Successfully rebased and updated refs/heads/feature/auth.",
      hint: "Run 'git rebase main' to rebase feature/auth changes.",
      command: "git rebase main"
    },
    {
      id: 'git-adv-6',
      title: "Inspect reflogs",
      instruction: "Run the command to print the reflog history.",
      summary: "Displays local repository HEAD movements (checkouts, commits, rebases).",
      whyNeeded: "Reflogs track local history and let you restore deleted branches or recover lost commits.",
      commands: [
        { text: "git reflog", explanation: "Shows list of HEAD changes and their relative steps." }
      ],
      expectedOutput: "a7b8c9d HEAD@{0}: rebase finished: returning to refs/heads/feature/auth\ne1f2a3b HEAD@{1}: cherry-pick: hotfix: patch memory leak in Auth handler\n9b8c7d6 HEAD@{2}: checkout: switching from main to feature/auth",
      hint: "Type 'git reflog' to view the movement log of the HEAD pointer.",
      command: "git reflog"
    }
  ]
};
