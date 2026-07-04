const fs = require('fs');

const data = {
  projectId: 'linux-navigation-drill',
  environment: 'linux',
  description: 'Your mission is to explore the Linux filesystem, locate important directories, inspect files, search logs, and follow live log updates just as a real Linux administrator would.',
  objective: 'Complete 15 story-driven missions to become a Linux Filesystem Detective at Acme Retail.',
  missionNumber: 1,
  totalMissions: 1,
  xpReward: 500,
  steps: [
    {
      id: 'nav-drill-0',
      title: 'Print Working Directory',
      instruction: 'Run the following command to complete Mission 1.',
      summary: 'This command queries the OS to determine your exact location on the server disk.',
      whyNeeded: 'Before running scripts or deleting files, you must be 100% sure you are in the correct folder.',
      commands: [{ text: 'pwd', explanation: 'Prints the absolute path of your current working directory' }],
      expectedOutput: '/home/student',
      hint: 'Simply type pwd in lowercase and hit Enter. PWD stands for Print Working Directory, which is a lifesaver when you are lost in a deep folder structure.',
      command: 'pwd'
    },
    {
      id: 'nav-drill-1',
      title: 'List directory contents',
      instruction: 'Run the following command to complete Mission 2.',
      summary: 'Scans the folder you are currently sitting in and lists out all visible files.',
      whyNeeded: 'You cannot investigate what you cannot see. Listing files helps you identify targets for investigation.',
      commands: [{ text: 'ls', explanation: 'Lists files and directories' }],
      expectedOutput: 'Documents  Downloads  Music  Pictures  Public  deploy_logs',
      hint: 'The ls command (short for list) is probably the most frequently used Linux command in existence. Try it out!',
      command: 'ls'
    },
    {
      id: 'nav-drill-2',
      title: 'Long listing format',
      instruction: 'Run the following command to complete Mission 3.',
      summary: 'Provides a detailed table showing file permissions, owners, file size in bytes, and modification dates.',
      whyNeeded: 'If a web server cannot read a file, it is usually a permission issue. The long format reveals who owns what.',
      commands: [{ text: 'ls', explanation: 'List files' }, { text: '-l', explanation: 'Long format switch' }],
      expectedOutput: '-rw-r--r-- 1 student student  220 Jul 4 08:00 deploy.log\ndrwxr-xr-x 2 student student 4096 Jul 4 08:05 app_data',
      hint: 'Add the -l flag (which stands for long). Flags modify how a command behaves, like adding options to a vehicle.',
      command: 'ls -l'
    },
    {
      id: 'nav-drill-3',
      title: 'Human readable sizes',
      instruction: 'Run the following command to complete Mission 4.',
      summary: 'Converts raw byte sizes into kilobytes (K), megabytes (M), or gigabytes (G) so humans can read them easily.',
      whyNeeded: 'When a disk fills up and crashes the server, you need to quickly identify if a log file is 5 Gigabytes or 5 Kilobytes.',
      commands: [{ text: 'ls', explanation: 'List files' }, { text: '-lh', explanation: 'Long and human-readable' }],
      expectedOutput: '-rw-r--r-- 1 student student  14K Jul 4 08:00 data.csv\n-rw-r--r-- 1 student student 1.2G Jul 4 08:12 massive_error.log',
      hint: 'You can combine flags! Instead of typing ls -l -h, you can just smash them together into ls -lh.',
      command: 'ls -lh'
    },
    {
      id: 'nav-drill-4',
      title: 'List hidden files',
      instruction: 'Run the following command to complete Mission 5.',
      summary: 'Forces the system to reveal hidden configuration files that normally remain invisible.',
      whyNeeded: 'Linux hides files that start with a dot (like .env or .bashrc). Hackers also hide malware using this exact trick.',
      commands: [{ text: 'ls', explanation: 'List files' }, { text: '-la', explanation: 'Long, all hidden' }],
      expectedOutput: 'drwxr-xr-x 5 student student 4.0K .\n-rw-r--r-- 1 student student 3.7K .bashrc\n-rw------- 1 student student   45 .secret_key',
      hint: 'The -a flag stands for ALL. Notice how the output now includes files starting with a period. These were invisible before!',
      command: 'ls -la'
    },
    {
      id: 'nav-drill-5',
      title: 'Change Directory (Absolute)',
      instruction: 'Run the following command to complete Mission 6.',
      summary: 'Teleports you directly to a specific folder on the server using its full system address.',
      whyNeeded: 'Absolute paths always start with a forward slash. They are foolproof because they do not depend on where you currently are.',
      commands: [{ text: 'cd', explanation: 'Change Directory' }, { text: '/var/log', explanation: 'The absolute path to the system logs folder' }],
      expectedOutput: '',
      hint: 'The /var/log directory is the holy grail for sysadmins. It contains almost all the crash reports and application logs for the entire server.',
      command: 'cd /var/log'
    },
    {
      id: 'nav-drill-6',
      title: 'Move up one level',
      instruction: 'Run the following command to complete Mission 7.',
      summary: 'Moves you out of your current folder and into the folder containing it.',
      whyNeeded: 'This is the terminal equivalent of hitting the Back button in your web browser. It helps you navigate up the folder tree.',
      commands: [{ text: 'cd', explanation: 'Change Directory' }, { text: '..', explanation: 'The parent directory shortcut' }],
      expectedOutput: '',
      hint: 'The two dots (..) represent the parent directory. A single dot (.) represents the current directory. Try not to mix them up!',
      command: 'cd ..'
    },
    {
      id: 'nav-drill-7',
      title: 'Return to Home',
      instruction: 'Run the following command to complete Mission 8.',
      summary: 'Instantly transports you back to your user account\'s personal home folder.',
      whyNeeded: 'If you ever get lost deep in the server, the tilde (~) acts as a quick escape hatch back to familiar territory.',
      commands: [{ text: 'cd', explanation: 'Change Directory' }, { text: '~', explanation: 'The tilde shortcut for your home folder' }],
      expectedOutput: '',
      hint: 'The tilde symbol is usually located at the top left of your keyboard. It is a powerful shortcut that Linux expands to /home/student behind the scenes.',
      command: 'cd ~'
    },
    {
      id: 'nav-drill-8',
      title: 'Determine file type',
      instruction: 'Run the following command to complete Mission 9.',
      summary: 'Interrogates a file to discover its true data format, regardless of its extension.',
      whyNeeded: 'Linux does not care if a file ends in .txt or .exe. A malicious actor could rename a virus to image.jpg. The file command reveals the truth.',
      commands: [{ text: 'file', explanation: 'Determines data type' }, { text: '/bin/bash', explanation: 'The file we want to investigate' }],
      expectedOutput: '/bin/bash: ELF 64-bit LSB executable, x86-64, version 1 (SYSV), dynamically linked',
      hint: 'If you ever download a suspicious file and are not sure if it is an image or a script, run the file command against it before doing anything else.',
      command: 'file /bin/bash'
    },
    {
      id: 'nav-drill-9',
      title: 'Concatenate and print',
      instruction: 'Run the following command to complete Mission 10.',
      summary: 'Reads the entire contents of a file and dumps it straight into your terminal window.',
      whyNeeded: 'This is the fastest way to read short configuration files or small text documents without opening an editor.',
      commands: [{ text: 'cat', explanation: 'Concatenates and prints' }, { text: '/etc/hostname', explanation: 'A small file containing the server name' }],
      expectedOutput: 'acme-prod-web-01',
      hint: 'Cat is short for concatenate. Do NOT use it on massive log files, or your terminal will be flooded with thousands of lines of text!',
      command: 'cat /etc/hostname'
    },
    {
      id: 'nav-drill-10',
      title: 'View top of file',
      instruction: 'Run the following command to complete Mission 11.',
      summary: 'Extracts and prints only the first few lines of a file.',
      whyNeeded: 'Sometimes you just need to check the headers of a massive CSV file, or see the very beginning of a startup script.',
      commands: [{ text: 'head', explanation: 'Outputs the beginning' }, { text: '-n 5', explanation: 'Limit to 5 lines' }, { text: '/etc/passwd', explanation: 'The file to read' }],
      expectedOutput: 'root:x:0:0:root:/root:/bin/bash\ndaemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin\nbin:x:2:2:bin:/bin:/usr/sbin/nologin\nsys:x:3:3:sys:/dev:/usr/sbin/nologin\nsync:x:4:65534:sync:/bin:/bin/sync',
      hint: 'By default, head will print 10 lines. We are using the -n flag to explicitly tell it to only give us 5 lines.',
      command: 'head -n 5 /etc/passwd'
    },
    {
      id: 'nav-drill-11',
      title: 'View bottom of file',
      instruction: 'Run the following command to complete Mission 12.',
      summary: 'Extracts and prints the absolute last few lines of a file.',
      whyNeeded: 'When an application crashes, the error message is almost always written at the very bottom of the log file.',
      commands: [{ text: 'tail', explanation: 'Outputs the end' }, { text: '/var/log/syslog', explanation: 'The system log file' }],
      expectedOutput: 'Jul  4 08:42:01 server CRON[1234]: (root) CMD (run-parts /etc/cron.hourly)\nJul  4 08:45:12 server kernel: [  123.456] Firewall blocked incoming request from 192.168.1.100',
      hint: 'Tail is the exact opposite of head. It is the go-to tool for investigating recent errors because it shows you the most recent events.',
      command: 'tail /var/log/syslog'
    },
    {
      id: 'nav-drill-12',
      title: 'Search for patterns',
      instruction: 'Run the following command to complete Mission 13.',
      summary: 'Scans every single line in a file and extracts only the lines that match your search text.',
      whyNeeded: 'Grep acts like a lightning-fast search engine for your files. You can use it to instantly find errors in a gigabyte-sized log.',
      commands: [{ text: 'grep', explanation: 'Search tool' }, { text: "'blocked'", explanation: 'The text we are looking for' }, { text: '/var/log/syslog', explanation: 'The file to search in' }],
      expectedOutput: 'Jul  4 08:45:12 server kernel: [  123.456] Firewall blocked incoming request from 192.168.1.100',
      hint: 'Grep stands for Global Regular Expression Print. Always put the text you are searching for in quotes just to be safe.',
      command: "grep 'blocked' /var/log/syslog"
    },
    {
      id: 'nav-drill-13',
      title: 'Pipe commands',
      instruction: 'Run the following command to complete Mission 14.',
      summary: 'Takes the text output of the left command and feeds it directly into the right command as input.',
      whyNeeded: 'Pipes are the ultimate superpower in Linux. They allow you to snap small, simple tools together to create complex data processing pipelines.',
      commands: [{ text: 'ls -la', explanation: 'List all files' }, { text: '|', explanation: 'The Pipe operator' }, { text: 'wc -l', explanation: 'Word count (lines only)' }],
      expectedOutput: '15',
      hint: 'The pipe symbol (|) is usually located above the Enter key. In this example, we are asking Linux: "List all files, and pass that list to the word counter so it can tell me exactly how many files there are."',
      command: 'ls -la | wc -l'
    },
    {
      id: 'nav-drill-14',
      title: 'Sequential execution',
      instruction: 'Run the following command to complete Mission 15.',
      summary: 'Runs multiple completely independent commands on a single line, one after the other.',
      whyNeeded: 'If you need to trigger a sequence of actions quickly without waiting for each one to finish, chaining them with semicolons saves time.',
      commands: [{ text: 'pwd', explanation: 'First command' }, { text: ';', explanation: 'Sequential separator' }, { text: 'ls', explanation: 'Second command' }],
      expectedOutput: '/home/student\nDocuments  Downloads  Music  Pictures  Public  deploy_logs',
      hint: 'The semicolon tells the terminal: "Run pwd, and when it finishes, immediately run ls". They don\'t share data like a pipe does.',
      command: 'pwd ; ls'
    }
  ]
};

const fileStr = `import { LabContent } from '../types/content';\n\nexport const linuxNavigationDrill: LabContent = ${JSON.stringify(data, null, 2)};\n`;
fs.writeFileSync('src/data/linuxNavigationDrill.ts', fileStr);
