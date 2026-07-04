import { LabContent } from '../types/content';

export const linuxNavigationDrill: LabContent = {
  projectId: 'linux-navigation-drill',
  environment: 'linux',
  description: 'Your mission is to explore the Linux filesystem, locate important directories, inspect files, search logs, and follow live log updates just as a real Linux administrator would.',
  objective: 'Complete 12 story-driven missions to become a Linux Filesystem Detective at Acme Retail.',
  missionNumber: 1,
  totalMissions: 1,
  xpReward: 500,
  questTheme: {
    icon: '🕵️',
    label: 'DEVOPS QUEST',
    callsign: 'Filesystem Detective',
    briefing: 'A new web application was deployed overnight, but users are reporting that the website is unavailable. Before you can fix anything, you must understand how Linux organizes files. Follow the clues.',
    headerBg: 'bg-gradient-to-br from-zinc-900 via-slate-800 to-zinc-900',
    accentText: 'text-amber-400'
  },
  steps: [
    {
      id: 'nav-drill-0',
      title: 'undefined',
      instruction: `### Mission 1: undefined

### Command

\`\`\`console
student@ubuntu:~\$ pwd
\`\`\`

---

### What does this command do?

It displays your current location within the Linux filesystem.

---

### Why are we using it?

Before running destructive commands, administrators first execute pwd to verify they are in the intended directory.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`pwd\` | Prints the absolute path of your current working directory |

---

### Expected Output

\`\`\`console
/home/student
\`\`\`

---

### Enterprise Tip 💡

Before running destructive commands, administrators first execute pwd to verify they are in the intended directory.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'pwd'
    },
    {
      id: 'nav-drill-1',
      title: 'undefined',
      instruction: `### Mission 1: undefined

### Command

\`\`\`console
student@ubuntu:~\$ ls
\`\`\`

---

### What does this command do?

Lists the files and folders in your current directory.

---

### Why are we using it?

Always run ls after changing directories so you know exactly what you are working with.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`ls\` | Lists files and directories |

---

### Expected Output

\`\`\`console
Documents  Downloads  Music  Pictures  Public
\`\`\`

---

### Enterprise Tip 💡

Always run ls after changing directories so you know exactly what you are working with.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'ls'
    },
    {
      id: 'nav-drill-2',
      title: 'undefined',
      instruction: `### Mission 1: undefined

### Command

\`\`\`console
student@ubuntu:~\$ ls -l
\`\`\`

---

### What does this command do?

Lists files showing permissions, ownership, and size.

---

### Why are we using it?

Use this to verify if you have permission to edit or execute a file.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`ls\` | List files |
| \`-l\` | Long format |

---

### Expected Output

\`\`\`console
-rw-r--r-- 1 student student  220 Jul 4 08:00 file.txt
\`\`\`

---

### Enterprise Tip 💡

Use this to verify if you have permission to edit or execute a file.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'ls -l'
    },
    {
      id: 'nav-drill-3',
      title: 'undefined',
      instruction: `### Mission 1: undefined

### Command

\`\`\`console
student@ubuntu:~\$ ls -lh
\`\`\`

---

### What does this command do?

Shows file sizes in KB, MB, or GB instead of raw bytes.

---

### Why are we using it?

When searching for large log files that are filling up the disk, -lh is essential.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`ls\` | List files |
| \`-l\` | Long format |
| \`-h\` | Human readable |

---

### Expected Output

\`\`\`console
-rw-r--r-- 1 student student  14K Jul 4 08:00 data.csv
\`\`\`

---

### Enterprise Tip 💡

When searching for large log files that are filling up the disk, -lh is essential.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'ls -lh'
    },
    {
      id: 'nav-drill-4',
      title: 'undefined',
      instruction: `### Mission 1: undefined

### Command

\`\`\`console
student@ubuntu:~\$ ls -la
\`\`\`

---

### What does this command do?

Shows hidden files (files starting with a dot) in addition to normal files.

---

### Why are we using it?

Configuration files are almost always hidden in Linux. You must use -a to see them.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`ls\` | List files |
| \`-l\` | Long format |
| \`-a\` | All files |

---

### Expected Output

\`\`\`console
drwxr-xr-x 5 student student 4.0K .
-rw-r--r-- 1 student student 3.7K .bashrc
\`\`\`

---

### Enterprise Tip 💡

Configuration files are almost always hidden in Linux. You must use -a to see them.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'ls -la'
    },
    {
      id: 'nav-drill-5',
      title: 'undefined',
      instruction: `### Mission 1: undefined

### Command

\`\`\`console
student@ubuntu:~\$ tree
\`\`\`

---

### What does this command do?

Displays the directory structure as a tree diagram.

---

### Why are we using it?

In deeply nested enterprise projects, tree helps visualize where things live.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`tree\` | Displays directory tree |

---

### Expected Output

\`\`\`console
├── bin
├── etc
└── var
\`\`\`

---

### Enterprise Tip 💡

In deeply nested enterprise projects, tree helps visualize where things live.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'tree'
    },
    {
      id: 'nav-drill-6',
      title: 'undefined',
      instruction: `### Mission 2: undefined

### Command

\`\`\`console
student@ubuntu:~\$ cd /etc
\`\`\`

---

### What does this command do?

Navigates into the specified directory using an absolute path.

---

### Why are we using it?

Absolute paths always start with a / and work no matter where you are.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`cd\` | Change Directory |
| \`/etc\` | Absolute path to system configs |

---

### Expected Output

\`\`\`console
(no output returned silently)
\`\`\`

---

### Enterprise Tip 💡

Absolute paths always start with a / and work no matter where you are.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'cd /etc'
    },
    {
      id: 'nav-drill-7',
      title: 'undefined',
      instruction: `### Mission 2: undefined

### Command

\`\`\`console
student@ubuntu:~\$ cd ..
\`\`\`

---

### What does this command do?

Moves your current location to the parent directory.

---

### Why are we using it?

You can chain these together! cd ../.. moves you up two levels.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`cd\` | Change Directory |
| \`..\` | Parent directory |

---

### Expected Output

\`\`\`console
(no output returned silently)
\`\`\`

---

### Enterprise Tip 💡

You can chain these together! cd ../.. moves you up two levels.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'cd ..'
    },
    {
      id: 'nav-drill-8',
      title: 'undefined',
      instruction: `### Mission 2: undefined

### Command

\`\`\`console
student@ubuntu:~\$ cd ~
\`\`\`

---

### What does this command do?

Teleports you back to your user's home directory.

---

### Why are we using it?

If you get lost, type cd ~ to instantly return to safety.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`cd\` | Change Directory |
| \`~\` | Current user home directory |

---

### Expected Output

\`\`\`console
(no output returned silently)
\`\`\`

---

### Enterprise Tip 💡

If you get lost, type cd ~ to instantly return to safety.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'cd ~'
    },
    {
      id: 'nav-drill-9',
      title: 'undefined',
      instruction: `### Mission 2: undefined

### Command

\`\`\`console
student@ubuntu:~\$ cd -
\`\`\`

---

### What does this command do?

Swaps back to the directory you were in just before this one.

---

### Why are we using it?

This is a massive time saver when bouncing between two deep directories.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`cd\` | Change Directory |
| \`-\` | Previous directory |

---

### Expected Output

\`\`\`console
/etc
\`\`\`

---

### Enterprise Tip 💡

This is a massive time saver when bouncing between two deep directories.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'cd -'
    },
    {
      id: 'nav-drill-10',
      title: 'undefined',
      instruction: `### Mission 3: undefined

### Command

\`\`\`console
student@ubuntu:~\$ clear
\`\`\`

---

### What does this command do?

Clears the terminal output to give you a clean slate.

---

### Why are we using it?

Use this before running a command with lots of output so you can find the beginning easily.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`clear\` | Clears the screen |

---

### Expected Output

\`\`\`console
(no output returned silently)
\`\`\`

---

### Enterprise Tip 💡

Use this before running a command with lots of output so you can find the beginning easily.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'clear'
    },
    {
      id: 'nav-drill-11',
      title: 'undefined',
      instruction: `### Mission 3: undefined

### Command

\`\`\`console
student@ubuntu:~\$ history
\`\`\`

---

### What does this command do?

Shows a list of the commands you have typed previously.

---

### Why are we using it?

You can use the up arrow to scroll through history, or type ! followed by the number to re-run it.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`history\` | Prints history |

---

### Expected Output

\`\`\`console
  1  pwd
  2  ls -la
\`\`\`

---

### Enterprise Tip 💡

You can use the up arrow to scroll through history, or type ! followed by the number to re-run it.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'history'
    },
    {
      id: 'nav-drill-12',
      title: 'undefined',
      instruction: `### Mission 3: undefined

### Command

\`\`\`console
student@ubuntu:~\$ file /bin/bash
\`\`\`

---

### What does this command do?

Analyzes a file and tells you what kind of data it contains.

---

### Why are we using it?

Linux doesn't rely on file extensions (like .txt or .exe). The file command tells you the truth about a file.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`file\` | Determines type |
| \`/bin/bash\` | The file to check |

---

### Expected Output

\`\`\`console
/bin/bash: ELF 64-bit LSB executable
\`\`\`

---

### Enterprise Tip 💡

Linux doesn't rely on file extensions (like .txt or .exe). The file command tells you the truth about a file.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'file /bin/bash'
    },
    {
      id: 'nav-drill-13',
      title: 'undefined',
      instruction: `### Mission 3: undefined

### Command

\`\`\`console
student@ubuntu:~\$ stat /etc/passwd
\`\`\`

---

### What does this command do?

Shows detailed information about a file, including exactly when it was last accessed or modified.

---

### Why are we using it?

In security investigations, stat proves exactly when a file was tampered with.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`stat\` | Displays file status |
| \`/etc/passwd\` | The target file |

---

### Expected Output

\`\`\`console
Access: 2026-07-04 10:00:00.000000000
\`\`\`

---

### Enterprise Tip 💡

In security investigations, stat proves exactly when a file was tampered with.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'stat /etc/passwd'
    },
    {
      id: 'nav-drill-14',
      title: 'undefined',
      instruction: `### Mission 4: undefined

### Command

\`\`\`console
student@ubuntu:~\$ cat /etc/hostname
\`\`\`

---

### What does this command do?

Reads the entire contents of a file and prints it to the screen.

---

### Why are we using it?

Never use cat on massive logs! It will flood your terminal.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`cat\` | Reads files sequentially |
| \`/etc/hostname\` | Target file |

---

### Expected Output

\`\`\`console
ubuntu-prod-server
\`\`\`

---

### Enterprise Tip 💡

Never use cat on massive logs! It will flood your terminal.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'cat /etc/hostname'
    },
    {
      id: 'nav-drill-15',
      title: 'undefined',
      instruction: `### Mission 4: undefined

### Command

\`\`\`console
student@ubuntu:~\$ less /etc/services
\`\`\`

---

### What does this command do?

Opens a file in an interactive pager.

---

### Why are we using it?

Press q to quit less. Press / to search for specific words.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`less\` | Opens scrollable viewer |
| \`/etc/services\` | Large config file |

---

### Expected Output

\`\`\`console
tcpmux   1/tcp
\`\`\`

---

### Enterprise Tip 💡

Press q to quit less. Press / to search for specific words.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'less /etc/services'
    },
    {
      id: 'nav-drill-16',
      title: 'undefined',
      instruction: `### Mission 4: undefined

### Command

\`\`\`console
student@ubuntu:~\$ head -n 5 /etc/passwd
\`\`\`

---

### What does this command do?

Prints the first few lines of a file.

---

### Why are we using it?

Combine head with logs to see what happened right after a service started.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`head\` | Outputs first part |
| \`-n 5\` | Only 5 lines |
| \`/etc/passwd\` | Target |

---

### Expected Output

\`\`\`console
root:x:0:0:root:/root:/bin/bash
\`\`\`

---

### Enterprise Tip 💡

Combine head with logs to see what happened right after a service started.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'head -n 5 /etc/passwd'
    },
    {
      id: 'nav-drill-17',
      title: 'undefined',
      instruction: `### Mission 5: undefined

### Command

\`\`\`console
student@ubuntu:~\$ tail /var/log/syslog
\`\`\`

---

### What does this command do?

Prints the last 10 lines of a file by default.

---

### Why are we using it?

When an app crashes, the error is almost always at the very bottom.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`tail\` | Outputs last part |
| \`/var/log/syslog\` | System log |

---

### Expected Output

\`\`\`console
System started.
\`\`\`

---

### Enterprise Tip 💡

When an app crashes, the error is almost always at the very bottom.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'tail /var/log/syslog'
    },
    {
      id: 'nav-drill-18',
      title: 'undefined',
      instruction: `### Mission 5: undefined

### Command

\`\`\`console
student@ubuntu:~\$ tail -f /var/log/syslog
\`\`\`

---

### What does this command do?

Streams the end of the file live to your terminal.

---

### Why are we using it?

Run this while triggering an action to watch for errors as they happen.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`tail\` | Outputs last part |
| \`-f\` | Follow appended data |

---

### Expected Output

\`\`\`console
Waiting for connections...
\`\`\`

---

### Enterprise Tip 💡

Run this while triggering an action to watch for errors as they happen.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'tail -f /var/log/syslog'
    },
    {
      id: 'nav-drill-19',
      title: 'undefined',
      instruction: `### Mission 6: undefined

### Command

\`\`\`console
student@ubuntu:~\$ grep 'ERROR' /var/log/syslog
\`\`\`

---

### What does this command do?

Scans the file and prints lines containing the exact text.

---

### Why are we using it?

grep acts like a search engine for your files.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`grep\` | Global Regular Expression Print |
| \`'ERROR'\` | Target string |

---

### Expected Output

\`\`\`console
ERROR: Database connection failed.
\`\`\`

---

### Enterprise Tip 💡

grep acts like a search engine for your files.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'grep \'ERROR\' /var/log/syslog'
    },
    {
      id: 'nav-drill-20',
      title: 'undefined',
      instruction: `### Mission 6: undefined

### Command

\`\`\`console
student@ubuntu:~\$ grep -i 'error' /var/log/syslog
\`\`\`

---

### What does this command do?

Searches for the text regardless of uppercase or lowercase.

---

### Why are we using it?

Use -i when you aren't sure if the developer capitalized the error message.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`grep\` | Search command |
| \`-i\` | Case insensitive |
| \`'error'\` | String |

---

### Expected Output

\`\`\`console
Error starting service.
\`\`\`

---

### Enterprise Tip 💡

Use -i when you aren't sure if the developer capitalized the error message.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'grep -i \'error\' /var/log/syslog'
    },
    {
      id: 'nav-drill-21',
      title: 'undefined',
      instruction: `### Mission 6: undefined

### Command

\`\`\`console
student@ubuntu:~\$ grep -n 'ERROR' /var/log/syslog
\`\`\`

---

### What does this command do?

Searches and prepends the exact line number where the match was found.

---

### Why are we using it?

Use this to find exactly where in a 10,000 line log file the error occurred.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`grep\` | Search |
| \`-n\` | Show line number |

---

### Expected Output

\`\`\`console
1042:ERROR: Timeout
\`\`\`

---

### Enterprise Tip 💡

Use this to find exactly where in a 10,000 line log file the error occurred.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'grep -n \'ERROR\' /var/log/syslog'
    },
    {
      id: 'nav-drill-22',
      title: 'undefined',
      instruction: `### Mission 7: undefined

### Command

\`\`\`console
student@ubuntu:~\$ wc /etc/passwd
\`\`\`

---

### What does this command do?

Counts the lines, words, and characters in a file.

---

### Why are we using it?

Use wc -l to only count lines, which is useful for counting records.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`wc\` | Word count |
| \`/etc/passwd\` | Target |

---

### Expected Output

\`\`\`console
40  65  2000 /etc/passwd
\`\`\`

---

### Enterprise Tip 💡

Use wc -l to only count lines, which is useful for counting records.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'wc /etc/passwd'
    },
    {
      id: 'nav-drill-23',
      title: 'undefined',
      instruction: `### Mission 8: undefined

### Command

\`\`\`console
student@ubuntu:~\$ echo 'Hello'
\`\`\`

---

### What does this command do?

Prints whatever text you give it back to the terminal.

---

### Why are we using it?

Echo is heavily used in scripts to print status messages or pass text into files.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`echo\` | Prints text |
| \`'Hello'\` | Text to print |

---

### Expected Output

\`\`\`console
Hello
\`\`\`

---

### Enterprise Tip 💡

Echo is heavily used in scripts to print status messages or pass text into files.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'echo \'Hello\''
    },
    {
      id: 'nav-drill-24',
      title: 'undefined',
      instruction: `### Mission 8: undefined

### Command

\`\`\`console
student@ubuntu:~\$ echo 'Investigation' > report.txt
\`\`\`

---

### What does this command do?

Takes the output of a command and writes it into a file, overwriting existing content.

---

### Why are we using it?

Be extremely careful. If the file exists, > instantly deletes the old contents.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`echo\` | Prints text |
| \`>\` | Redirect (overwrite) |
| \`report.txt\` | Destination |

---

### Expected Output

\`\`\`console
(no output returned silently)
\`\`\`

---

### Enterprise Tip 💡

Be extremely careful. If the file exists, > instantly deletes the old contents.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'echo \'Investigation\' > report.txt'
    },
    {
      id: 'nav-drill-25',
      title: 'undefined',
      instruction: `### Mission 8: undefined

### Command

\`\`\`console
student@ubuntu:~\$ echo 'Found error' >> report.txt
\`\`\`

---

### What does this command do?

Adds the output to the bottom of the file safely.

---

### Why are we using it?

Always use >> when adding notes to a log or report so you don't destroy previous work.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`echo\` | Prints text |
| \`>>\` | Redirect (append) |
| \`report.txt\` | Destination |

---

### Expected Output

\`\`\`console
(no output returned silently)
\`\`\`

---

### Enterprise Tip 💡

Always use >> when adding notes to a log or report so you don't destroy previous work.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'echo \'Found error\' >> report.txt'
    },
    {
      id: 'nav-drill-26',
      title: 'undefined',
      instruction: `### Mission 9: undefined

### Command

\`\`\`console
student@ubuntu:~\$ ls -l | wc -l
\`\`\`

---

### What does this command do?

Takes the output of the left command and feeds it as input to the right command.

---

### Why are we using it?

Pipes are the true superpower of Linux. They let you snap small tools together.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`ls -l\` | Lists files |
| \`|\` | The Pipe |
| \`wc -l\` | Counts lines |

---

### Expected Output

\`\`\`console
15
\`\`\`

---

### Enterprise Tip 💡

Pipes are the true superpower of Linux. They let you snap small tools together.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'ls -l | wc -l'
    },
    {
      id: 'nav-drill-27',
      title: 'undefined',
      instruction: `### Mission 10: undefined

### Command

\`\`\`console
student@ubuntu:~\$ mkdir test && cd test
\`\`\`

---

### What does this command do?

Runs the second command ONLY if the first command succeeds without errors.

---

### Why are we using it?

This is heavily used in CI/CD pipelines to ensure safe execution order.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`mkdir\` | Create folder |
| \`&&\` | Logical AND |
| \`cd\` | Change folder |

---

### Expected Output

\`\`\`console
(no output returned silently)
\`\`\`

---

### Enterprise Tip 💡

This is heavily used in CI/CD pipelines to ensure safe execution order.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'mkdir test && cd test'
    },
    {
      id: 'nav-drill-28',
      title: 'undefined',
      instruction: `### Mission 10: undefined

### Command

\`\`\`console
student@ubuntu:~\$ cd /fake || echo 'Failed'
\`\`\`

---

### What does this command do?

Runs the second command ONLY if the first command FAILS.

---

### Why are we using it?

Use this to print custom error messages or run a backup plan if a command fails.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`cd /fake\` | Command that fails |
| \`||\` | Logical OR |
| \`echo\` | Fallback command |

---

### Expected Output

\`\`\`console
Failed
\`\`\`

---

### Enterprise Tip 💡

Use this to print custom error messages or run a backup plan if a command fails.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'cd /fake || echo \'Failed\''
    },
    {
      id: 'nav-drill-29',
      title: 'undefined',
      instruction: `### Mission 10: undefined

### Command

\`\`\`console
student@ubuntu:~\$ pwd ; ls
\`\`\`

---

### What does this command do?

Runs the commands one after another, regardless of if the first one fails or succeeds.

---

### Why are we using it?

Use semicolons when you just want to run multiple independent commands in one line.

---

### Command Breakdown

| Part | Meaning |
| ---- | ------- |
| \`pwd\` | First command |
| \`;\` | Sequential separator |
| \`ls\` | Second command |

---

### Expected Output

\`\`\`console
/home
Documents
\`\`\`

---

### Enterprise Tip 💡

Use semicolons when you just want to run multiple independent commands in one line.

---

### Verification

Run the command in the terminal to advance.
`,
      command: 'pwd ; ls'
    }
  ]
};
