const fs = require('fs');

const cmds = [
  {m:1, c:"pwd", d:"Print Working Directory", w:"It displays your current location within the Linux filesystem.", o:"/home/student", t:"Before running destructive commands, administrators first execute pwd to verify they are in the intended directory.", parts:[["pwd", "Prints the absolute path of your current working directory"]]},
  {m:1, c:"ls", d:"List directory contents", w:"Lists the files and folders in your current directory.", o:"Documents  Downloads  Music  Pictures  Public", t:"Always run ls after changing directories so you know exactly what you are working with.", parts:[["ls", "Lists files and directories"]]},
  {m:1, c:"ls -l", d:"Long listing format", w:"Lists files showing permissions, ownership, and size.", o:"-rw-r--r-- 1 student student  220 Jul 4 08:00 file.txt", t:"Use this to verify if you have permission to edit or execute a file.", parts:[["ls", "List files"], ["-l", "Long format"]]},
  {m:1, c:"ls -lh", d:"Human readable sizes", w:"Shows file sizes in KB, MB, or GB instead of raw bytes.", o:"-rw-r--r-- 1 student student  14K Jul 4 08:00 data.csv", t:"When searching for large log files that are filling up the disk, -lh is essential.", parts:[["ls", "List files"], ["-l", "Long format"], ["-h", "Human readable"]]},
  {m:1, c:"ls -la", d:"List all files", w:"Shows hidden files (files starting with a dot) in addition to normal files.", o:"drwxr-xr-x 5 student student 4.0K .\\n-rw-r--r-- 1 student student 3.7K .bashrc", t:"Configuration files are almost always hidden in Linux. You must use -a to see them.", parts:[["ls", "List files"], ["-l", "Long format"], ["-a", "All files"]]},
  {m:1, c:"tree", d:"View filesystem hierarchy", w:"Displays the directory structure as a tree diagram.", o:"├── bin\\n├── etc\\n└── var", t:"In deeply nested enterprise projects, tree helps visualize where things live.", parts:[["tree", "Displays directory tree"]]},
  {m:2, c:"cd /etc", d:"Change Directory (Absolute)", w:"Navigates into the specified directory using an absolute path.", o:"", t:"Absolute paths always start with a / and work no matter where you are.", parts:[["cd", "Change Directory"], ["/etc", "Absolute path to system configs"]]},
  {m:2, c:"cd ..", d:"Move up one level", w:"Moves your current location to the parent directory.", o:"", t:"You can chain these together! cd ../.. moves you up two levels.", parts:[["cd", "Change Directory"], ["..", "Parent directory"]]},
  {m:2, c:"cd ~", d:"Return to Home", w:"Teleports you back to your user's home directory.", o:"", t:"If you get lost, type cd ~ to instantly return to safety.", parts:[["cd", "Change Directory"], ["~", "Current user home directory"]]},
  {m:2, c:"cd -", d:"Return to previous directory", w:"Swaps back to the directory you were in just before this one.", o:"/etc", t:"This is a massive time saver when bouncing between two deep directories.", parts:[["cd", "Change Directory"], ["-", "Previous directory"]]},
  {m:3, c:"clear", d:"Clear terminal screen", w:"Clears the terminal output to give you a clean slate.", o:"", t:"Use this before running a command with lots of output so you can find the beginning easily.", parts:[["clear", "Clears the screen"]]},
  {m:3, c:"history", d:"View command history", w:"Shows a list of the commands you have typed previously.", o:"  1  pwd\\n  2  ls -la", t:"You can use the up arrow to scroll through history, or type ! followed by the number to re-run it.", parts:[["history", "Prints history"]]},
  {m:3, c:"file /bin/bash", d:"Determine file type", w:"Analyzes a file and tells you what kind of data it contains.", o:"/bin/bash: ELF 64-bit LSB executable", t:"Linux doesn't rely on file extensions (like .txt or .exe). The file command tells you the truth about a file.", parts:[["file", "Determines type"], ["/bin/bash", "The file to check"]]},
  {m:3, c:"stat /etc/passwd", d:"View file status", w:"Shows detailed information about a file, including exactly when it was last accessed or modified.", o:"Access: 2026-07-04 10:00:00.000000000", t:"In security investigations, stat proves exactly when a file was tampered with.", parts:[["stat", "Displays file status"], ["/etc/passwd", "The target file"]]},
  {m:4, c:"cat /etc/hostname", d:"Concatenate and print", w:"Reads the entire contents of a file and prints it to the screen.", o:"ubuntu-prod-server", t:"Never use cat on massive logs! It will flood your terminal.", parts:[["cat", "Reads files sequentially"], ["/etc/hostname", "Target file"]]},
  {m:4, c:"less /etc/services", d:"Read files interactively", w:"Opens a file in an interactive pager.", o:"tcpmux   1/tcp", t:"Press q to quit less. Press / to search for specific words.", parts:[["less", "Opens scrollable viewer"], ["/etc/services", "Large config file"]]},
  {m:4, c:"head -n 5 /etc/passwd", d:"View top of file", w:"Prints the first few lines of a file.", o:"root:x:0:0:root:/root:/bin/bash", t:"Combine head with logs to see what happened right after a service started.", parts:[["head", "Outputs first part"], ["-n 5", "Only 5 lines"], ["/etc/passwd", "Target"]]},
  {m:5, c:"tail /var/log/syslog", d:"View bottom of file", w:"Prints the last 10 lines of a file by default.", o:"System started.", t:"When an app crashes, the error is almost always at the very bottom.", parts:[["tail", "Outputs last part"], ["/var/log/syslog", "System log"]]},
  {m:5, c:"tail -f /var/log/syslog", d:"Follow logs", w:"Streams the end of the file live to your terminal.", o:"Waiting for connections...", t:"Run this while triggering an action to watch for errors as they happen.", parts:[["tail", "Outputs last part"], ["-f", "Follow appended data"]]},
  {m:6, c:"grep 'ERROR' /var/log/syslog", d:"Search for patterns", w:"Scans the file and prints lines containing the exact text.", o:"ERROR: Database connection failed.", t:"grep acts like a search engine for your files.", parts:[["grep", "Global Regular Expression Print"], ["'ERROR'", "Target string"]]},
  {m:6, c:"grep -i 'error' /var/log/syslog", d:"Case insensitive search", w:"Searches for the text regardless of uppercase or lowercase.", o:"Error starting service.", t:"Use -i when you aren't sure if the developer capitalized the error message.", parts:[["grep", "Search command"], ["-i", "Case insensitive"], ["'error'", "String"]]},
  {m:6, c:"grep -n 'ERROR' /var/log/syslog", d:"Show line numbers", w:"Searches and prepends the exact line number where the match was found.", o:"1042:ERROR: Timeout", t:"Use this to find exactly where in a 10,000 line log file the error occurred.", parts:[["grep", "Search"], ["-n", "Show line number"]]},
  {m:7, c:"wc /etc/passwd", d:"Word count", w:"Counts the lines, words, and characters in a file.", o:"40  65  2000 /etc/passwd", t:"Use wc -l to only count lines, which is useful for counting records.", parts:[["wc", "Word count"], ["/etc/passwd", "Target"]]},
  {m:8, c:"echo 'Hello'", d:"Print text", w:"Prints whatever text you give it back to the terminal.", o:"Hello", t:"Echo is heavily used in scripts to print status messages or pass text into files.", parts:[["echo", "Prints text"], ["'Hello'", "Text to print"]]},
  {m:8, c:"echo 'Investigation' > report.txt", d:"Redirect to file", w:"Takes the output of a command and writes it into a file, overwriting existing content.", o:"", t:"Be extremely careful. If the file exists, > instantly deletes the old contents.", parts:[["echo", "Prints text"], [">", "Redirect (overwrite)"], ["report.txt", "Destination"]]},
  {m:8, c:"echo 'Found error' >> report.txt", d:"Append to file", w:"Adds the output to the bottom of the file safely.", o:"", t:"Always use >> when adding notes to a log or report so you don't destroy previous work.", parts:[["echo", "Prints text"], [">>", "Redirect (append)"], ["report.txt", "Destination"]]},
  {m:9, c:"ls -l | wc -l", d:"Pipe commands", w:"Takes the output of the left command and feeds it as input to the right command.", o:"15", t:"Pipes are the true superpower of Linux. They let you snap small tools together.", parts:[["ls -l", "Lists files"], ["|", "The Pipe"], ["wc -l", "Counts lines"]]},
  {m:10, c:"mkdir test && cd test", d:"Logical AND", w:"Runs the second command ONLY if the first command succeeds without errors.", o:"", t:"This is heavily used in CI/CD pipelines to ensure safe execution order.", parts:[["mkdir", "Create folder"], ["&&", "Logical AND"], ["cd", "Change folder"]]},
  {m:10, c:"cd /fake || echo 'Failed'", d:"Logical OR", w:"Runs the second command ONLY if the first command FAILS.", o:"Failed", t:"Use this to print custom error messages or run a backup plan if a command fails.", parts:[["cd /fake", "Command that fails"], ["||", "Logical OR"], ["echo", "Fallback command"]]},
  {m:10, c:"pwd ; ls", d:"Sequential execution", w:"Runs the commands one after another, regardless of if the first one fails or succeeds.", o:"/home\\nDocuments", t:"Use semicolons when you just want to run multiple independent commands in one line.", parts:[["pwd", "First command"], [";", "Sequential separator"], ["ls", "Second command"]]}
];

let finalOutput = "import { LabContent } from '../types/content';\\n\\n";
finalOutput += "export const linuxNavigationDrill: LabContent = {\\n";
finalOutput += "  projectId: 'linux-navigation-drill',\\n";
finalOutput += "  environment: 'linux',\\n";
finalOutput += "  description: 'Your mission is to explore the Linux filesystem, locate important directories, inspect files, search logs, and follow live log updates just as a real Linux administrator would.',\\n";
finalOutput += "  objective: 'Complete 12 story-driven missions to become a Linux Filesystem Detective at Acme Retail.',\\n";
finalOutput += "  missionNumber: 1,\\n";
finalOutput += "  totalMissions: 1,\\n";
finalOutput += "  xpReward: 500,\\n";
finalOutput += "  questTheme: {\\n";
finalOutput += "    icon: '🕵️',\\n";
finalOutput += "    label: 'DEVOPS QUEST',\\n";
finalOutput += "    callsign: 'Filesystem Detective',\\n";
finalOutput += "    briefing: 'A new web application was deployed overnight, but users are reporting that the website is unavailable. Before you can fix anything, you must understand how Linux organizes files. Follow the clues.',\\n";
finalOutput += "    headerBg: 'bg-gradient-to-br from-zinc-900 via-slate-800 to-zinc-900',\\n";
finalOutput += "    accentText: 'text-amber-400'\\n";
finalOutput += "  },\\n";
finalOutput += "  steps: [\\n";

cmds.forEach((c, index) => {
  let instruction = "### Mission " + c.m + ": " + c.title + "\\n\\n";
  instruction += "### Command\\n\\n";
  instruction += "```console\\nstudent@ubuntu:~$ " + c.c + "\\n```\\n\\n---\\n\\n";
  instruction += "### What does this command do?\\n\\n" + c.w + "\\n\\n---\\n\\n";
  instruction += "### Why are we using it?\\n\\n" + c.t + "\\n\\n---\\n\\n";
  instruction += "### Command Breakdown\\n\\n| Part | Meaning |\\n| ---- | ------- |\\n";
  
  c.parts.forEach(p => {
    instruction += "| `" + p[0] + "` | " + p[1] + " |\\n";
  });
  
  instruction += "\\n---\\n\\n### Expected Output\\n\\n```console\\n" + (c.o || "(no output returned silently)") + "\\n```\\n\\n---\\n\\n";
  instruction += "### Enterprise Tip 💡\\n\\n" + c.t + "\\n\\n---\\n\\n";
  instruction += "### Verification\\n\\nRun the command in the terminal to advance.\\n";

  let escapedInstruction = instruction.replace(/`/g, "\\`").replace(/\$/g, "\\$");

  finalOutput += "    {\\n";
  finalOutput += "      id: 'nav-drill-" + index + "',\\n";
  finalOutput += "      title: '" + c.title + "',\\n";
  finalOutput += "      instruction: `" + escapedInstruction + "`,\\n";
  finalOutput += "      command: '" + c.c.replace(/'/g, "\\'") + "'\\n";
  finalOutput += "    }";
  if (index < cmds.length - 1) finalOutput += ",";
  finalOutput += "\\n";
});

finalOutput += "  ]\\n};\\n";

fs.writeFileSync('/Users/raphaelgab-momoh/rcprojects/src/data/linuxNavigationDrill.ts', finalOutput);
console.log("Success");
