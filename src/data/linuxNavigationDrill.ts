import { LabContent } from '../types/content';

export const linuxNavigationDrill: LabContent = {
  projectId: 'linux-navigation-drill',
  environment: 'linux',
  description: 'Your mission is to explore the Linux filesystem, locate important directories, inspect files, search logs, and follow live log updates just as a real Linux administrator would.',
  objective: 'Complete 14 story-driven missions to become a Linux Filesystem Detective at Acme Retail.',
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
      title: "Print Working Directory",
      instruction: "Run the following command to complete Mission 1.",
      summary: "It displays your current location within the Linux filesystem.",
      whyNeeded: "Before running destructive commands, administrators first execute pwd to verify they are in the intended directory.",
      commands: [
        { text: "pwd", explanation: "Prints the absolute path of your current working directory." }
      ],
      expectedOutput: "/home/student",
      hint: "Type pwd (print working directory) and press Enter to see exactly where you are on the server.",
      command: "pwd"
    },
    {
      id: 'nav-drill-1',
      title: "List directory contents",
      instruction: "Run the following command to complete Mission 1.",
      summary: "Lists the files and folders in your current directory.",
      whyNeeded: "Always run ls after changing directories so you know exactly what you are working with.",
      commands: [
        { text: "ls", explanation: "Lists the files and folders in your current directory." }
      ],
      expectedOutput: "Desktop  Documents  Downloads  Music  Pictures  Public  Templates  Videos",
      hint: "Use the ls command to list the contents of your current directory.",
      command: "ls"
    },
    {
      id: 'nav-drill-2',
      title: "Long listing format",
      instruction: "Run the following command to complete Mission 1.",
      summary: "Lists files showing permissions, ownership, and size.",
      whyNeeded: "Use this to verify if you have permission to edit or execute a file.",
      commands: [
        { text: "ls -l", explanation: "Lists files showing permissions, ownership, and size." }
      ],
      expectedOutput: "total 32\ndrwxr-xr-x 2 student student 4096 Jul  4 08:00 Desktop\ndrwxr-xr-x 2 student student 4096 Jul  4 08:00 Documents\ndrwxr-xr-x 2 student student 4096 Jul  4 08:00 Downloads\ndrwxr-xr-x 2 student student 4096 Jul  4 08:00 Music\ndrwxr-xr-x 2 student student 4096 Jul  4 08:00 Pictures\ndrwxr-xr-x 2 student student 4096 Jul  4 08:00 Public\ndrwxr-xr-x 2 student student 4096 Jul  4 08:00 Templates\ndrwxr-xr-x 2 student student 4096 Jul  4 08:00 Videos",
      hint: "Add the -l flag to ls (i.e. ls -l) to see the long format with permissions and ownership.",
      command: "ls -l"
    },
    {
      id: 'nav-drill-3',
      title: "Human readable sizes",
      instruction: "Run the following command to complete Mission 1.",
      summary: "Shows file sizes in KB, MB, or GB instead of raw bytes.",
      whyNeeded: "When searching for large log files that are filling up the disk, -lh is essential.",
      commands: [
        { text: "ls -lh", explanation: "Shows file sizes in KB, MB, or GB instead of raw bytes." }
      ],
      expectedOutput: "total 32K\ndrwxr-xr-x 2 student student 4.0K Jul  4 08:00 Desktop\ndrwxr-xr-x 2 student student 4.0K Jul  4 08:00 Documents\ndrwxr-xr-x 2 student student 4.0K Jul  4 08:00 Downloads\ndrwxr-xr-x 2 student student 4.0K Jul  4 08:00 Music\ndrwxr-xr-x 2 student student 4.0K Jul  4 08:00 Pictures\ndrwxr-xr-x 2 student student 4.0K Jul  4 08:00 Public\ndrwxr-xr-x 2 student student 4.0K Jul  4 08:00 Templates\ndrwxr-xr-x 2 student student 4.0K Jul  4 08:00 Videos",
      hint: "Combine flags! Type ls -lh to show the long format with human-readable file sizes (like K, M, G).",
      command: "ls -lh"
    },
    {
      id: 'nav-drill-4',
      title: "List all files",
      instruction: "Run the following command to complete Mission 1.",
      summary: "Shows hidden files (files starting with a dot) in addition to normal files.",
      whyNeeded: "Configuration files are almost always hidden in Linux. You must use -a to see them.",
      commands: [
        { text: "ls -la", explanation: "Shows hidden files (files starting with a dot) in addition to normal files." }
      ],
      expectedOutput: "total 48\ndrwxr-xr-x 14 student student 4096 Jul  4 08:10 .\ndrwxr-xr-x  3 root    root    4096 Jul  4 08:00 ..\n-rw-------  1 student student  220 Jul  4 08:00 .bash_logout\n-rw-r--r--  1 student student 3771 Jul  4 08:00 .bashrc\ndrwxr-xr-x  2 student student 4096 Jul  4 08:00 .cache\ndrwxr-xr-x  2 student student 4096 Jul  4 08:00 .config\n-rw-r--r--  1 student student  807 Jul  4 08:00 .profile",
      hint: "Type ls -la to see absolutely everything, including hidden dotfiles like .bashrc.",
      command: "ls -la"
    },
    {
      id: 'nav-drill-5',
      title: "View filesystem hierarchy",
      instruction: "Run the following command to complete Mission 1.",
      summary: "Displays the directory structure as a tree diagram.",
      whyNeeded: "In deeply nested enterprise projects, tree helps visualize where things live.",
      commands: [
        { text: "tree", explanation: "Displays the directory structure as a tree diagram." }
      ],
      expectedOutput: ".\n├── Desktop\n├── Documents\n├── Downloads\n├── Music\n├── Pictures\n├── Public\n├── Templates\n└── Videos\n\n8 directories, 0 files",
      hint: "Type tree to recursively list directories in a visual, tree-like format.",
      command: "tree"
    },
    {
      id: 'nav-drill-6',
      title: "Find largest files in log directory",
      instruction: "Run the following command to complete Mission 1.",
      summary: "Finds and sorts the top 5 largest files under the /var/log directory.",
      whyNeeded: "Administrators use this command when a server is running out of disk space to quickly find which log files are taking up the most room.",
      commands: [
        { text: "sudo find /var/log -type f -exec du -h {} + 2>/dev/null | sort -rh | head -5", explanation: "Finds all files in /var/log, gets their sizes, sorts them largest first, and shows the top 5." }
      ],
      expectedOutput: "4.2M\t/var/log/syslog\n1.1M\t/var/log/apache2/access.log\n220K\t/var/log/apache2/error.log\n120K\t/var/log/nginx/access.log\n45K\t/var/log/nginx/error.log",
      hint: "Type the full find command with du, sort, and head options to locate the top 5 largest log files.",
      command: "sudo find /var/log -type f -exec du -h {} + 2>/dev/null | sort -rh | head -5",
      localSetup: {
        description: "To run this on your own machine, create a mock syslog file inside /var/log:",
        commands: [
          { os: "Linux / macOS", cmd: "sudo mkdir -p /var/log && sudo touch /var/log/syslog && sudo chmod 644 /var/log/syslog" },
          { os: "Windows (WSL)", cmd: "wsl --install  # Run inside Linux: sudo mkdir -p /var/log && sudo touch /var/log/syslog && sudo chmod 644 /var/log/syslog" },
          { os: "Windows (Git Bash)", cmd: "mkdir -p /var/log && touch /var/log/syslog" }
        ],
        explanation: "This command runs find inside /var/log, executes du -h to fetch human-readable file sizes, redirects errors (like permission warnings) to /dev/null, sorts the sizes numerically in reverse order, and shows the first 5 lines."
      }
    },
    {
      id: 'nav-drill-7',
      title: "Tail log file live",
      instruction: "Run the following command to complete Mission 1.",
      summary: "Tails the system log live, updating with new lines automatically.",
      whyNeeded: "This is crucial for watching application events, debugging errors, or monitoring incoming connection attempts in real time.",
      commands: [
        { text: "tail -n 50 -f /var/log/syslog", explanation: "Shows the last 50 lines of the system log and keeps the file open to print any new lines." }
      ],
      expectedOutput: "Jul  4 08:22:15 ubuntu-prod-server systemd[1]: webapp.service: Succeeded.\nJul  4 08:23:00 ubuntu-prod-server kernel: [ 1234.999999] firewall: Blocked incoming TCP connection from 203.0.113.42:80\nWaiting for connections...\n(Live updating...)",
      hint: "Type tail with -n 50 and -f flags followed by /var/log/syslog to follow the log live.",
      command: "tail -n 50 -f /var/log/syslog",
      localSetup: {
        description: "To follow this log live on your local machine, write some mock events to the syslog file:",
        commands: [
          { os: "Linux / macOS / WSL", cmd: "sudo tee -a /var/log/syslog <<EOF\nJul  4 08:15:30 my-server [ERROR] DB connection timeout\nJul  4 08:22:15 my-server webapp succeeded\nEOF" },
          { os: "Windows (Git Bash)", cmd: "echo -e 'Jul 4 08:15:30 my-server [ERROR] DB connection timeout\\nJul 4 08:22:15 my-server webapp succeeded' >> /var/log/syslog" }
        ],
        explanation: "The tail command opens /var/log/syslog, prints the last 50 lines, and keeps watching. Any new events you write to the log will immediately stream live in your terminal."
      }
    },
    {
      id: 'nav-drill-8',
      title: "Change Directory (Absolute)",
      instruction: "Run the following command to complete Mission 2.",
      summary: "Navigates into the specified directory using an absolute path.",
      whyNeeded: "Absolute paths always start with a / and work no matter where you are.",
      commands: [
        { text: "cd /etc", explanation: "Navigates into the specified directory using an absolute path." }
      ],
      hint: "Type cd /etc to navigate directly to the root configuration directory.",
      command: "cd /etc"
    },
    {
      id: 'nav-drill-9',
      title: "Move up one level",
      instruction: "Run the following command to complete Mission 2.",
      summary: "Moves your current location to the parent directory.",
      whyNeeded: "You can chain these together! cd ../.. moves you up two levels.",
      commands: [
        { text: "cd ..", explanation: "Moves your current location to the parent directory." }
      ],
      hint: "Type cd .. (with a space) to navigate exactly one level up to the parent directory.",
      command: "cd .."
    },
    {
      id: 'nav-drill-10',
      title: "Return to Home",
      instruction: "Run the following command to complete Mission 2.",
      summary: "Teleports you back to your user's home directory.",
      whyNeeded: "If you get lost, type cd ~ to instantly return to safety.",
      commands: [
        { text: "cd ~", explanation: "Teleports you back to your user's home directory." }
      ],
      hint: "Type cd ~ (tilde) to jump instantly back to your home directory /home/student.",
      command: "cd ~"
    },
    {
      id: 'nav-drill-11',
      title: "Return to previous directory",
      instruction: "Run the following command to complete Mission 2.",
      summary: "Swaps back to the directory you were in just before this one.",
      whyNeeded: "This is a massive time saver when bouncing between two deep directories.",
      commands: [
        { text: "cd -", explanation: "Swaps back to the directory you were in just before this one." }
      ],
      expectedOutput: "/",
      hint: "Type cd - (hyphen) to quickly swap back to the directory you were just in.",
      command: "cd -"
    },
    {
      id: 'nav-drill-12',
      title: "Clear terminal screen",
      instruction: "Run the following command to complete Mission 3.",
      summary: "Clears the terminal output to give you a clean slate.",
      whyNeeded: "Use this before running a command with lots of output so you can find the beginning easily.",
      commands: [
        { text: "clear", explanation: "Clears the terminal output to give you a clean slate." }
      ],
      hint: "Type clear to push old output off the screen and give yourself a clean slate.",
      command: "clear"
    },
    {
      id: 'nav-drill-13',
      title: "View command history",
      instruction: "Run the following command to complete Mission 3.",
      summary: "Shows a list of the commands you have typed previously.",
      whyNeeded: "You can use the up arrow to scroll through history, or type ! followed by the number to re-run it.",
      commands: [
        { text: "history", explanation: "Shows a list of the commands you have typed previously." }
      ],
      expectedOutput: "  1  pwd\n  2  ls\n  3  ls -l\n  4  ls -lh\n  5  ls -la\n  6  tree\n  7  sudo find /var/log -type f -exec du -h {} + 2>/dev/null | sort -rh | head -5\n  8  tail -n 50 -f /var/log/syslog\n  9  cd /etc\n 10  cd ..\n 11  cd ~\n 12  cd -\n 13  clear\n 14  history",
      hint: "Type history to view the log of all commands you've executed in this session.",
      command: "history"
    },
    {
      id: 'nav-drill-14',
      title: "Determine file type",
      instruction: "Run the following command to complete Mission 3.",
      summary: "Analyzes a file and tells you what kind of data it contains.",
      whyNeeded: "Linux doesn't rely on file extensions (like .txt or .exe). The file command tells you the truth about a file.",
      commands: [
        { text: "file /bin/bash", explanation: "Analyzes a file and tells you what kind of data it contains." }
      ],
      expectedOutput: "/bin/bash: ELF 64-bit LSB pie executable, x86-64, version 1 (SYSV), dynamically linked, interpreter /lib64/ld-linux-x86-64.so.2, BuildID[sha1]=..., for GNU/Linux 3.2.0, stripped",
      hint: "Type file /bin/bash to ask the OS to inspect the actual binary structure of the bash shell.",
      command: "file /bin/bash"
    },
    {
      id: 'nav-drill-15',
      title: "View file status",
      instruction: "Run the following command to complete Mission 3.",
      summary: "Shows detailed information about a file, including exactly when it was last accessed or modified.",
      whyNeeded: "In security investigations, stat proves exactly when a file was tampered with.",
      commands: [
        { text: "stat /etc/passwd", explanation: "Shows detailed information about a file, including exactly when it was last accessed or modified." }
      ],
      expectedOutput: "  File: /etc/passwd\n  Size: 2824      \tBlocks: 8          IO Block: 4096   regular file\nDevice: 10302h/66306d\tInode: 1441804     Links: 1\nAccess: (0644/-rw-r--r--)  Uid: (    0/    root)   Gid: (    0/    root)\nAccess: 2026-07-04 08:00:00.000000000 +0000\nModify: 2026-07-04 08:00:00.000000000 +0000\nChange: 2026-07-04 08:00:00.000000000 +0000\n Birth: -",
      hint: "Type stat /etc/passwd to get low-level filesystem metadata about the password file.",
      command: "stat /etc/passwd"
    },
    {
      id: 'nav-drill-16',
      title: "Concatenate and print",
      instruction: "Run the following command to complete Mission 4.",
      summary: "Reads the entire contents of a file and prints it to the screen.",
      whyNeeded: "Never use cat on massive logs! It will flood your terminal.",
      commands: [
        { text: "cat /etc/hostname", explanation: "Reads the entire contents of a file and prints it to the screen." }
      ],
      expectedOutput: "ubuntu-prod-server",
      hint: "Type cat /etc/hostname to dump the file's contents directly to your terminal.",
      command: "cat /etc/hostname"
    },
    {
      id: 'nav-drill-17',
      title: "Read files interactively",
      instruction: "Run the following command to complete Mission 4.",
      summary: "Opens a file in an interactive pager.",
      whyNeeded: "Press q to quit less. Press / to search for specific words.",
      commands: [
        { text: "less /etc/services", explanation: "Opens a file in an interactive pager." }
      ],
      expectedOutput: "tcpmux          1/tcp                           # TCP port service multiplexer\necho            7/tcp\necho            7/udp\ndiscard         9/tcp           sink null\ndiscard         9/udp           sink null\nsystat          11/tcp          users\ndaytime         13/tcp\ndaytime         13/udp\nqotd            17/tcp          quote\nmsp             18/tcp          message         # message send protocol\nmsp             18/udp          message         # message send protocol\nchargen         19/tcp          ttytst source\nchargen         19/udp          ttytst source\nftp-data        20/tcp\nftp             21/tcp\nfsp             21/udp          fspd",
      hint: "Type less /etc/services to open the file in a scrollable viewer. Remember to press 'q' to quit when you're done!",
      command: "less /etc/services"
    },
    {
      id: 'nav-drill-18',
      title: "View top of file",
      instruction: "Run the following command to complete Mission 4.",
      summary: "Prints the first few lines of a file.",
      whyNeeded: "Combine head with logs to see what happened right after a service started.",
      commands: [
        { text: "head -n 5 /etc/passwd", explanation: "Prints the first few lines of a file." }
      ],
      expectedOutput: "root:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\nbin:x:2:2:bin:/bin:/usr/sbin/nologin\nsys:x:3:3:sys:/dev:/usr/sbin/nologin\nsync:x:4:65534:sync:/bin:/bin/sync",
      hint: "Type head -n 5 /etc/passwd to view specifically the first 5 lines of the user database.",
      command: "head -n 5 /etc/passwd"
    },
    {
      id: 'nav-drill-19',
      title: "View bottom of file",
      instruction: "Run the following command to complete Mission 5.",
      summary: "Prints the last 10 lines of a file by default.",
      whyNeeded: "When an app crashes, the error is almost always at the very bottom.",
      commands: [
        { text: "tail /var/log/syslog", explanation: "Prints the last 10 lines of a file by default." }
      ],
      expectedOutput: "Jul  4 08:00:01 ubuntu-prod-server CRON[1234]: (root) CMD ( /usr/local/bin/backup.sh)\nJul  4 08:05:01 ubuntu-prod-server systemd[1]: Started Session 42 of user student.\nJul  4 08:06:12 ubuntu-prod-server sshd[1245]: Accepted publickey for student from 192.168.1.50 port 54321 ssh2\nJul  4 08:06:12 ubuntu-prod-server sshd[1245]: pam_unix(sshd:session): session opened for user student by (uid=0)\nJul  4 08:06:13 ubuntu-prod-server systemd-logind[789]: New session 43 of user student.\nJul  4 08:10:00 ubuntu-prod-server NetworkManager[654]: <info>  [1688461800.1234] dhcp4 (eth0): state changed bound -> bound\nJul  4 08:12:01 ubuntu-prod-server CRON[1301]: (root) CMD ( /usr/local/bin/healthcheck.sh)\nJul  4 08:15:30 ubuntu-prod-server dockerd[890]: time=\"2026-07-04T08:15:30.000000000Z\" level=info msg=\"Container started\"\nJul  4 08:20:00 ubuntu-prod-server kernel: [ 1234.567890] eth0: link up, 1000Mbps, full-duplex\nJul  4 08:22:15 ubuntu-prod-server systemd[1]: webapp.service: Succeeded.",
      hint: "Type tail /var/log/syslog to view the last 10 log entries recorded by the system.",
      command: "tail /var/log/syslog"
    },
    {
      id: 'nav-drill-20',
      title: "Follow logs",
      instruction: "Run the following command to complete Mission 5.",
      summary: "Streams the end of the file live to your terminal.",
      whyNeeded: "Run this while triggering an action to watch for errors as they happen.",
      commands: [
        { text: "tail -f /var/log/syslog", explanation: "Streams the end of the file live to your terminal." }
      ],
      expectedOutput: "Jul  4 08:22:15 ubuntu-prod-server systemd[1]: webapp.service: Succeeded.\nJul  4 08:23:00 ubuntu-prod-server kernel: [ 1234.999999] firewall: Blocked incoming TCP connection from 203.0.113.42:80\nWaiting for connections...\n(Live updating...)",
      hint: "Type tail -f /var/log/syslog to actively follow the log file as new entries are written in real-time.",
      command: "tail -f /var/log/syslog"
    },
    {
      id: 'nav-drill-21',
      title: "Search for patterns",
      instruction: "Run the following command to complete Mission 6.",
      summary: "Scans the file and prints lines containing the exact text.",
      whyNeeded: "grep acts like a search engine for your files.",
      commands: [
        { text: "grep 'ERROR' /var/log/syslog", explanation: "Scans the file and prints lines containing the exact text." }
      ],
      expectedOutput: "Jul  4 06:15:02 ubuntu-prod-server webapp[2045]: [ERROR] Database connection timeout: 10.0.0.5:5432\nJul  4 07:30:11 ubuntu-prod-server webapp[2045]: [ERROR] Failed to write session to cache\nJul  4 08:01:45 ubuntu-prod-server backup[1235]: [ERROR] Target directory not found.",
      hint: "Type grep 'ERROR' /var/log/syslog to filter the log and extract only lines that contain the exact uppercase string ERROR.",
      command: "grep 'ERROR' /var/log/syslog"
    },
    {
      id: 'nav-drill-22',
      title: "Case insensitive search",
      instruction: "Run the following command to complete Mission 6.",
      summary: "Searches for the text regardless of uppercase or lowercase.",
      whyNeeded: "Use -i when you aren't sure if the developer capitalized the error message.",
      commands: [
        { text: "grep -i 'error' /var/log/syslog", explanation: "Searches for the text regardless of uppercase or lowercase." }
      ],
      expectedOutput: "Jul  4 06:15:02 ubuntu-prod-server webapp[2045]: [ERROR] Database connection timeout: 10.0.0.5:5432\nJul  4 07:30:11 ubuntu-prod-server webapp[2045]: [ERROR] Failed to write session to cache\nJul  4 07:55:00 ubuntu-prod-server systemd[1]: network.service: Main process exited, code=exited, status=1/FAILURE\nJul  4 07:55:00 ubuntu-prod-server systemd[1]: network.service: Failed with result 'exit-code'.\nJul  4 08:01:45 ubuntu-prod-server backup[1235]: [ERROR] Target directory not found.\nJul  4 08:15:20 ubuntu-prod-server auth: Authentication error for user admin",
      hint: "Type grep -i 'error' /var/log/syslog to catch Error, ERROR, and error by ignoring case.",
      command: "grep -i 'error' /var/log/syslog"
    },
    {
      id: 'nav-drill-23',
      title: "Show line numbers",
      instruction: "Run the following command to complete Mission 6.",
      summary: "Searches and prepends the exact line number where the match was found.",
      whyNeeded: "Use this to find exactly where in a 10,000 line log file the error occurred.",
      commands: [
        { text: "grep -n 'ERROR' /var/log/syslog", explanation: "Searches and prepends the exact line number where the match was found." }
      ],
      expectedOutput: "4521:Jul  4 06:15:02 ubuntu-prod-server webapp[2045]: [ERROR] Database connection timeout: 10.0.0.5:5432\n6103:Jul  4 07:30:11 ubuntu-prod-server webapp[2045]: [ERROR] Failed to write session to cache\n7045:Jul  4 08:01:45 ubuntu-prod-server backup[1235]: [ERROR] Target directory not found.",
      hint: "Type grep -n 'ERROR' /var/log/syslog to inject the file line numbers before each matching log entry.",
      command: "grep -n 'ERROR' /var/log/syslog"
    },
    {
      id: 'nav-drill-24',
      title: "Word count",
      instruction: "Run the following command to complete Mission 7.",
      summary: "Counts the lines, words, and characters in a file.",
      whyNeeded: "Use wc -l to only count lines, which is useful for counting records.",
      commands: [
        { text: "wc /etc/passwd", explanation: "Counts the lines, words, and characters in a file." }
      ],
      expectedOutput: "  45   82 2354 /etc/passwd",
      hint: "Type wc /etc/passwd to view the lines, words, and byte count of the password file.",
      command: "wc /etc/passwd"
    },
    {
      id: 'nav-drill-25',
      title: "Print text",
      instruction: "Run the following command to complete Mission 8.",
      summary: "Prints whatever text you give it back to the terminal.",
      whyNeeded: "Echo is heavily used in scripts to print status messages or pass text into files.",
      commands: [
        { text: "echo 'Hello World'", explanation: "Prints whatever text you give it back to the terminal." }
      ],
      expectedOutput: "Hello World",
      hint: "Type echo 'Hello World' to bounce that exact string back to standard output.",
      command: "echo 'Hello World'"
    },
    {
      id: 'nav-drill-26',
      title: "Redirect to file",
      instruction: "Run the following command to complete Mission 8.",
      summary: "Takes the output of a command and writes it into a file, overwriting existing content.",
      whyNeeded: "Be extremely careful. If the file exists, > instantly deletes the old contents.",
       commands: [
        { text: "echo 'Investigation started' > report.txt && cat report.txt", explanation: "Takes the output of a command, writes it into a file, and then views the content." }
      ],
      hint: "Type echo 'Investigation started' > report.txt && cat report.txt to redirect output and verify it.",
      command: "echo 'Investigation started' > report.txt && cat report.txt"
    },
    {
      id: 'nav-drill-27',
      title: "Append to file",
      instruction: "Run the following command to complete Mission 8.",
      summary: "Adds the output to the bottom of the file safely.",
      whyNeeded: "Always use >> when adding notes to a log or report so you don't destroy previous work.",
      commands: [
        { text: "echo 'Found timeout error' >> report.txt && cat report.txt", explanation: "Adds the output to the bottom of the file safely, then views the content to verify." }
      ],
      hint: "Type echo 'Found timeout error' >> report.txt && cat report.txt to append a second line and verify it.",
      command: "echo 'Found timeout error' >> report.txt && cat report.txt"
    },
    {
      id: 'nav-drill-28',
      title: "Pipe commands",
      instruction: "Run the following command to complete Mission 9.",
      summary: "Takes the output of the left command and feeds it as input to the right command.",
      whyNeeded: "Pipes are the true superpower of Linux. They let you snap small tools together.",
      commands: [
        { text: "ls -la | wc -l", explanation: "Takes the output of the left command and feeds it as input to the right command." }
      ],
      expectedOutput: "10",
      hint: "Type ls -la | wc -l to pipe the directory listing into the word count tool and count the number of lines.",
      command: "ls -la | wc -l"
    },
    {
      id: 'nav-drill-29',
      title: "Logical AND",
      instruction: "Run the following command to complete Mission 10.",
      summary: "Runs the second command ONLY if the first command succeeds without errors.",
      whyNeeded: "This is heavily used in CI/CD pipelines to ensure safe execution order.",
      commands: [
        { text: "mkdir backup && cd backup", explanation: "Runs the second command ONLY if the first command succeeds without errors." }
      ],
      hint: "Type mkdir backup && cd backup to chain the commands securely, ensuring the cd only runs if the mkdir works.",
      command: "mkdir backup && cd backup"
    },
    {
      id: 'nav-drill-30',
      title: "Logical OR",
      instruction: "Run the following command to complete Mission 10.",
      summary: "Runs the second command ONLY if the first command FAILS.",
      whyNeeded: "Use this to print custom error messages or run a backup plan if a command fails.",
      commands: [
        { text: "cd /fake-dir || echo 'Directory missing!'", explanation: "Runs the second command ONLY if the first command FAILS." }
      ],
      expectedOutput: "bash: cd: /fake-dir: No such file or directory\nDirectory missing!",
      hint: "Type cd /fake-dir || echo 'Directory missing!' to trigger a fallback command when the initial command errors out.",
      command: "cd /fake-dir || echo 'Directory missing!'"
    },
    {
      id: 'nav-drill-31',
      title: "Sequential execution",
      instruction: "Run the following command to complete Mission 10.",
      summary: "Runs the commands one after another, regardless of if the first one fails or succeeds.",
      whyNeeded: "Use semicolons when you just want to run multiple independent commands in one line.",
      commands: [
        { text: "pwd ; ls", explanation: "Runs the commands one after another, regardless of if the first one fails or succeeds." }
      ],
      expectedOutput: "/home/student/backup\n(no files listed because directory is empty)",
      hint: "Type pwd ; ls to string two entirely independent commands together, running them blindly back-to-back.",
      command: "pwd ; ls"
    }
  ]
};
