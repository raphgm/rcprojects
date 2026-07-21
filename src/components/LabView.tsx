import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AccessCodeModal } from './AccessCodeModal';
import {
  ChevronLeft, Check, Share2,
  Terminal as TerminalIcon, Play,
  BookOpen, Target, Lightbulb,
  MessageSquare, ThumbsUp, Send,
  ChevronDown, Monitor, Shield, Copy, Cpu, X
} from 'lucide-react';
import { LabContent, LabStep } from '../types/content';
import { useAuth } from '../context/AuthContext';
import { logLabActivity, ai } from '../firebase';
import { Terminal } from './Terminal';
import { ExcelGrid } from './ExcelGrid';
import { SapSandbox } from './SapSandbox';
import { PowerBiSandbox } from './PowerBiSandbox';
import { EspSandbox } from './EspSandbox';
import { getEspConfig } from '../utils/espConfig';
import { JenkinsSandbox } from './JenkinsSandbox';
import { CybersecNetworkSandbox } from './CybersecNetworkSandbox';
import { CybersecWebSandbox } from './CybersecWebSandbox';
import { CybersecSocSandbox } from './CybersecSocSandbox';
import { SquigglyArrow, Sparkle, DoodleWrapper, HandCircle, ZigZag, CurlyLoop, DrawnStar } from './Doodles';
import { projects } from '../data/projects';
import { conceptDictionary } from '../data/conceptDictionary';
import Markdown from 'react-markdown';
import { getGenerativeModel } from 'firebase/ai';

const getOSCommand = (cmd: string, os: 'macos' | 'windows' | 'linux'): string => {
  if (os === 'linux') return cmd;
  
  // Normalize apt-get to apt first to simplify matching
  let normalized = cmd.replace(/apt-get/g, 'apt');

  if (os === 'macos') {
    let newCmd = normalized;
    // Replace apt update
    newCmd = newCmd.replace(/sudo\s+apt\s+update/g, 'brew update');
    // Replace apt install (e.g. sudo apt install -y pkg, sudo apt install pkg -y, sudo apt install pkg)
    newCmd = newCmd.replace(/sudo\s+apt\s+install\s+(-y\s+)?([a-zA-Z0-9\-\s]+)(\s+-y)?/g, 'brew install $2');
    
    // Replace systemctl start/restart
    newCmd = newCmd.replace(/sudo\s+systemctl\s+start\s+(\w+)/g, 'brew services start $1');
    newCmd = newCmd.replace(/sudo\s+systemctl\s+restart\s+(\w+)/g, 'brew services restart $1');
    newCmd = newCmd.replace(/systemctl\s+is-active\s+(\w+)/g, 'brew services list | grep $1');
    return newCmd;
  }
  
  if (os === 'windows') {
    let newCmd = normalized;
    // Strip leading and inner sudo
    newCmd = newCmd.replace(/^sudo\s+/, '');
    newCmd = newCmd.replace(/\s+sudo\s+/g, ' ');
    
    // Replace apt update
    newCmd = newCmd.replace(/apt\s+update/g, 'winget upgrade');
    // Replace apt install
    newCmd = newCmd.replace(/apt\s+install\s+(-y\s+)?([a-zA-Z0-9\-\s]+)(\s+-y)?/g, 'winget install $2');
    
    // Replace systemctl start/restart/status
    newCmd = newCmd.replace(/systemctl\s+start\s+(\w+)/g, 'Start-Service $1');
    newCmd = newCmd.replace(/systemctl\s+restart\s+(\w+)/g, 'Restart-Service $1');
    newCmd = newCmd.replace(/systemctl\s+is-active\s+(\w+)/g, 'Get-Service $1');
    
    // Common basic commands
    if (newCmd.startsWith('ls -la')) {
      newCmd = newCmd.replace('ls -la', 'Get-ChildItem -Force');
    } else if (newCmd.startsWith('ls')) {
      newCmd = newCmd.replace('ls', 'Get-ChildItem');
    } else if (newCmd.startsWith('pwd')) {
      newCmd = 'Get-Location';
    } else if (newCmd.startsWith('cat ')) {
      newCmd = newCmd.replace(/^cat\s+/, 'Get-Content ');
    } else if (newCmd.includes('| tee')) {
      newCmd = newCmd.replace(/echo\s+(["'].*?["'])\s*\|\s*tee\s+(.*)/g, '$1 | Out-File -FilePath $2');
      newCmd = newCmd.replace(/echo\s+(["'].*?["'])\s*\|\s*sudo\s+tee\s+(.*)/g, '$1 | Out-File -FilePath $2');
    } else if (newCmd.startsWith('curl ')) {
      newCmd = newCmd.replace(/curl\s+-s\s+(.*)/g, 'Invoke-WebRequest -Uri http://$1 -UseBasicParsing');
      newCmd = newCmd.replace(/curl\s+(.*)/g, 'Invoke-WebRequest -Uri $1');
    }
    return newCmd;
  }
  return cmd;
};

const getCommandBreakdown = (cmd: string): { term: string; explanation: string }[] => {
  const breakdown: { term: string; explanation: string }[] = [];
  const cleanCmd = (cmd || '').trim();

  if (cleanCmd.includes('echo') && cleanCmd.includes('>>')) {
    breakdown.push({
      term: "echo '...'",
      explanation: "Prints the specified string/text to the standard output."
    });
    breakdown.push({
      term: ">>",
      explanation: "Appends the output to the end of the target file instead of displaying it on the screen."
    });
  } else if (cleanCmd.includes('echo') && cleanCmd.includes('>')) {
    breakdown.push({
      term: "echo '...'",
      explanation: "Prints the specified string/text to the standard output."
    });
    breakdown.push({
      term: ">",
      explanation: "Redirects the output, overwriting the target file's content entirely."
    });
  }

  if (cleanCmd.includes('tar ')) {
    breakdown.push({
      term: "tar",
      explanation: "Tape Archive utility: bundles multiple files or directories into a single archive file."
    });
    if (cleanCmd.includes('-c') || cleanCmd.includes(' c')) {
      breakdown.push({
        term: "-c",
        explanation: "Tells tar to CREATE a new archive."
      });
    }
    if (cleanCmd.includes('-z') || cleanCmd.includes(' z')) {
      breakdown.push({
        term: "-z",
        explanation: "Compresses the archive file using gzip compression to save space."
      });
    }
    if (cleanCmd.includes('-f') || cleanCmd.includes(' f')) {
      breakdown.push({
        term: "-f",
        explanation: "Specifies the filename of the archive file to create."
      });
    }
    if (cleanCmd.includes('/etc')) {
      breakdown.push({
        term: "/etc",
        explanation: "The target system folder containing system-wide configuration files to backup."
      });
    }
  }

  if (cleanCmd.includes('date +%F') || cleanCmd.includes('$(date +%F)')) {
    breakdown.push({
      term: "$(date +%F)",
      explanation: "Command substitution: runs 'date +%F' which prints the current date in YYYY-MM-DD format and embeds it dynamically into the filename."
    });
  }

  if (cleanCmd.includes('find /var/log') || (cleanCmd.includes('find ') && cleanCmd.includes('du -h'))) {
    if (cleanCmd.includes('sudo')) {
      breakdown.push({
        term: "sudo",
        explanation: "Run as administrator (root). Required because many log files in /var/log are restricted."
      });
    }
    breakdown.push({
      term: "find /var/log",
      explanation: "Search recursively starting in the /var/log directory."
    });
    breakdown.push({
      term: "-type f",
      explanation: "Only include files in the search results (ignore directories, symlinks, etc)."
    });
    breakdown.push({
      term: "-exec ... {} +",
      explanation: "Execute the specified command on all found files. The '+' runs one command for many files, which is much faster than running it once per file."
    });
    breakdown.push({
      term: "du -h",
      explanation: "Disk Usage: calculate the file size. The '-h' flag makes it human-readable (e.g., 2.3G, 850M)."
    });
    breakdown.push({
      term: "2>/dev/null",
      explanation: "Redirects 'stderr' (errors like permission denied) into the black hole (/dev/null), hiding errors so only valid results appear."
    });
    breakdown.push({
      term: "|",
      explanation: "Pipe: takes the output from the previous command and feeds it as input to the next command."
    });
    breakdown.push({
      term: "sort -rh",
      explanation: "Sorts lines in reverse order (largest first) and understands human-readable units (K, M, G)."
    });
    breakdown.push({
      term: "head -5",
      explanation: "Displays only the first 5 lines (the top 5 largest log files)."
    });
  }

  if (cleanCmd.includes('tail ')) {
    breakdown.push({
      term: "tail",
      explanation: "Displays the end (tail) of a file. By default, it shows the last 10 lines."
    });
    if (cleanCmd.includes('-n')) {
      const match = cleanCmd.match(/-n\s+(\d+)/);
      const lines = match ? match[1] : "50";
      breakdown.push({
        term: `-n ${lines}`,
        explanation: `Number of lines: tells tail to show the last ${lines} lines instead of the default 10.`
      });
    }
    if (cleanCmd.includes('-f')) {
      breakdown.push({
        term: "-f",
        explanation: "Follow: the magic option. Instead of exiting, it stays running and waits for new lines, displaying events as they happen like a live feed."
      });
    }
    if (cleanCmd.includes('/var/log/syslog')) {
      breakdown.push({
        term: "/var/log/syslog",
        explanation: "The primary system log file on many Linux distributions. Records kernel, service, and application events."
      });
    }
  }

  if (cleanCmd.includes('grep ')) {
    breakdown.push({
      term: "grep",
      explanation: "Global Regular Expression Print. A powerful search tool that scans a file line by line and prints only the lines that match the text you're looking for."
    });
    
    if (cleanCmd.includes('-i')) {
      breakdown.push({
        term: "-i",
        explanation: "Ignore case. Tells grep to match the search pattern regardless of whether it is written in uppercase, lowercase, or a mix of both."
      });
    }

    if (cleanCmd.includes('-n')) {
      breakdown.push({
        term: "-n",
        explanation: "Number. Tells grep to display the line number for each matching line, which is extremely useful for finding exactly where the error occurred."
      });
    }

    if (cleanCmd.includes('-in') || cleanCmd.includes('-ni')) {
      breakdown.push({
        term: "-in",
        explanation: "A combination of -i (ignore case) and -n (show line numbers)."
      });
    }

    // Attempt to extract the search pattern
    // This matches things like grep 'ERROR' or grep "ERROR" or grep ERROR
    const match = cleanCmd.match(/grep\s+(?:-[a-zA-Z]+\s+)*['"]?([^'"\s]+)['"]?/);
    if (match && match[1]) {
      const searchPattern = match[1];
      if (searchPattern !== "/var/log/syslog" && !searchPattern.startsWith('/')) {
        breakdown.push({
          term: `'${searchPattern}'`,
          explanation: `The search pattern. grep will find and output every line containing exactly this text.`
        });
      }
    }

    if (cleanCmd.includes('/var/log/syslog')) {
      breakdown.push({
        term: "/var/log/syslog",
        explanation: "The system log file being searched. It contains messages from the Linux kernel, system services, and applications."
      });
    }
  }

  if (cleanCmd.includes('file /bin/bash') || (cleanCmd.includes('file ') && cleanCmd.includes('/bin/'))) {
    breakdown.push({
      term: "file",
      explanation: "Identifies the type of a file by inspecting its contents (not its extension). It reads file signatures to determine what it truly is."
    });
    breakdown.push({
      term: "/bin/bash",
      explanation: "The target file to inspect. /bin contains essential system binaries, and bash is the Bourne Again SHell."
    });
    breakdown.push({
      term: "ELF",
      explanation: "Executable and Linkable Format: the standard executable format on Linux (similar to .exe on Windows)."
    });
    breakdown.push({
      term: "64-bit",
      explanation: "Indicates the program was compiled for a 64-bit CPU architecture."
    });
    breakdown.push({
      term: "LSB",
      explanation: "Least Significant Byte: refers to the little-endian byte order used by modern Intel/AMD processors."
    });
    breakdown.push({
      term: "pie executable",
      explanation: "Position Independent Executable: enables Address Space Layout Randomization (ASLR) security by allowing the program to load at random memory addresses."
    });
    breakdown.push({
      term: "dynamically linked",
      explanation: "The program uses shared system libraries (like libc.so) loaded at runtime rather than embedding all code within itself, saving memory."
    });
    breakdown.push({
      term: "stripped",
      explanation: "Debugging symbols have been removed from the executable to reduce file size and speed up loading."
    });
  }

  if (cleanCmd.includes('wc ')) {
    breakdown.push({
      term: "wc",
      explanation: "Word Count. A Linux utility that counts lines, words, bytes, or characters in a file."
    });
    if (cleanCmd.includes('-l')) {
      breakdown.push({
        term: "-l",
        explanation: "Lines. Tells wc to count and display only the number of lines."
      });
    }
    if (cleanCmd.includes('-w')) {
      breakdown.push({
        term: "-w",
        explanation: "Words. Tells wc to count and display only the number of words."
      });
    }
    if (cleanCmd.includes('-c')) {
      breakdown.push({
        term: "-c",
        explanation: "Bytes. Tells wc to count and display only the number of bytes."
      });
    }
    if (cleanCmd.includes('-m')) {
      breakdown.push({
        term: "-m",
        explanation: "Characters. Tells wc to count and display only the number of characters."
      });
    }
    if (cleanCmd.includes('/etc/passwd')) {
      breakdown.push({
        term: "/etc/passwd",
        explanation: "The file being analyzed. Because it stores user accounts with one user per line, counting its lines effectively counts the users on the system."
      });
    }
  }

  if (cleanCmd.includes('echo ')) {
    breakdown.push({
      term: "echo",
      explanation: "A command that prints text or variable values directly to the terminal."
    });
    
    // Extract the string being echoed
    const match = cleanCmd.match(/echo\s+(['"]?)(.+?)\1(?:\s+>|\s*$)/);
    if (match && match[2]) {
      const text = match[2];
      breakdown.push({
        term: `"${text}"`,
        explanation: "The exact text or variable that echo will display."
      });
    }

    if (cleanCmd.includes('> ')) {
      breakdown.push({
        term: ">",
        explanation: "Redirection operator. Instead of printing to the screen, this redirects the output to create a new file or overwrite an existing one."
      });
    } else if (cleanCmd.includes('>> ')) {
      breakdown.push({
        term: ">>",
        explanation: "Append redirection operator. Instead of printing to the screen, this adds the output to the end of an existing file."
      });
    }
  }

  if (cleanCmd.includes('ls ')) {
    breakdown.push({
      term: "ls",
      explanation: "List. Displays the contents of a directory (folders and files)."
    });
    if (cleanCmd.includes('-la') || cleanCmd.includes('-al')) {
      breakdown.push({
        term: "-la",
        explanation: "A combination of -l (long listing format for detailed info like permissions and size) and -a (show all files, including hidden ones starting with a dot)."
      });
    } else {
      if (cleanCmd.includes('-l')) {
        breakdown.push({
          term: "-l",
          explanation: "Long listing format. Shows detailed information including permissions, owner, size, and modification date."
        });
      }
      if (cleanCmd.includes('-a')) {
        breakdown.push({
          term: "-a",
          explanation: "All files. Shows hidden files and directories (those starting with a dot)."
        });
      }
    }
  }

  if (cleanCmd.includes('|') && !cleanCmd.includes('||')) {
    breakdown.push({
      term: "|",
      explanation: "Pipe. Takes the output of the command on the left and uses it as the input for the command on the right."
    });
  }

  if (cleanCmd.includes('||')) {
    breakdown.push({
      term: "||",
      explanation: "Logical OR operator. It executes the command on its right ONLY IF the command on its left fails (returns an error)."
    });
  }

  if (cleanCmd.includes(';')) {
    breakdown.push({
      term: ";",
      explanation: "Command separator. Runs the next command after the first one finishes, regardless of whether the first command succeeded or failed."
    });
  }

  if (cleanCmd.startsWith('pwd') || cleanCmd.includes(' pwd ') || cleanCmd.includes(' pwd;')) {
    breakdown.push({
      term: "pwd",
      explanation: "Print Working Directory. Displays the full path of the directory you are currently in."
    });
  }

  if (cleanCmd.startsWith('cd ') || cleanCmd.includes(' cd ')) {
    breakdown.push({
      term: "cd",
      explanation: "Change Directory. Used to navigate through the Linux file system."
    });
    // Try to extract the directory name
    const match = cleanCmd.match(/cd\s+([^\s|&;]+)/);
    if (match && match[1]) {
      const dir = match[1];
      breakdown.push({
        term: dir,
        explanation: "The target directory you want to move into."
      });
    }
  }

  if (cleanCmd.includes('stat /etc/passwd') || (cleanCmd.includes('stat ') && cleanCmd.includes('/etc/'))) {
    breakdown.push({
      term: "stat",
      explanation: "Retrieves and displays detailed filesystem metadata (status) about a file, such as its size, permissions, owner, timestamps, and inode number."
    });
    breakdown.push({
      term: "/etc/passwd",
      explanation: "The system file containing user account information. On modern Linux, it stores user details (like UID, GID, home directory) but NOT actual passwords."
    });
    breakdown.push({
      term: "Size & Blocks",
      explanation: "Shows the exact file size in bytes and how many filesystem blocks are allocated to store it."
    });
    breakdown.push({
      term: "Inode & Links",
      explanation: "The unique filesystem identifier (inode) for the file and the number of hard links pointing to it."
    });
    breakdown.push({
      term: "Access (0644)",
      explanation: "The file's numeric (0644) and symbolic (-rw-r--r--) permissions, indicating who can read, write, or execute it."
    });
    breakdown.push({
      term: "Uid & Gid",
      explanation: "The User ID (owner) and Group ID (owning group) of the file. For system files, this is usually 0/root."
    });
    breakdown.push({
      term: "Access Time (atime)",
      explanation: "The last time the file was read or accessed (e.g., using cat)."
    });
    breakdown.push({
      term: "Modify Time (mtime)",
      explanation: "The last time the file's contents were modified or changed."
    });
    breakdown.push({
      term: "Change Time (ctime)",
      explanation: "The last time the file's metadata (like permissions or ownership) was changed."
    });
  }

  if (cleanCmd.includes('cat /etc/hostname') || (cleanCmd.includes('cat ') && cleanCmd.includes('/etc/hostname'))) {
    breakdown.push({
      term: "cat",
      explanation: "Short for concatenate. It opens the specified file and prints its contents exactly as they are directly to the terminal."
    });
    breakdown.push({
      term: "/etc/hostname",
      explanation: "The configuration file that stores your computer's name (hostname) on the network. It usually contains just a single line of text."
    });
  }

  if (cleanCmd.includes('less /etc/services') || (cleanCmd.includes('less ') && cleanCmd.includes('/etc/services'))) {
    breakdown.push({
      term: "less",
      explanation: "A 'pager' utility that opens a large text file in an interactive, scrollable viewer instead of dumping everything to the screen at once. It lets you scroll up/down, search, and navigate."
    });
    breakdown.push({
      term: "/etc/services",
      explanation: "A system configuration file that acts as a directory or 'phone book' for well-known network services and their default port numbers (e.g., http uses port 80)."
    });
    breakdown.push({
      term: "Navigation Keys",
      explanation: "Use Space to page down, 'b' to page up, arrow keys to scroll, '/' to search for text, and 'q' to quit the viewer."
    });
  }

  if (cleanCmd.includes('head ') && cleanCmd.includes('/etc/passwd')) {
    breakdown.push({
      term: "head",
      explanation: "A utility that displays the beginning (head) of a file. It's a quick way to preview a file without opening the entire thing."
    });
    if (cleanCmd.includes('-n')) {
      const match = cleanCmd.match(/-n\s+(\d+)/);
      const lines = match ? match[1] : "10";
      breakdown.push({
        term: `-n ${lines}`,
        explanation: `Number of lines: tells head to show exactly ${lines} lines instead of the default 10.`
      });
    }
    breakdown.push({
      term: "/etc/passwd",
      explanation: "The file being read. It contains information about Linux user accounts (like UID, home directory, shell), with one user per line."
    });
  }

  if (cleanCmd.includes('crontab')) {
    breakdown.push({
      term: "crontab -l",
      explanation: "Lists the active cron jobs for the current user."
    });
    breakdown.push({
      term: "| crontab -",
      explanation: "Pipes the text output into crontab to install/update the crontab configuration."
    });
    breakdown.push({
      term: "0 0 * * *",
      explanation: "Cron schedule expression: runs the command daily at exactly midnight (00:00)."
    });
  }

  if (cleanCmd.includes('kubectl')) {
    breakdown.push({
      term: "kubectl",
      explanation: "The official command-line tool for controlling Kubernetes clusters."
    });
    if (cleanCmd.includes('create namespace') || cleanCmd.includes('create ns')) {
      breakdown.push({
        term: "create namespace",
        explanation: "Creates a new virtual boundary/workspace inside the cluster to isolate resources."
      });
    }
    if (cleanCmd.includes('apply -f') || cleanCmd.includes('apply')) {
      breakdown.push({
        term: "apply -f",
        explanation: "Deploys or updates resources defined in a local or remote YAML manifest configuration file."
      });
    }
    if (cleanCmd.includes('get nodes')) {
      breakdown.push({
        term: "get nodes",
        explanation: "Queries the cluster control plane to list all active worker and master nodes."
      });
    }
    if (cleanCmd.includes('cluster-info')) {
      breakdown.push({
        term: "cluster-info",
        explanation: "Displays connection endpoints and status information for master and core services."
      });
    }
  }

  if (cleanCmd.includes('swapoff')) {
    breakdown.push({
      term: "swapoff -a",
      explanation: "Disables all swap paging/virtual memory space instantly to satisfy Kubernetes cluster installation prerequisites."
    });
  }

  if (cleanCmd.includes('sed ')) {
    breakdown.push({
      term: "sed",
      explanation: "Stream Editor: used to search, find, replace, or edit text in files programmatically."
    });
    if (cleanCmd.includes('-i')) {
      breakdown.push({
        term: "-i",
        explanation: "In-place: saves the modified changes directly back to the original file."
      });
    }
    if (cleanCmd.includes('/etc/fstab')) {
      breakdown.push({
        term: "/etc/fstab",
        explanation: "File System Table: system file that controls static disk partition mount settings."
      });
    }
    if (cleanCmd.includes('/ swap /')) {
      breakdown.push({
        term: '"/ swap / ..."',
        explanation: "Finds the line containing 'swap' and comments it out by adding a hash (#) prefix, preventing it from mounting on system boot."
      });
    }
  }

  if (cleanCmd.includes('mkdir -p')) {
    breakdown.push({
      term: "mkdir -p",
      explanation: "Creates directories recursively, ensuring parent directories are created if they do not exist."
    });
  }

  if (cleanCmd.includes('sudo cp -i')) {
    breakdown.push({
      term: "sudo",
      explanation: "Superuser Do: Executes the command with administrator (root) privileges."
    });
    breakdown.push({
      term: "cp -i",
      explanation: "Copies files or directories, prompting before overwriting any existing files."
    });
  }

  if (cleanCmd.includes('chown')) {
    breakdown.push({
      term: "chown",
      explanation: "Changes the owner and/or group ownership of files and directories."
    });
    breakdown.push({
      term: "$(id -u):$(id -g)",
      explanation: "Dynamically gets the current user's numeric User ID and Group ID to apply permissions."
    });
  }

  if (cleanCmd.includes('docker ')) {
    breakdown.push({
      term: "docker",
      explanation: "Docker containerisation engine command line interface."
    });
    if (cleanCmd.includes('run')) {
      breakdown.push({
        term: "run",
        explanation: "Creates and starts a new container instance from a Docker image."
      });
    }
    if (cleanCmd.includes('-d')) {
      breakdown.push({
        term: "-d",
        explanation: "Detached mode: runs the container in the background, leaving the terminal free."
      });
    }
    if (cleanCmd.includes('-p ')) {
      breakdown.push({
        term: "-p",
        explanation: "Port forwarding: maps a port on the host machine to a port inside the container."
      });
    }
    if (cleanCmd.includes('build')) {
      breakdown.push({
        term: "build",
        explanation: "Builds a Docker image from a local Dockerfile configuration."
      });
    }
    if (cleanCmd.includes('-t ')) {
      breakdown.push({
        term: "-t",
        explanation: "Tag: specifies a name and optional tag version for the built image."
      });
    }
  }

  if (cleanCmd.includes('curl ')) {
    breakdown.push({
      term: "curl",
      explanation: "Client URL: utility for transferring data to/from a network server using protocols like HTTP."
    });
    if (cleanCmd.includes('-I') || cleanCmd.includes('-i')) {
      breakdown.push({
        term: "-I / -i",
        explanation: "Fetches and displays HTTP header response information from the server."
      });
    }
  }

  if (cleanCmd.includes('&&')) {
    breakdown.push({
      term: "&&",
      explanation: "Logical AND operator: executes the second command only if the first command succeeds."
    });
  }

  return breakdown;
};

interface LabViewProps {
  lab: LabContent;
  onClose: () => void;
  onComplete: (xp?: number) => void;
  projectTitle: string;
  currentXp?: number;
}

const RANKS = [
  { min: 0,     title: 'Trainee',               icon: '🎓' },
  { min: 250,   title: 'Cloud Apprentice',       icon: '🌱' },
  { min: 750,   title: 'Cloud Engineer I',       icon: '⚡' },
  { min: 1500,  title: 'Cloud Engineer II',      icon: '🔧' },
  { min: 3000,  title: 'Senior Cloud Engineer',  icon: '🚀' },
  { min: 5000,  title: 'Cloud Architect',        icon: '🏛️' },
  { min: 8000,  title: 'Principal Engineer',     icon: '💎' },
  { min: 12000, title: 'Distinguished Engineer', icon: '👑' },
];
const getRank = (xp: number) => [...RANKS].reverse().find(r => xp >= r.min) ?? RANKS[0];

const PARTICLES = [
  { x: 25, y: 20, color: '#3B82F6', dy: -70 },
  { x: 45, y: 15, color: '#F59E0B', dy: -90 },
  { x: 65, y: 22, color: '#10B981', dy: -65 },
  { x: 80, y: 18, color: '#EF4444', dy: -80 },
  { x: 15, y: 30, color: '#8B5CF6', dy: -60 },
  { x: 35, y: 25, color: '#F59E0B', dy: -75 },
  { x: 55, y: 12, color: '#3B82F6', dy: -85 },
  { x: 75, y: 28, color: '#10B981', dy: -70 },
  { x: 20, y: 35, color: '#EF4444', dy: -55 },
  { x: 50, y: 10, color: '#8B5CF6', dy: -95 },
  { x: 70, y: 32, color: '#3B82F6', dy: -62 },
  { x: 88, y: 25, color: '#F59E0B', dy: -78 },
];

interface Comment {
  id: string;
  author: string;
  avatar: string;
  text: string;
  tag: 'tip' | 'issue' | 'recommendation' | 'general';
  likes: number;
  liked: boolean;
  timestamp: string;
}

const SEED_COMMENTS: Comment[] = [
  { id: 'c1', author: 'Amara O.', avatar: 'https://picsum.photos/seed/amara/40/40', text: 'Make sure your kubectl context is set correctly before starting — cost me 20 min debugging!', tag: 'tip', likes: 14, liked: false, timestamp: '2 days ago' },
  { id: 'c2', author: 'Jonas K.', avatar: 'https://picsum.photos/seed/jonas/40/40', text: 'Step 3 is a bit tricky if you\'re on an ARM machine. Use the amd64 binary explicitly.', tag: 'recommendation', likes: 9, liked: false, timestamp: '5 days ago' },
];

const TAG_STYLES: Record<Comment['tag'], string> = {
  tip:            'bg-amber-50 text-amber-600 border-amber-100',
  issue:          'bg-rose-50 text-rose-600 border-rose-100',
  recommendation: 'bg-blue-50 text-blue-600 border-blue-100',
  general:        'bg-zinc-50 text-zinc-500 border-zinc-100',
};

const QUEST_THEMES: Record<string, {
  label: string;
  callsign?: string;
  briefing?: string;
  winCondition?: string;
  icon?: string;
  accentText?: string;
  accentBg?: string;
  accentBorder?: string;
  headerBg?: string;
  [key: string]: any;
}> = {
  '5': { label: 'DevOps Quest', callsign: 'Pipeline Fire Drill', briefing: 'Release traffic is backing up. Restore the CI/CD path before the deploy window closes.', winCondition: 'Ship a repeatable GitHub Actions workflow and prove the build path is green.', icon: '', accentText: 'text-cyan-600', accentBg: 'bg-cyan-500/10', accentBorder: 'border-cyan-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.22),transparent_34%),linear-gradient(135deg,#06111f,#101935)]' },
  '83': { label: 'DevOps Quest', callsign: 'Jenkins War Room', briefing: 'The controller is waiting for pipeline-as-code discipline. Turn the release room from manual clicks into versioned automation.', winCondition: 'Author the Jenkins pipeline flow and validate agent-ready delivery.', icon: '', accentText: 'text-amber-600', accentBg: 'bg-amber-500/10', accentBorder: 'border-amber-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.24),transparent_34%),linear-gradient(135deg,#1c1206,#101935)]' },
  '84': { label: 'DevOps Quest', callsign: 'Config Drift Hunt', briefing: 'The fleet is drifting. Bring every web node back under declarative control before small differences become outages.', winCondition: 'Apply Ansible configuration management and verify consistent service state.', icon: '', accentText: 'text-emerald-600', accentBg: 'bg-emerald-500/10', accentBorder: 'border-emerald-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(52,211,153,0.22),transparent_34%),linear-gradient(135deg,#061a14,#101935)]' },
  '1': { label: 'DevOps Quest', callsign: 'Harden The Edge', briefing: 'Public traffic is touching an exposed web tier. Lock down the service before it becomes the easiest target in the stack.', winCondition: 'Stand up the Linux web server and apply the required security posture.', icon: '', accentText: 'text-rose-600', accentBg: 'bg-rose-500/10', accentBorder: 'border-rose-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(251,113,133,0.22),transparent_34%),linear-gradient(135deg,#220914,#101935)]' },
  '4': { label: 'DevOps Quest', callsign: 'Backup Blackout', briefing: 'The restore path is untrusted. Build the automation that turns backup panic into operational muscle memory.', winCondition: 'Create the backup workflow and prove the routine can be repeated safely.', icon: '', accentText: 'text-purple-600', accentBg: 'bg-purple-500/10', accentBorder: 'border-purple-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(192,132,252,0.22),transparent_34%),linear-gradient(135deg,#170b25,#101935)]' },
  '10': { label: 'DevOps Quest', callsign: 'GitOps Takeover', briefing: 'The cluster should obey Git, not shell history. Move desired state into a controller-driven deployment loop.', winCondition: 'Connect GitOps workflow controls and verify the target state converges.', icon: '', accentText: 'text-cyan-600', accentBg: 'bg-cyan-500/10', accentBorder: 'border-cyan-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.22),transparent_34%),linear-gradient(135deg,#06111f,#101935)]' },
  'docker-swarm-cluster': { label: 'DevOps Quest', callsign: 'Swarm Surge', briefing: 'Traffic is about to spike. Give container services a resilient swarm before one host becomes the bottleneck.', winCondition: 'Build the swarm path and validate service resilience.', icon: '', accentText: 'text-emerald-600', accentBg: 'bg-emerald-500/10', accentBorder: 'border-emerald-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(52,211,153,0.22),transparent_34%),linear-gradient(135deg,#061a14,#101935)]' },
  'gitlab-ci-node': { label: 'DevOps Quest', callsign: 'Merge Train Express', briefing: 'Node builds need fast feedback before broken commits pile up. Wire the delivery lane and keep the train moving.', winCondition: 'Build the GitLab CI path and validate the Node delivery flow.', icon: '', accentText: 'text-amber-600', accentBg: 'bg-amber-500/10', accentBorder: 'border-amber-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.24),transparent_34%),linear-gradient(135deg,#1c1206,#101935)]' },
  'sonarqube-quality': { label: 'DevOps Quest', callsign: 'Quality Gate Lockdown', briefing: 'Risky code is slipping through the pipeline. Put a quality gate in front of production.', winCondition: 'Configure the scan path and confirm the gate can block bad releases.', icon: '', accentText: 'text-rose-600', accentBg: 'bg-rose-500/10', accentBorder: 'border-rose-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(251,113,133,0.22),transparent_34%),linear-gradient(135deg,#220914,#101935)]' },
  'grafana-dashboards': { label: 'DevOps Quest', callsign: 'Dashboard Command Post', briefing: 'The system is talking, but nobody can see the signal. Turn raw telemetry into an operating picture.', winCondition: 'Launch the dashboard path and surface useful infrastructure metrics.', icon: '', accentText: 'text-purple-600', accentBg: 'bg-purple-500/10', accentBorder: 'border-purple-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(192,132,252,0.22),transparent_34%),linear-gradient(135deg,#170b25,#101935)]' },
  'k8s-kubeadm': { label: 'Kubernetes Quest', callsign: 'Cluster Bootstrap', briefing: 'A bare server is waiting for a control plane. Build the kubeadm cluster from scratch before workloads miss their deployment window.', winCondition: 'Bootstrap the control plane, configure kubectl access, and bring the first node online.', icon: '', accentText: 'text-cyan-600', accentBg: 'bg-cyan-500/10', accentBorder: 'border-cyan-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.22),transparent_34%),linear-gradient(135deg,#06111f,#101935)]' },
  'k8s-aks': { label: 'Kubernetes Quest', callsign: 'AKS Rapid Deploy', briefing: 'Azure Kubernetes Service is one command away from a production cluster. Provision it right before the workload queue grows.', winCondition: 'Create the AKS cluster, pull credentials, and verify the node pool is active.', icon: '', accentText: 'text-blue-600', accentBg: 'bg-blue-500/10', accentBorder: 'border-blue-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.22),transparent_34%),linear-gradient(135deg,#051228,#101935)]' },
  'k8s-eks': { label: 'Kubernetes Quest', callsign: 'EKS Mission Launch', briefing: 'AWS wants managed Kubernetes but the kubeconfig is empty. Provision the EKS cluster and wire credentials before the deploy window closes.', winCondition: 'Launch the EKS cluster, update kubeconfig, and confirm node connectivity.', icon: '', accentText: 'text-orange-600', accentBg: 'bg-orange-500/10', accentBorder: 'border-orange-400/30', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.22),transparent_34%),linear-gradient(135deg,#1e0a05,#101935)]' },
  'excel-fundamentals': { label: 'Excel Quest', callsign: 'Spreadsheet Launchpad', briefing: 'The analytics team needs trustworthy workbook basics before dashboards can depend on the numbers.', winCondition: 'Enter the required values, formulas, and ranges to prove the workbook can calculate cleanly.', icon: '', accentText: 'text-emerald-700', accentBg: 'bg-emerald-50', accentBorder: 'border-emerald-200', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(16,124,65,0.25),transparent_34%),linear-gradient(135deg,#06351f,#101935)]' },
  'excel-formatting': { label: 'Excel Quest', callsign: 'Executive Report Polish', briefing: 'The numbers are present, but the report is hard to read. Give the workbook structure, emphasis, and visual hierarchy.', winCondition: 'Apply the required formats so the report can be scanned under pressure.', icon: '', accentText: 'text-cyan-700', accentBg: 'bg-cyan-50', accentBorder: 'border-cyan-200', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.2),transparent_34%),linear-gradient(135deg,#06313a,#101935)]' },
  'excel-basic-formulas': { label: 'Excel Quest', callsign: 'Formula Control Room', briefing: 'Manual math is dragging the operation. Replace repeated calculations with reliable formulas.', winCondition: 'Build formula references that recalculate instead of relying on static values.', icon: '', accentText: 'text-amber-700', accentBg: 'bg-amber-50', accentBorder: 'border-amber-200', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.22),transparent_34%),linear-gradient(135deg,#3a2506,#101935)]' },
  'excel-essential-functions': { label: 'Excel Quest', callsign: 'Function Arsenal', briefing: 'The workbook needs real decision logic. Bring aggregate, text, date, and conditional functions online.', winCondition: 'Complete the function suite and unlock a more capable analysis workbook.', icon: '', accentText: 'text-purple-700', accentBg: 'bg-purple-50', accentBorder: 'border-purple-200', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(192,132,252,0.22),transparent_34%),linear-gradient(135deg,#24103f,#101935)]' },
  'pbi-intro': { label: 'Power BI Quest', callsign: 'BI Command Briefing', briefing: 'Leadership needs a shared report, not another spreadsheet attachment. Stand up the first BI publishing path.', winCondition: 'Connect the Power BI workspace flow and publish the first usable report.', icon: '', accentText: 'text-cyan-700', accentBg: 'bg-cyan-50', accentBorder: 'border-cyan-200', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(242,200,17,0.24),transparent_34%),linear-gradient(135deg,#342a05,#101935)]' },
  'pbi-getdata': { label: 'Power BI Quest', callsign: 'Connector Scramble', briefing: 'Data is scattered across sources. Bring ingestion under control before stale inputs corrupt the dashboard.', winCondition: 'Connect, refresh, and resolve the target source path.', icon: '', accentText: 'text-emerald-700', accentBg: 'bg-emerald-50', accentBorder: 'border-emerald-200', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(52,211,153,0.22),transparent_34%),linear-gradient(135deg,#07301e,#101935)]' },
  'pbi-modeling': { label: 'Power BI Lab', callsign: 'Star Schema Forge', briefing: 'The semantic model is the battlefield map. Shape facts and dimensions before measures become unreliable.', winCondition: 'Define the relationship model that gives reports trustworthy filter behavior.', icon: '', accentText: 'text-gray-700', accentBg: 'bg-gray-50', accentBorder: 'border-gray-200', headerBg: 'bg-white' },
  'pbi-dax-fund': { label: 'Power BI Quest', callsign: 'KPI Engine Room', briefing: 'Static totals are not enough. Build the DAX measure layer that powers live decisions.', winCondition: 'Create the target measure and validate the KPI calculation path.', icon: '', accentText: 'text-purple-700', accentBg: 'bg-purple-50', accentBorder: 'border-purple-200', headerBg: 'bg-[radial-gradient(circle_at_top_right,rgba(192,132,252,0.22),transparent_34%),linear-gradient(135deg,#24103f,#101935)]' },
  '87': { icon: '🐳', label: 'Docker Swarm', accentText: 'text-blue-600', accentBg: 'bg-blue-500/10', accentBorder: 'border-blue-500/30', gradient: 'from-blue-600 to-cyan-500' },
  '101': { icon: '🔄', label: 'FluxCD', accentText: 'text-purple-600', accentBg: 'bg-purple-500/10', accentBorder: 'border-purple-500/30', gradient: 'from-purple-600 to-indigo-500' },
  '102': { icon: '⎈', label: 'Helm', accentText: 'text-sky-600', accentBg: 'bg-sky-500/10', accentBorder: 'border-sky-500/30', gradient: 'from-sky-600 to-blue-500' },
  '105': { icon: '🏗️', label: 'Kaniko', accentText: 'text-orange-600', accentBg: 'bg-orange-500/10', accentBorder: 'border-orange-500/30', gradient: 'from-orange-600 to-amber-500' },
  '107': { icon: '🔥', label: 'Prometheus', accentText: 'text-red-600', accentBg: 'bg-red-500/10', accentBorder: 'border-red-500/30', gradient: 'from-red-600 to-orange-500' },
  '109': { icon: '🔍', label: 'ELK Stack', accentText: 'text-teal-600', accentBg: 'bg-teal-500/10', accentBorder: 'border-teal-500/30', gradient: 'from-teal-600 to-emerald-500' },
};

const getExcelHint = (check: string, currentStep?: any): string => {
  if (currentStep?.hint) return currentStep.hint;
  if (currentStep?.instruction) return currentStep.instruction;
  switch (check) {
    // Excel Fundamentals Hints
    case 'check_a1': return 'Click cell A1, type 100, and press Enter or click "Check Formula Progress".';
    case 'check_b1': return 'Click cell B1, type 50, and press Enter.';
    case 'check_c1': return 'Click cell C1, type "=A1+B1" and press Enter to sum A1 and B1.';
    case 'check_range_sum': return 'Fill cell A2 with 10, A3 with 20, and A4 with 30.';
    case 'check_sum_a1_a4': return 'Click cell B2, type "=SUM(A1:A4)" and press Enter.';
    case 'check_row5': return 'Fill cell A5 with 5 and B5 with 5.';
    case 'check_c5': return 'Click cell C5, type "=A5+B5" and press Enter.';
    case 'check_d1_e1': return 'Enter 100 in cell D1 and 50 in cell E1.';
    case 'check_undo': return 'Click the "Undo" button in the green ribbon of the spreadsheet to revert the last edit.';

    // Excel Formatting Hints
    case 'format_bold_a1': return 'Select cell A1, type "Sales Report", press Enter, then click the Bold (B) icon in the formatting toolbar.';
    case 'format_number_a2': return 'Select cell A2, type "1500", press Enter, and choose "Number" from the Format dropdown in the toolbar.';
    case 'format_date_a3': return 'Select cell A3, type "2026-06-30", press Enter, and choose "Short Date" from the Format dropdown in the toolbar.';
    case 'format_currency_a4': return 'Select cell A4, type "250", press Enter, and choose "Currency" from the Format dropdown in the toolbar.';
    case 'format_italic_b1': return 'Select cell B1, type "Q2 Summary", press Enter, and click the Italic (I) icon in the formatting toolbar.';
    case 'format_align_b1': return 'Select B1 and click the Center Align button in the toolbar.';
    case 'format_border_a1': return 'Select A1 and click the Grid border icon in the formatting toolbar to enable dark borders.';
    case 'format_style_a1': return 'Select A1 and choose "Heading 1" from the Style preset dropdown in the toolbar.';
    case 'format_color_a4': return 'Select A4 and click the Palette color icon in the toolbar to fill it with green.';
    case 'format_theme_b1': return 'Select B1 and choose "Accent Fill" from the Style preset dropdown in the toolbar.';
    default: return 'Review instructions carefully to edit spreadsheet cells and apply correct styles.';
  }
};

export const LabView: React.FC<LabViewProps> = ({ lab, onClose, onComplete, projectTitle, currentXp = 0 }) => {
  const { user } = useAuth();
  const [currentStepIndex, setCurrentStepIndex] = useState(() => {
    const saved = localStorage.getItem(`lab_progress_${lab.projectId}`);
    return saved ? parseInt(saved, 10) : 0;
  });
  const [isAccessModalOpen, setIsAccessModalOpen] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [isStarted, setIsStarted] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionProgress, setConnectionProgress] = useState(0);
  const [connectionStatus, setConnectionStatus] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const [showReward, setShowReward] = useState(false);
  const [comments, setComments] = useState<Comment[]>(SEED_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [newTag, setNewTag] = useState<Comment['tag']>('general');
  const [progressPercentage, setProgressPercentage] = useState(0);
  const [selectedOS, setSelectedOS] = useState<'macos' | 'windows' | 'linux'>('linux');
  const [shareText, setShareText] = useState('Share Lab');
  const [runCommandTrigger, setRunCommandTrigger] = useState<{ command: string; timestamp: number; cmdIndex?: number } | null>(null);
  const [commandCorrections, setCommandCorrections] = useState<Record<string, Record<number, string>>>({})
  const [checkProgressTrigger, setCheckProgressTrigger] = useState<number>(0);
  const [isCheckingProgress, setIsCheckingProgress] = useState(false);
  const [isQuickRefOpen, setIsQuickRefOpen] = useState(false);
  const [warningMessage, setWarningMessage] = useState<string | null>(null);
  const [isQuestBriefOpen, setIsQuestBriefOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [activeParticles, setActiveParticles] = useState<{ id: number; x: number; y: number; color: string; scale: number; rotation: number }[]>([]);
  const [floatingXp, setFloatingXp] = useState<{ id: number; amount: number; x: number; y: number } | null>(null);
  const earnedXp = lab.xpReward ?? 250;
  
  const [dynamicConcepts, setDynamicConcepts] = useState<Record<string, { title: string; description: string }>>({});
  const [isExplainingCmd, setIsExplainingCmd] = useState<Record<string, boolean>>({});

  const explainCommand = async (cmdText: string) => {
    if (isExplainingCmd[cmdText] || dynamicConcepts[cmdText] || conceptDictionary[cmdText]) return;
    
    setIsExplainingCmd(prev => ({ ...prev, [cmdText]: true }));
    setIsQuickRefOpen(true);
    
    try {
      const model = getGenerativeModel(ai, { model: 'gemini-2.5-flash' });
      const prompt = `Break this command down piece by piece: "${cmdText}"
      Explain what each flag and argument does clearly.
      Do NOT use any Markdown formatting at all. No bolding, no italics, no code blocks, no headers, no bullet points.
      Use only plain text with standard spacing and newlines. Keep it conversational, neat, and highly readable for a beginner.
      Use simple text indentation if you need to create a visual breakdown.`;
      
      const result = await model.generateContentStream(prompt);
      
      setDynamicConcepts(prev => ({
        ...prev,
        [cmdText]: { title: `Code Breakdown: ${cmdText.substring(0, 30)}${cmdText.length > 30 ? '...' : ''}`, description: '' }
      }));

      let fullText = '';
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        fullText += chunkText;
        setDynamicConcepts(prev => ({
          ...prev,
          [cmdText]: { ...prev[cmdText], description: fullText }
        }));
      }
    } catch (error) {
      console.error('Error generating command explanation:', error);
      setDynamicConcepts(prev => ({
        ...prev,
        [cmdText]: { title: 'Error', description: 'Failed to load explanation. Please ensure you are online and have Vertex AI enabled.' }
      }));
    } finally {
      setIsExplainingCmd(prev => ({ ...prev, [cmdText]: false }));
    }
  };

  useEffect(() => {
    setShowHint(false);
  }, [currentStepIndex]);

  const [prevProjectId, setPrevProjectId] = useState(lab.projectId);
  if (lab.projectId !== prevProjectId) {
    setPrevProjectId(lab.projectId);
    const saved = localStorage.getItem(`lab_progress_${lab.projectId}`);
    setCurrentStepIndex(saved ? parseInt(saved, 10) : 0);
    setCompletedSteps([]);
    setIsStarted(false);
    setIsConnecting(false);
    setConnectionProgress(0);
    setConnectionStatus('');
    setProgressPercentage(0);
    setIsQuestBriefOpen(true);
  }

  useEffect(() => {
    localStorage.setItem(`lab_progress_${lab.projectId}`, currentStepIndex.toString());
    localStorage.setItem('last_lab_id', lab.projectId);
    localStorage.setItem('last_lab_title', projectTitle);
  }, [lab.projectId, projectTitle, currentStepIndex]);

  const handleShare = () => {
    const url = `${window.location.origin}${window.location.pathname}?lab=${encodeURIComponent(lab.projectId)}`;
    navigator.clipboard.writeText(url)
      .then(() => {
        setShareText('Copied!');
        setTimeout(() => setShareText('Share Lab'), 2000);
      })
      .catch(err => {
        console.error('Failed to copy share link:', err);
      });
  };

  const submitComment = () => {
    const text = newComment.trim();
    if (!text) return;
    setComments(prev => [{
      id: `c${Date.now()}`,
      author: 'You',
      avatar: 'https://picsum.photos/seed/you/40/40',
      text,
      tag: newTag,
      likes: 0,
      liked: false,
      timestamp: 'just now',
    }, ...prev]);
    setNewComment('');
    setNewTag('general');
  };

  const toggleLike = (id: string) => {
    setComments(prev => prev.map(c =>
      c.id === id ? { ...c, liked: !c.liked, likes: c.liked ? c.likes - 1 : c.likes + 1 } : c
    ));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const triggerConfettiAndXp = (amount = 25) => {
    const colors = ['#107c41', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'];
    const newParticles = Array.from({ length: 45 }).map((_, i) => ({
      id: Date.now() + i,
      x: 50 + (Math.random() - 0.5) * 80,
      y: 35 + (Math.random() - 0.5) * 40,
      color: colors[Math.floor(Math.random() * colors.length)],
      scale: Math.random() * 0.8 + 0.4,
      rotation: Math.random() * 360,
    }));
    setActiveParticles(newParticles);
    
    setFloatingXp({
      id: Date.now(),
      amount,
      x: 50,
      y: 50
    });
    
    setTimeout(() => {
      setActiveParticles([]);
    }, 2000);
    
    setTimeout(() => {
      setFloatingXp(null);
    }, 1500);
  };

  const handleVerifyExcelStep = (gridData: { [key: string]: string }, formats: { [key: string]: any } = {}, lastAction = ''): boolean => {
    const step = lab.steps[currentStepIndex];
    if (!step) return false;
    
    switch (step.checkCommand) {
      // Excel Fundamentals validations
      case 'check_a1':
        return gridData['A1'] === '100';
      case 'check_b1':
        return gridData['B1'] === '50';
      case 'check_c1':
        const c1Val = gridData['C1']?.replace(/\s/g, '').toUpperCase() || '';
        return c1Val === '=A1+B1' || c1Val === '=B1+A1' || c1Val === '150';
      case 'check_range_sum':
        return gridData['A2'] === '10' && gridData['A3'] === '20' && gridData['A4'] === '30';
      case 'check_sum_a1_a4':
        return gridData['B2']?.replace(/\s/g, '').toUpperCase() === '=SUM(A1:A4)';
      case 'check_row5':
        return gridData['A5'] === '5' && gridData['B5'] === '5';
      case 'check_c5':
        const c5Val = gridData['C5']?.replace(/\s/g, '').toUpperCase() || '';
        return c5Val === '=A5+B5' || c5Val === '=B5+A5' || c5Val === '10';
      case 'check_d1_e1':
        return gridData['D1'] === '100' && gridData['E1'] === '50';
      case 'check_undo':
        return lastAction === 'undo' && (!gridData['D1'] || gridData['D1'] === '0' || gridData['D1'] === '');

      // Excel Formatting validations
      case 'format_bold_a1':
        return gridData['A1']?.trim().toLowerCase() === 'sales report' && Boolean(formats['A1']?.bold);
      case 'format_number_a2':
        return gridData['A2'] === '1500' && formats['A2']?.numberFormat === 'number';
      case 'format_date_a3':
        return gridData['A3'] === '2026-06-30' && formats['A3']?.numberFormat === 'date';
      case 'format_currency_a4':
        return gridData['A4'] === '250' && formats['A4']?.numberFormat === 'currency';
      case 'format_italic_b1':
        return gridData['B1']?.trim().toLowerCase() === 'q2 summary' && Boolean(formats['B1']?.italic);
      case 'format_align_b1':
        return formats['B1']?.align === 'center';
      case 'format_border_a1':
        return Boolean(formats['A1']?.border);
      case 'format_style_a1':
        return formats['A1']?.style === 'heading';
      case 'format_color_a4':
        return formats['A4']?.color === '#e1f0e7';
      case 'format_theme_b1':
        return formats['B1']?.style === 'accent';
      // Worksheets & Formulas
      case 'sheet_rename':
        return gridData['A1'] === 'Sheet Renamed';
      case 'ref_relative':
        return gridData['A1']?.replace(/\s/g, '') === '=B1+C1';
      case 'func_average':
        return gridData['A1']?.replace(/\s/g, '').toUpperCase() === '=AVERAGE(A2:A5)';
      case 'func_vlookup':
        return gridData['A1']?.replace(/\s/g, '').toUpperCase() === '=VLOOKUP(B1,C1:D3,2,FALSE)';
      case 'func_filter':
        return gridData['A1']?.replace(/\s/g, '').toUpperCase() === '=FILTER(B1:B5,C1:C5=1)';
      case 'table_header':
        return gridData['A1'] === 'Table Header';
      case 'chart_title':
        return gridData['A1'] === 'Chart Title';
      case 'pivot_source':
        return gridData['A1'] === 'Pivot Source';
      case 'unique_list':
        return gridData['A1'] === 'Unique List';
      case 'valid_option':
        return gridData['A1'] === 'Valid Option';
      case 'highlight_rules':
        return gridData['A1'] === 'Highlight';
      case 'data_source':
        return gridData['A1'] === 'Data Source';
      case 'dax_measure':
        return gridData['A1'] === 'DAX Measure';
      case 'func_pmt':
        return gridData['A1']?.replace(/\s/g, '').toUpperCase() === '=PMT(0.05/12,60,-15000)';
      case 'func_median':
        return gridData['A1']?.replace(/\s/g, '').toUpperCase() === '=MEDIAN(A2:A5)';
      case 'func_lambda':
        return gridData['A1']?.replace(/\s/g, '').toUpperCase() === '=LAMBDA(X,X+1)';
      case 'macro_run':
        return gridData['A1'] === 'Macro Run';
      case 'review_done':
        return gridData['A1'] === 'Review Done';
      case 'csv_data':
        return gridData['A1'] === 'csv_data';
      case 'page_title':
        return gridData['A1'] === 'Page Title';
      case 'kpi_score':
        return gridData['A1'] === '98%';
      case 'budget_total':
        return gridData['A1'] === '1200';
      case 'regression_r2':
        return gridData['A1'] === '0.95';
      default:
        return false;
    }
  };

  const handleVerifySapStep = (
    action: string,
    inputs: { [key: string]: string },
    currentTCode: string,
    environment: 'gui' | 'fiori'
  ): boolean => {
    const step = lab.steps[currentStepIndex];
    if (!step) return false;

    const expected = step.expectedOutput?.trim();
    const check = step.checkCommand?.trim();

    if (action === 'check_progress') {
      if (check === 'sap_fiori_gui') {
        return environment === 'fiori';
      }
      if (check === 'sap_nav_menu' || check === 'sap_menus' || check === 'sap_easy_access') {
        return currentTCode === 'EASY_ACCESS';
      }
      if (check === 'sap_login' || check === 'sap_tcode_su01' || check === 'sec_su01_tcode' || check === 'tr_req') {
        return currentTCode === 'SU01' || currentTCode === 'STMS';
      }
      if (check === 'sap_profiles' || check === 'sec_user') {
        return inputs.username?.toUpperCase() === expected?.toUpperCase();
      }
      if (check === 'sec_role') {
        return inputs.roleName?.toUpperCase() === expected?.toUpperCase();
      }
      if (check === 'sec_password') {
        return inputs.password === expected;
      }
      if (check === 'sd_sales_orders') {
        return currentTCode === 'VA01' && inputs.soldTo === '100240' && inputs.material === 'MAT-01';
      }
      if (check === 'mm_po' || check === 'cap_p2p_po') {
        return currentTCode === 'ME21N' && inputs.vendor === 'VEND-01' && inputs.purchOrg === '1000';
      }
      if (check === 'cap_o2c_order') {
        return currentTCode === 'VA01' && inputs.soldTo === '100240' && inputs.material === 'MAT-01';
      }
      
      if (check && currentTCode === expected) {
        return true;
      }
      if (check && inputs.validationRule === expected) {
        return true;
      }
      return false;
    }

    if (action === 'save_su01' && (check === 'sec_su01_save' || check === 'sec_su01_basics')) {
      return inputs.username !== '' && inputs.password !== '';
    }
    if (action === 'save_va01' && check === 'sd_sales_orders') {
      return inputs.soldTo === '100240' && inputs.material === 'MAT-01';
    }
    if (action === 'save_me21n' && (check === 'mm_po' || check === 'cap_p2p_po')) {
      return inputs.vendor === 'VEND-01' && inputs.purchOrg === '1000';
    }
    if (action === 'run_abap' && (check?.startsWith('ab_') || check?.startsWith('ap_') || check?.startsWith('rep_'))) {
      return true;
    }
    if (action === 'release_tr' && (check === 'tr_release' || check === 'cap_p2p_release')) {
      return true;
    }

    return false;
  };

  const handleVerifyPowerBiStep = (
    action: string,
    inputs: { [key: string]: string },
    currentView: 'report' | 'data' | 'model',
    daxFormula: string
  ): boolean => {
    const step = lab.steps[currentStepIndex];
    if (!step) return false;

    const expected = step.expectedOutput?.trim();
    const check = step.checkCommand?.trim();

    if (action === 'check_progress') {
      if (check === 'pbi_install' || check === 'pbi_template') {
        return inputs.dataSourceType === expected;
      }
      if (check === 'pbi_view_report' || check === 'pbi_view_data' || check === 'pbi_view_model') {
        return currentView === expected;
      }
      if (check === 'pbi_connect') {
        return inputs.dataSourceType === expected;
      }
      if (check === 'pbi_etl') {
        return inputs.etlStep === expected;
      }
      if (check === 'pbi_relationship') {
        return inputs.relationshipType === expected;
      }
      if (check === 'pbi_dax') {
        return daxFormula.replace(/\s/g, '').toUpperCase() === expected?.replace(/\s/g, '').toUpperCase();
      }
      return false;
    }

    if (action === 'apply_dax' && check === 'pbi_dax') {
      return daxFormula.replace(/\s/g, '').toUpperCase() === expected?.replace(/\s/g, '').toUpperCase();
    }
    if (action === 'apply_etl' && check === 'pbi_etl') {
      return inputs.etlStep === expected;
    }
    if (action === 'connect_source' && check === 'pbi_connect') {
      return inputs.dataSourceType === expected;
    }
    if (action === 'save_relationship' && check === 'pbi_relationship') {
      return inputs.relationshipType === expected;
    }
    if (action === 'refresh_data' && (check === 'pbi_refresh' || check === 'pbi_gateway')) {
      return true;
    }
    if (action === 'publish_report' && (check === 'pbi_publish' || check.startsWith('pbi_publish_'))) {
      return true;
    }

    return false;
  };

  const handleVerifyJenkinsStep = (
    action: string,
    inputs: { [key: string]: string }
  ): boolean => {
    const step = lab.steps[currentStepIndex];
    if (!step) return false;
    const check = step.checkCommand?.trim();

    switch (check) {
      case 'jenkins_start':
        return action === 'start_jenkins';
      case 'jenkins_pipeline':
        return action === 'save_pipeline'
          && /stage\s*\(\s*['"]Build['"]/i.test(inputs.script || '')
          && /stage\s*\(\s*['"]Test['"]/i.test(inputs.script || '')
          && /stage\s*\(\s*['"]Deploy['"]/i.test(inputs.script || '');
      case 'jenkins_credential':
        return action === 'add_credential' && !!inputs.credId && inputs.credId.trim().length > 0;
      case 'jenkins_agent':
        return action === 'add_agent' && !!inputs.agentName && inputs.agentName.trim().length > 0;
      case 'jenkins_archive':
        return action === 'add_archive';
      case 'jenkins_parallel':
        return action === 'add_parallel';
      default:
        return false;
    }
  };

  const handleVerifyNetworkSecStep = (
    action: string,
    _inputs: { [key: string]: string }
  ): boolean => {
    const check = lab.steps[currentStepIndex]?.checkCommand?.trim();
    switch (check) {
      case 'netsec_host_discovery': return action === 'host_discovery';
      case 'netsec_port_scan':      return action === 'port_scan';
      case 'netsec_vuln_scan':      return action === 'vuln_scan';
      case 'netsec_firewall_rule':  return action === 'firewall_rule';
      case 'netsec_ids_rule':       return action === 'ids_rule';
      case 'netsec_report':         return action === 'report';
      default: return false;
    }
  };

  const handleVerifyWebSecStep = (
    action: string,
    _inputs: { [key: string]: string }
  ): boolean => {
    const check = lab.steps[currentStepIndex]?.checkCommand?.trim();
    switch (check) {
      case 'websec_xss_detect':       return action === 'xss_detect';
      case 'websec_sqli_detect':      return action === 'sqli_detect';
      case 'websec_csrf_test':        return action === 'csrf_test';
      case 'websec_waf_rule_xss':     return action === 'waf_rule_xss';
      case 'websec_waf_rule_sqli':    return action === 'waf_rule_sqli';
      case 'websec_security_headers': return action === 'security_headers';
      default: return false;
    }
  };

  const handleVerifySocStep = (
    action: string,
    _inputs: { [key: string]: string }
  ): boolean => {
    const check = lab.steps[currentStepIndex]?.checkCommand?.trim();
    switch (check) {
      case 'soc_log_ingest':        return action === 'log_ingest';
      case 'soc_rule_create':       return action === 'rule_create';
      case 'soc_alert_triage':      return action === 'alert_triage';
      case 'soc_threat_hunt':       return action === 'threat_hunt';
      case 'soc_incident_classify': return action === 'incident_classify';
      case 'soc_playbook_run':      return action === 'playbook_run';
      default: return false;
    }
  };

  const handleVerifyEspStep = (
    action: string,
    inputs: { [key: string]: string },
    currentTab: 'inbox' | 'mfa' | 'desk' | 'url',
    score: number
  ): boolean => {
    const step = lab.steps[currentStepIndex];
    if (!step) return false;

    const check = step.checkCommand?.trim();
    const config = getEspConfig(lab.projectId);

    if (action === 'check_progress') {
      if (check === 'esp_action_inbox') {
        return currentTab === 'inbox' && inputs.selectedAction === 'report_phishing';
      }
      if (check === 'esp_action_mfa') {
        return currentTab === 'mfa' && inputs.mfaInputToken === config.mfaCode;
      }
      if (check === 'esp_action_desk') {
        return currentTab === 'desk' && inputs.stickyPasswordSecure === 'true' && inputs.laptopLockSecure === 'true';
      }
      if (check === 'esp_action_url') {
        const domainInput = inputs.reportedDomain?.trim().toLowerCase() || '';
        const targetDomain = config.phishingUrl.toLowerCase();
        return currentTab === 'url' && (domainInput === targetDomain || domainInput.includes(targetDomain.split('.')[0]));
      }
      return false;
    }

    if (action === 'report_phishing' && check === 'esp_action_inbox') {
      inputs.selectedAction = 'report_phishing';
      return true;
    }
    if (action === 'setup_mfa' && check === 'esp_action_mfa') {
      return inputs.mfaInputToken === config.mfaCode;
    }
    if (action === 'secure_desk' && check === 'esp_action_desk') {
      return inputs.stickyPasswordSecure === 'true' && inputs.laptopLockSecure === 'true';
    }
    if (action === 'verify_url' && check === 'esp_action_url') {
      const domainInput = inputs.reportedDomain?.trim().toLowerCase() || '';
      const targetDomain = config.phishingUrl.toLowerCase();
      return domainInput === targetDomain || domainInput.includes(targetDomain.split('.')[0]);
    }

    return false;
  };

  const startLabSession = () => {
    if (lab.projectId !== 'linux-navigation-drill' && lab.projectId !== 'go-oss-navigation-drill' && localStorage.getItem('lab_access_code') !== 'validated') {
      setIsAccessModalOpen(true);
      return;
    }

    if (user) {
      logLabActivity(user.id, user.name, user.email, lab.projectId, projectTitle, 'play');
    }

    setIsConnecting(true);
    const statuses = [
      'Initializing secure tunnel...',
      'Provisioning cloud resources...',
      'Configuring network interfaces...',
      'Starting container runtime...',
      'Establishing terminal connection...'
    ];
    
    let currentStatusIndex = 0;
    const interval = setInterval(() => {
      setConnectionProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsConnecting(false);
          setIsStarted(true);
          return 100;
        }
        
        const newProgress = prev + (Math.random() * 15);
        const statusIndex = Math.floor((newProgress / 100) * statuses.length);
        if (statusIndex < statuses.length) {
          setConnectionStatus(statuses[statusIndex]);
        }
        
        return Math.min(newProgress, 100);
      });
    }, 400);
  };

  const currentStep = lab?.steps?.[currentStepIndex];
  if (!currentStep) return null; // Defensive bail-out if data is malformed

  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === (lab?.steps?.length || 0) - 1;

  const nextStep = () => {
    if (!completedSteps.includes(currentStep.id)) {
      setCompletedSteps(prev => [...prev, currentStep.id]);
    }
    if (!isLastStep) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (!isFirstStep) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const toggleStepCompletion = (stepId: string) => {
    setCompletedSteps(prev => 
      prev.includes(stepId) ? prev.filter(id => id !== stepId) : [...prev, stepId]
    );
  };

  const progress = (completedSteps.length / lab.steps.length) * 100;

  const handleLabComplete = () => {
    onComplete(earnedXp);
    setShowReward(true);
    localStorage.removeItem('last_lab_id');
    localStorage.removeItem('last_lab_title');
    localStorage.removeItem(`lab_progress_${lab.projectId}`);
  };

  const newTotalXp = currentXp + earnedXp;
  const oldRank = getRank(currentXp);
  const newRank = getRank(newTotalXp);
  const didRankUp = newRank.title !== oldRank.title;

  const handleCommandClick = (cmdText: string, cmdIndex?: number) => {
    setRunCommandTrigger({
      command: cmdText,
      timestamp: Date.now(),
      cmdIndex
    });
  };

  const handleCommandFix = (stepId: string, cmdIndex: number, correctedCmd: string) => {
    setCommandCorrections(prev => ({
      ...prev,
      [stepId]: { ...(prev[stepId] || {}), [cmdIndex]: correctedCmd }
    }));
  };

  const handleCheckProgress = () => {
    if (completedSteps.includes(currentStep.id)) {
      return;
    }
    const isSandbox = lab.projectId.startsWith('excel-') || 
                      lab.projectId.startsWith('sap-') || 
                      lab.projectId.startsWith('pbi-') || 
                      lab.projectId.startsWith('esp-') || 
                      lab.projectId === '83' ||
                      lab.environment === 'cybersec-network' ||
                      lab.environment === 'cybersec-ids' ||
                      lab.environment === 'cybersec-webapp' ||
                      lab.environment === 'cybersec-soc';
    if (isSandbox) {
      setWarningMessage('You have uncompleted tasks! Please attempt and complete the sandbox tasks before checking progress.');
      setTimeout(() => setWarningMessage(null), 5000);
    }
    setCheckProgressTrigger(prev => (prev || 0) + 1);
  };

  // Find category/concepts
  const project = projects.find(p => p.id === String(lab.projectId));
  const tags = project?.tags || [];
  const concepts = tags
    .map(tag => conceptDictionary[tag])
    .filter((c): c is { title: string; description: string } => 
      Boolean(c && typeof c === 'object' && 'title' in c && 'description' in c)
    );

  const stepCommands = currentStep?.commands || [];

  // Dynamically inject command-specific concept notes
  stepCommands.forEach(cmd => {
    if (cmd.text.includes('kubectl config current-context')) {
      const c = conceptDictionary['kubectl config current-context'];
      if (c) concepts.push(c);
    }
    if (cmd.text.includes('find /var/log')) {
      const c = conceptDictionary['find /var/log'];
      if (c) concepts.push(c);
    }
    if (dynamicConcepts[cmd.text]) {
      concepts.push(dynamicConcepts[cmd.text]);
    }
  });

  const uniqueConcepts = Array.from(
    new Map(concepts.map(c => [c.title, c])).values()
  );

  const stepBreakdowns = stepCommands.map(cmd => getCommandBreakdown(cmd.text)).filter(b => b.length > 0);
  const hasBreakdown = stepBreakdowns.length > 0;
  const hasQuickRefContent = uniqueConcepts.length > 0 || hasBreakdown;
  const questTheme = QUEST_THEMES[lab.projectId] ?? QUEST_THEMES['5'];
  const activeAccentText = questTheme?.accentText || 'text-blue-600';
  const activeAccentBg = questTheme?.accentBg || 'bg-brand-blue/10';
  const activeAccentBorder = questTheme?.accentBorder || 'border-brand-blue/20';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-zinc-50 flex flex-col h-screen w-screen overflow-hidden font-sans"
    >
      <AnimatePresence>
        {warningMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] max-w-md w-full bg-amber-500/10 backdrop-blur-md border border-amber-500/20 px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-amber-500/20 animate-bounce">
              <Shield className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-amber-800 uppercase tracking-wider">Uncompleted Task</p>
              <p className="text-zinc-650 text-[11px] font-medium leading-normal mt-0.5">{warningMessage}</p>
            </div>
            <button 
              onClick={() => setWarningMessage(null)}
              className="text-zinc-400 hover:text-zinc-600 cursor-pointer p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Step Indicator Bar */}
      <div className="bg-white border-b border-zinc-200/60 py-4 px-8 flex justify-between items-center shrink-0 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        <div className="w-8 h-8 shrink-0 invisible" />
        
        <div className="flex items-center gap-2 overflow-x-auto py-1 max-w-full mx-6">
          {lab.steps.map((step, idx) => {
            const isActive = idx === currentStepIndex;
            const isCompleted = completedSteps.includes(step.id);
            return (
              <React.Fragment key={step.id}>
                {idx > 0 && (
                  <div 
                    className={`h-0.5 w-6 sm:w-10 md:w-12 transition-all duration-500 rounded-full ${
                      idx <= currentStepIndex ? 'bg-brand-blue' : 'bg-zinc-200'
                    }`}
                  />
                )}
                <button
                  onClick={() => setCurrentStepIndex(idx)}
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold border-2 shrink-0 transition-all duration-200 cursor-pointer hover:scale-110 ${
                    isActive
                      ? 'bg-brand-blue border-brand-blue text-white shadow-[0_0_10px_rgba(0,102,255,0.3)]'
                      : isCompleted
                      ? 'bg-emerald-500 border-emerald-500 text-white'
                      : 'bg-white border-zinc-200 text-zinc-400 hover:border-zinc-300'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-3 h-3 text-white stroke-[3]" />
                  ) : (
                    idx + 1
                  )}
                </button>
              </React.Fragment>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 flex items-center justify-center transition-all duration-200 group text-zinc-400 hover:text-zinc-600 shadow-sm cursor-pointer shrink-0"
          title="Exit Lab"
        >
          <X className="w-4 h-4 transition-transform group-hover:rotate-90 duration-300" />
        </button>
      </div>

      {/* 2. Main content split/unsplit based on isStarted */}
      {!isStarted ? (
        <div className={`flex-1 overflow-y-auto flex items-center justify-center p-8 relative ${questTheme ? 'bg-white bg-grid-cyber' : 'bg-white'}`}>


          <div className="max-w-[420px] w-full rounded-3xl bg-white text-center relative overflow-hidden shadow-[0_12px_60px_rgba(0,0,0,0.1)] border border-zinc-200/40">
            <AnimatePresence mode="wait">
              {isConnecting ? (
                <motion.div 
                  key="connecting"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.1 }}
                  className="w-full max-w-sm mx-auto p-10 flex flex-col items-center justify-center text-center"
                >
                  <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
                    {/* Pulsing background rings */}
                    <motion.div 
                      className="absolute inset-0 rounded-full bg-brand-blue/5"
                      animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div 
                      className="absolute inset-2 rounded-full bg-cyan-400/10"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.8, 0, 0.8] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                    />
                    
                    {/* Circular Progress SVG */}
                    <svg className="absolute inset-0 w-full h-full -rotate-90 drop-shadow-sm" viewBox="0 0 100 100">
                      <circle 
                        cx="50" cy="50" r="46" 
                        fill="none" 
                        className="stroke-zinc-50" 
                        strokeWidth="6" 
                      />
                      <motion.circle 
                        cx="50" cy="50" r="46" 
                        fill="none" 
                        className="stroke-brand-blue" 
                        strokeWidth="6" 
                        strokeLinecap="round"
                        initial={{ strokeDasharray: "289", strokeDashoffset: "289" }}
                        animate={{ strokeDashoffset: 289 - (289 * connectionProgress) / 100 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                    </svg>

                    {/* Center Icon */}
                    <div className="absolute inset-0 flex items-center justify-center text-brand-blue">
                      <motion.div
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="bg-white rounded-full p-2.5 shadow-sm border border-zinc-100"
                      >
                        <TerminalIcon className="w-7 h-7" />
                      </motion.div>
                    </div>
                  </div>

                  <h2 className="text-xl font-black mb-2 text-zinc-900 tracking-tight">
                    {questTheme ? `Loading ${questTheme.callsign}...` : 'Connecting to Cloud...'}
                  </h2>
                  <p className="text-zinc-400 text-sm font-medium mb-8">Spinning up your environment 🚀</p>
                  
                  <div className="bg-blue-50/50 px-5 py-2.5 rounded-full border border-blue-100/50">
                    <p className="text-brand-blue text-[10px] font-black uppercase tracking-widest animate-pulse">
                      {connectionStatus}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="ready"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="flex flex-col relative z-10"
                >
                  {/* Premium Hero header with doodles */}
                  <div className="relative bg-gradient-to-br from-zinc-800 via-zinc-850 to-zinc-900 px-8 pt-12 pb-14 overflow-hidden rounded-t-[1.5rem] border-b border-zinc-950/20">
                    {/* Cute hand-drawn doodles */}
                    <motion.div 
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute top-6 left-8 pointer-events-none"
                    >
                      <Sparkle className="w-5 h-5 text-white/20 fill-white/5" />
                    </motion.div>
                    <motion.div 
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                      className="absolute bottom-6 right-8 pointer-events-none"
                    >
                      <Sparkle className="w-4 h-4 text-white/20 fill-white/5" />
                    </motion.div>
                    
                    <div className="relative z-10 flex flex-col items-center">
                      <motion.div 
                        className="text-6xl mb-6 drop-shadow-md"
                        animate={{ y: [0, -6, 0], scale: [1, 1.02, 1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        {questTheme ? questTheme.icon : '💻'}
                      </motion.div>
                      
                      {/* Premium Badge */}
                      <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur opacity-10 group-hover:opacity-25 transition-opacity duration-500"></div>
                        <div className="relative px-4 py-1.5 rounded-full bg-white text-zinc-900 text-[10px] font-black uppercase tracking-[0.3em] shadow-md shadow-zinc-900/10">
                          {questTheme ? questTheme.label : 'Lab Session'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Body content */}
                  <div className="px-8 pt-8 pb-10 bg-white rounded-b-[1.5rem]">
                    <h2 className="text-[26px] text-center font-black mb-3 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-zinc-900 to-zinc-600 leading-tight">
                      {questTheme ? questTheme.callsign : 'Initialize Cloud Sandbox'}
                    </h2>
                    <p className="text-zinc-500 text-[14px] text-center max-w-[300px] mx-auto mb-8 leading-relaxed font-medium">
                      {questTheme ? questTheme.briefing : 'This will provision a dedicated container with all required cloud tools and configuration pre-installed for this lab.'}
                    </p>

                    {/* Stats row */}
                    <div className="flex items-center justify-center gap-3 mb-8">
                      <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-zinc-50/80 border border-zinc-200/50 shadow-sm">
                        <Target className="w-4 h-4 text-zinc-400" />
                        <span className="text-zinc-600 text-[12px] font-bold tracking-wide">{lab.steps.length} operations</span>
                      </div>
                      {lab.xpReward && (
                        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/50 shadow-sm relative overflow-hidden group">
                          <span className="text-amber-500 text-sm drop-shadow-sm">✦</span>
                          <span className="text-amber-700 text-[12px] font-black tracking-wide">{lab.xpReward} XP</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200/50 shadow-sm">
                        <span className="text-emerald-500 text-sm drop-shadow-sm">◆</span>
                        <span className="text-emerald-700 text-[12px] font-black tracking-wide">Guided</span>
                      </div>
                    </div>

                    {/* Feature pills — non-quest only */}
                    {!questTheme && (
                      <div className="flex flex-wrap justify-center gap-2 mb-8">
                        {['Pre-configured Tools', 'Isolated Environment', 'Real-time Validation'].map((feat) => (
                          <span key={feat} className="px-3 py-1.5 rounded-full bg-zinc-50 border border-zinc-200/80 text-zinc-500 text-[10px] font-bold tracking-wide shadow-sm">
                            {feat}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Premium 3D Button */}
                    <button 
                      onClick={startLabSession}
                      className="group relative w-full bg-gradient-to-r from-[#00c6ff] to-[#0072ff] text-white py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[12px] overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_20px_40px_-15px_rgba(0,114,255,0.4)] active:scale-[0.98]"
                    >
                      {/* Inner glow & 3D bevel */}
                      <div className="absolute inset-0 rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-2px_0_rgba(0,0,0,0.1)] pointer-events-none" />
                      
                      {/* Hover shine sweep */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-gradient-to-r from-transparent via-white to-transparent -translate-x-full group-hover:animate-shimmer" />
                      
                      <div className="relative flex items-center justify-center gap-3">
                        <Play className="w-4 h-4 fill-current drop-shadow-md group-hover:scale-110 transition-transform duration-300" />
                        <span className="drop-shadow-md">{questTheme ? 'Accept Quest' : 'Start Lab Session'}</span>
                      </div>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-row overflow-hidden">
          {/* Left Column: Guide */}
          <div className="w-[45%] min-w-[360px] max-w-[55%] border-r border-zinc-200/60 bg-gradient-to-b from-white via-zinc-50/80 to-zinc-100/50 h-full overflow-y-auto flex flex-col scrollbar-thin scrollbar-thumb-zinc-300 relative">
            {/* Top Navigation Row */}
            <div className="flex justify-between items-center px-6 py-3.5 bg-zinc-950 border-b border-zinc-800 shrink-0 shadow-[0_1px_3px_rgba(0,0,0,0.2)] z-10">
              <button 
                onClick={onClose}
                className="flex items-center gap-1.5 bg-white/10 border border-white/15 hover:bg-white/20 hover:border-white/25 text-white px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all active:scale-[0.98] cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5 text-white/60" />
                Exit Lab
              </button>
              
              <button 
                onClick={handleShare}
                className="flex items-center gap-1.5 bg-white/10 border border-white/15 hover:bg-white/20 hover:border-white/25 text-white px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all active:scale-[0.98] cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-white/60" />
                {shareText}
              </button>
            </div>

            {/* Background watermark doodles */}
            <DoodleWrapper className="top-24 -left-4 w-28 h-28 text-zinc-400/25 rotate-12">
              <SquigglyArrow className="w-full h-full" />
            </DoodleWrapper>
            <DoodleWrapper className="top-[320px] -right-6 w-32 h-32 text-zinc-400/25 -rotate-45">
              <HandCircle className="w-full h-full" />
            </DoodleWrapper>
            <DoodleWrapper className="top-[520px] right-10 w-24 h-24 text-zinc-400/25 -rotate-12">
              <CurlyLoop className="w-full h-full" />
            </DoodleWrapper>
            <DoodleWrapper className="bottom-20 -left-12 w-28 h-28 text-zinc-400/25 -rotate-12">
              <ZigZag className="w-full h-full" />
            </DoodleWrapper>

            {/* Header Card */}
            <div className={`${questTheme?.headerBg || 'bg-gradient-to-br from-brand-blue via-blue-600 to-indigo-700'} text-white px-6 pb-6 pt-6 m-6 mt-4 rounded-2xl flex flex-col justify-between relative shadow-lg shadow-brand-blue/15`}>
              {/* Decorative background glow */}
              <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -left-16 -top-16 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/10 to-transparent rounded-bl-full pointer-events-none" />

              <div className="relative z-10">

                {/* Operation Info & Title */}
                <div className="flex justify-between items-center gap-4">
                  <div className="min-w-0">
                    <span className={`text-[10px] font-black ${questTheme ? activeAccentText : 'text-blue-200'} uppercase tracking-[0.2em] block mb-1.5`}>
                      {questTheme ? questTheme.label : 'Operation'} {currentStepIndex + 1} OF {lab.steps.length}
                    </span>
                    <h2 className="text-xl font-black tracking-tight leading-tight flex items-center gap-2 truncate">
                      {questTheme ? questTheme.icon : '💻'} {questTheme?.callsign || projectTitle}
                    </h2>
                    <p className="text-white/60 text-xs mt-1.5 truncate">
                      {questTheme ? projectTitle : currentStep.title}
                    </p>
                  </div>
                  {lab.xpReward && (
                    <div className="flex flex-col items-center px-4 py-2.5 bg-white/15 text-white backdrop-blur-sm border border-white/20 rounded-xl shrink-0">
                      <span className="text-sm font-black leading-none">
                        {Math.round((currentStepIndex / lab.steps.length) * lab.xpReward)} / {lab.xpReward} XP
                      </span>
                      <span className="text-[8px] font-black uppercase tracking-widest mt-0.5 text-white/70">Earned</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {questTheme && (
              <div className="px-6 mb-6">
                <div className="rounded-2xl border ${activeAccentBorder} ${activeAccentBg} overflow-hidden shadow-sm">
                  <button
                    type="button"
                    onClick={() => setIsQuestBriefOpen(prev => !prev)}
                    className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-white/30 transition-colors cursor-pointer"
                    aria-expanded={isQuestBriefOpen}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {questTheme.icon && (
                        <div className="w-10 h-10 rounded-xl bg-white/70 border border-white/60 flex items-center justify-center text-xl shrink-0">
                          {questTheme.icon}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] ${activeAccentText}`}>Quest Briefing</h3>
                        <p className="text-[10px] text-zinc-500 font-bold truncate">{isQuestBriefOpen ? 'Hide quest context' : questTheme.callsign}</p>
                      </div>
                    </div>
                    <ChevronDown className={`w-4 h-4 ${activeAccentText} transition-transform duration-200 ${isQuestBriefOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isQuestBriefOpen && (
                    <div className="flex items-start gap-3 px-4 pb-4 border-t border-white/40">
                    {questTheme.icon && (
                      <div className="w-10 h-10 rounded-xl bg-white/70 border border-white/60 flex items-center justify-center text-xl shrink-0">
                        {questTheme.icon}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className={`text-[10px] font-black uppercase tracking-[0.2em] ${activeAccentText} mb-1 pt-4`}>Quest Context</h3>
                      <p className="text-zinc-700 text-xs leading-relaxed font-semibold mb-3">{questTheme.briefing}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                        <div className="bg-white/70 border border-white/60 rounded-xl p-3">
                          <div className="font-black text-zinc-400 uppercase tracking-wider mb-1">Win Condition</div>
                          <div className="font-bold text-zinc-700 leading-snug">{questTheme.winCondition}</div>
                        </div>
                        <div className="bg-white/70 border border-white/60 rounded-xl p-3">
                          <div className="font-black text-zinc-400 uppercase tracking-wider mb-1">Current Objective</div>
                          <div className="font-bold text-zinc-700 leading-snug">{currentStep.title}</div>
                        </div>
                      </div>
                    </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Quick Reference Notes */}
            {/* Quick Reference Notes */}
            {hasQuickRefContent && (
              <div className="px-6 mb-6">
                <div className="border border-zinc-200/80 bg-white rounded-2xl overflow-hidden shadow-sm shadow-zinc-200/50">
                  <button 
                    onClick={() => setIsQuickRefOpen(!isQuickRefOpen)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-zinc-50/80 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 text-white rounded-xl flex items-center justify-center shadow-sm shadow-amber-200">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-black text-zinc-800 text-xs tracking-wider block">QUICK REFERENCE NOTES</span>
                        <span className="text-[10px] text-zinc-400 font-medium">Key architectural concepts and command syntax</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="bg-brand-blue/10 text-brand-blue text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                        {uniqueConcepts.length + stepBreakdowns.length} items
                      </span>
                      <span className={`transition-transform duration-200 ${isQuickRefOpen ? 'rotate-180' : ''}`}>
                        <ChevronDown className="w-4 h-4 text-zinc-400" />
                      </span>
                    </div>
                  </button>
                  {isQuickRefOpen && (
                    <div className="px-4 pb-4 border-t border-zinc-100 bg-zinc-50/50">
                      <div className="space-y-4 pt-4">
                        {uniqueConcepts.length > 0 && uniqueConcepts.map((concept, idx) => (
                          <div key={idx} className="border-b border-zinc-100 last:border-0 pb-3 last:pb-0">
                            <h5 className="text-xs font-bold text-zinc-900 mb-1 flex items-center gap-2">
                              <Sparkle className="w-3.5 h-3.5 text-brand-blue" />
                              {concept.title}
                            </h5>
                            <div className="text-zinc-700 text-[11px] leading-relaxed whitespace-pre-wrap break-words mt-1.5">
                              {concept.description}
                            </div>
                          </div>
                        ))}

                        {hasBreakdown && (
                          <div className={`pt-4 ${uniqueConcepts.length > 0 ? 'border-t border-zinc-200 mt-4' : ''}`}>
                            <h5 className="text-[10px] font-black text-amber-900 uppercase tracking-widest mb-3 flex items-center gap-2">
                              <Monitor className="w-3.5 h-3.5 text-amber-700" />
                              Command Syntax Breakdown
                            </h5>
                            <div className="space-y-3">
                              {stepCommands.map((cmd, cIdx) => {
                                const breakdown = getCommandBreakdown(cmd.text);
                                if (breakdown.length === 0) return null;
                                return (
                                  <div key={cIdx} className="bg-zinc-50 border border-zinc-200/50 rounded-xl p-3">
                                    <div className="flex items-center justify-between font-mono text-[10px] text-zinc-800 bg-zinc-200/50 px-2 py-1 rounded mb-2 border border-zinc-300/30 overflow-x-auto">
                                      <span className="whitespace-pre">{cmd.text}</span>
                                      <button 
                                        onClick={() => explainCommand(cmd.text)}
                                        disabled={isExplainingCmd[cmd.text]}
                                        className="ml-4 flex shrink-0 items-center gap-1 bg-white hover:bg-brand-blue hover:text-white text-brand-blue border border-brand-blue/20 px-2 py-1 rounded-lg shadow-sm text-[9px] font-sans font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                      >
                                        <Sparkle className={`w-3 h-3 ${isExplainingCmd[cmd.text] ? 'animate-spin' : ''}`} />
                                        {isExplainingCmd[cmd.text] ? 'Explaining...' : 'Explain Command'}
                                      </button>
                                    </div>
                                    <div className="space-y-2.5">
                                      {breakdown.map((item, iIdx) => (
                                        <div key={iIdx} className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3 p-2.5 bg-white rounded-lg border border-zinc-100 shadow-sm">
                                          <span className="font-mono text-[11px] font-black tracking-tight text-brand-blue bg-blue-50/80 border border-blue-200/60 px-2 py-1 rounded shrink-0">{item.term}</span>
                                          <span className="text-zinc-700 text-xs leading-relaxed">{item.explanation}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* OS Selector Card */}
            {!['excel-', 'sap-', 'pbi-', 'esp-'].some(prefix => lab.projectId.startsWith(prefix)) && lab.projectId !== '83' && (
              <div className="px-6 mb-6">
                <div className="bg-white border border-zinc-200/60 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm shadow-zinc-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-50 border border-zinc-200/80 flex items-center justify-center text-zinc-500 shrink-0">
                      <Monitor className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-zinc-800">Select Your Operating System</h4>
                      <p className="text-[10px] text-zinc-400 mt-0.5">Commands will adapt to your platform</p>
                    </div>
                  </div>
                  <div className="flex bg-zinc-100/80 p-1 rounded-xl border border-zinc-200/50 self-start sm:self-auto">
                    {(['macos', 'windows', 'linux'] as const).map((os) => (
                      <button
                        key={os}
                        onClick={() => setSelectedOS(os)}
                        className={`px-3.5 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                          selectedOS === os 
                            ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/25'
                            : 'text-zinc-400 hover:text-zinc-600 hover:bg-white/60'
                        }`}
                      >
                        {os}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Implementation Guide */}
            <div className="px-6 mb-8 flex-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-5 rounded-full bg-gradient-to-b from-brand-blue to-cyan-400" />
                <h3 className="text-xs font-black text-zinc-800 uppercase tracking-widest">{questTheme ? 'Quest Playbook' : 'Implementation Guide'}</h3>
              </div>

              <div className="flex gap-4">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-blue to-blue-600 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-lg shadow-brand-blue/25 transition-all cursor-default">
                    {currentStepIndex + 1}
                  </div>
                  <div className="w-0.5 flex-1 bg-gradient-to-b from-brand-blue/20 to-transparent rounded-full min-h-[20px]" />
                </div>
                <div className="flex-1 min-w-0 space-y-4">
                  <h3 className="text-base font-bold text-zinc-900 leading-tight pt-2">{currentStep.title}</h3>
                  
                  {/* Summary / Instruction */}
                  <div className="bg-white border border-zinc-200/60 rounded-2xl p-5 shadow-sm shadow-zinc-100 relative overflow-hidden">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-blue to-cyan-400 rounded-r-full" />
                    <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-2.5 flex items-center gap-2 pl-3">
                      <BookOpen className="w-3.5 h-3.5 text-brand-blue" />
                      {questTheme ? 'Operation Move' : 'Instruction Summary'}
                    </h4>
                    <p className="text-zinc-600 text-sm leading-relaxed pl-3">
                      {currentStep.summary || currentStep.instruction}
                    </p>
                  </div>

                  {/* Excel Assignment Guide */}
                  {lab.projectId.startsWith('excel-') && (
                    <div className="bg-[#e1f0e7]/40 border border-[#107c41]/20 rounded-2xl p-4 shadow-sm">
                      <h4 className="text-[10px] font-black text-[#107c41] uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                        <Monitor className="w-3.5 h-3.5 text-[#107c41]" />
                        Excel Assignment Guide
                      </h4>
                      <p className="text-zinc-700 text-xs leading-relaxed font-semibold">
                        {getExcelHint(currentStep.checkCommand, currentStep)}
                      </p>
                    </div>
                  )}

                  {/* SAP Assignment Guide */}
                  {lab.projectId.startsWith('sap-') && (
                    <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 shadow-sm">
                      <h4 className="text-[10px] font-black text-sky-700 uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                        <Monitor className="w-3.5 h-3.5 text-sky-650" />
                        SAP Assignment Guide
                      </h4>
                      <p className="text-zinc-700 text-xs leading-relaxed font-semibold">
                        {currentStep.instruction}
                      </p>
                    </div>
                  )}

                  {/* Power BI Assignment Guide */}
                  {lab.projectId.startsWith('pbi-') && (
                    <div className="bg-amber-50/50 border border-amber-200/40 rounded-2xl p-4 shadow-sm">
                      <h4 className="text-[10px] font-black text-amber-700 uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                        <Monitor className="w-3.5 h-3.5 text-amber-600" />
                        Power BI Assignment Guide
                      </h4>
                      <p className="text-zinc-700 text-xs leading-relaxed font-semibold">
                        {currentStep.instruction}
                      </p>
                    </div>
                  )}

                  {/* ESP Assignment Guide */}
                  {lab.projectId.startsWith('esp-') && (
                    <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 shadow-sm">
                      <h4 className="text-[10px] font-black text-emerald-700 uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
                        <Monitor className="w-3.5 h-3.5 text-emerald-650" />
                        ESP Assignment Guide
                      </h4>
                      <p className="text-zinc-700 text-xs leading-relaxed font-semibold">
                        {currentStep.instruction}
                      </p>
                    </div>
                  )}

                  {/* Hint Section */}
                  <div className="bg-gradient-to-r from-amber-50/80 to-orange-50/40 border border-amber-200/50 rounded-2xl p-4 shadow-sm relative overflow-hidden">
                    <div className="absolute right-3 top-3 w-16 h-16 bg-amber-200/20 rounded-full blur-2xl pointer-events-none" />
                    <div className="flex items-center justify-between relative z-10">
                      <h4 className="text-[10px] font-black text-amber-700 uppercase tracking-[0.2em] flex items-center gap-2">
                        <div className="w-6 h-6 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center">
                          <Lightbulb className="w-3.5 h-3.5 text-white" />
                        </div>
                        Need a Hint?
                      </h4>
                      <button 
                        onClick={() => setShowHint(prev => !prev)}
                        className="px-3 py-1.5 bg-white/90 border border-amber-200/60 text-amber-700 hover:text-amber-800 hover:bg-amber-50 hover:border-amber-300 rounded-xl text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer shadow-sm"
                      >
                        {showHint ? 'Hide' : 'Reveal'}
                      </button>
                    </div>
                    {showHint && (
                      <p className="text-zinc-600 text-xs mt-3 leading-relaxed border-t border-amber-200/40 pt-3 font-mono relative z-10">
                        {getExcelHint(currentStep.checkCommand, currentStep)}
                      </p>
                    )}
                  </div>

                  {/* Why It's Needed */}
                  {currentStep.whyNeeded && (
                    <div className="bg-white border border-zinc-200/60 rounded-2xl p-5 shadow-sm shadow-zinc-100 relative overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 to-orange-400 rounded-r-full" />
                      <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-2 flex items-center gap-2 pl-3">
                        <Target className="w-3.5 h-3.5 text-amber-500" />
                        Why It's Needed
                      </h4>
                      <p className="text-zinc-600 text-sm leading-relaxed pl-3">
                        {currentStep.whyNeeded}
                      </p>
                    </div>
                  )}

                  {/* Local Setup Practice */}
                  {currentStep.localSetup && (
                    <div className="bg-gradient-to-br from-zinc-50 to-white border border-zinc-200/80 rounded-2xl p-5 shadow-sm shadow-zinc-100/50 relative overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 to-indigo-500 rounded-r-full" />
                      
                      <div className="flex items-center justify-between pl-3 mb-3">
                        <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] flex items-center gap-2">
                          <Cpu className="w-3.5 h-3.5 text-blue-500" />
                          Local Practice Setup
                        </h4>
                        <span className="text-[8px] bg-blue-100/80 text-blue-700 font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Optional
                        </span>
                      </div>
                      
                      <p className="text-zinc-600 text-[11px] leading-relaxed pl-3 mb-3 font-medium">
                        {currentStep.localSetup.description}
                      </p>
                      
                      <div className="space-y-2 pl-3 mb-3">
                        {currentStep.localSetup.commands.map((c: any, index: number) => (
                          <div key={index} className="bg-zinc-900 rounded-xl p-3 border border-zinc-800">
                            <span className="block text-[8px] font-black text-zinc-400 uppercase tracking-widest mb-1">
                              {c.os}
                            </span>
                            <code className="block text-[10px] font-mono text-cyan-400 whitespace-pre-wrap break-all select-all">
                              {c.cmd}
                            </code>
                          </div>
                        ))}
                      </div>
                      
                      <p className="text-zinc-500 text-[10px] leading-relaxed pl-3 border-t border-zinc-100 pt-2.5">
                        <span className="font-bold text-zinc-700">What this does: </span>
                        {currentStep.localSetup.explanation}
                      </p>
                    </div>
                  )}

                  {/* Pillar Connection */}
                  {currentStep.pillarConnection && (
                    <div className="bg-white border border-zinc-200/60 rounded-2xl p-5 shadow-sm shadow-zinc-100 relative overflow-hidden">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-teal-500 rounded-r-full" />
                      <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-2 flex items-center gap-2 pl-3">
                        <Shield className="w-3.5 h-3.5 text-emerald-500" />
                        Pillar Connection
                      </h4>
                      <p className="text-zinc-600 text-sm leading-relaxed pl-3">
                        {currentStep.pillarConnection}
                      </p>
                    </div>
                  )}

                  {/* Target Commands */}
                  {currentStep.commands && currentStep.commands.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-2"><TerminalIcon className="w-3.5 h-3.5" /> Target Commands <span className="text-zinc-300 font-bold">· Click to Run</span></h4>
                      {currentStep.commands.map((cmd, idx) => {
                        const translatedCmd = getOSCommand(cmd.text, selectedOS);
                        const correctedCmd = commandCorrections[currentStep.id]?.[idx];
                        const displayCmd = correctedCmd || translatedCmd;
                        return (
                          <button
                            key={idx}
                            onClick={() => handleCommandClick(displayCmd, idx)}
                            disabled={isCheckingProgress}
                            className="w-full text-left bg-zinc-900 p-4 rounded-2xl border border-zinc-800 hover:border-brand-blue/40 hover:shadow-lg hover:shadow-brand-blue/10 transition-all duration-200 group cursor-pointer disabled:cursor-not-allowed flex justify-between items-start gap-4"
                          >
                            <div className="flex-1 min-w-0">
                              <div className="font-mono text-xs text-cyan-400 mb-1.5 group-hover:text-white transition-colors break-all whitespace-pre-wrap">
                                {displayCmd}
                                {correctedCmd && (
                                  <span className="ml-2 text-[9px] bg-amber-500/20 text-amber-400 border border-amber-500/30 px-1.5 py-0.5 rounded-full font-sans font-bold not-italic">⚡ Auto-fixed</span>
                                )}
                              </div>
                              <p className="text-xs text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                                {cmd.explanation}
                              </p>
                            </div>
                            <div className="shrink-0 text-zinc-500 hover:text-white transition-colors p-1" onClick={(e) => {
                              e.stopPropagation();
                              copyToClipboard(displayCmd, `cmd-${idx}`);
                            }}>
                              {copied === `cmd-${idx}` ? (
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Action controls inside Left Column */}
                  <div className="pt-6 border-t border-zinc-200/60 flex flex-col gap-3">
                    <button
                      onClick={handleCheckProgress}
                      disabled={isCheckingProgress}
                      className={`w-full py-3.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-200 relative overflow-hidden flex justify-center items-center gap-2 cursor-pointer ${
                        isCheckingProgress 
                          ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200' 
                          : 'bg-gradient-to-r from-brand-blue to-blue-600 hover:from-blue-600 hover:to-brand-blue text-white shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/30 hover:scale-[1.01] btn-shimmer'
                      }`}
                    >
                      {isCheckingProgress && (
                        <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
                      )}
                      <span>
                        {isCheckingProgress ? `Validating... ${progressPercentage}%` : 'Check Progress'}
                      </span>
                    </button>
                    
                    <div className="flex gap-2.5">
                      <button
                        onClick={prevStep}
                        disabled={isFirstStep}
                        className={`flex-1 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-200 border cursor-pointer ${(isFirstStep) ? 'text-zinc-400 bg-zinc-100 border-zinc-200 cursor-not-allowed' : 'text-zinc-700 border-zinc-300 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 bg-white shadow-sm'}`}
                      >
                        Back
                      </button>
                      <button
                        onClick={isLastStep ? handleLabComplete : nextStep}
                        disabled={!completedSteps.includes(currentStep.id)}
                        className={`flex-[2] py-3.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                          completedSteps.includes(currentStep.id)
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:scale-[1.01]'
                            : 'bg-zinc-200 text-zinc-400 cursor-not-allowed border border-zinc-300'
                        }`}
                      >
                        {isLastStep ? '🏆 Complete Lab' : 'Next Step →'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Terminal or Excel Grid */}
          <div className={(lab.projectId.startsWith('excel-') || lab.projectId.startsWith('sap-') || lab.projectId.startsWith('pbi-') || lab.projectId.startsWith('esp-') || lab.projectId === '83') ? "flex-1 bg-white flex flex-col h-full overflow-hidden" : "flex-1 bg-zinc-900 p-6 flex flex-col h-full overflow-hidden justify-center"}>
            {lab.projectId.startsWith('excel-') ? (
              <ExcelGrid 
                currentStepIndex={currentStepIndex}
                onVerifyStep={handleVerifyExcelStep}
                onStepSuccess={() => {
                  if (!completedSteps.includes(currentStep.id)) {
                    setCompletedSteps(prev => [...prev, currentStep.id]);
                    triggerConfettiAndXp(25);
                  }
                }}
                onWarning={(msg) => {
                  setWarningMessage(msg);
                  setTimeout(() => setWarningMessage(null), 5000);
                }}
                checkProgressTrigger={checkProgressTrigger}
              />
            ) : lab.projectId.startsWith('sap-') ? (
              <SapSandbox 
                currentStepIndex={currentStepIndex}
                onVerifyStep={handleVerifySapStep}
                onStepSuccess={() => {
                  if (!completedSteps.includes(currentStep.id)) {
                    setCompletedSteps(prev => [...prev, currentStep.id]);
                    triggerConfettiAndXp(25);
                  }
                }}
                onWarning={(msg) => {
                  setWarningMessage(msg);
                  setTimeout(() => setWarningMessage(null), 5000);
                }}
                checkProgressTrigger={checkProgressTrigger}
              />
            ) : lab.projectId.startsWith('pbi-') ? (
              <PowerBiSandbox 
                currentStepIndex={currentStepIndex}
                onVerifyStep={handleVerifyPowerBiStep}
                onStepSuccess={() => {
                  if (!completedSteps.includes(currentStep.id)) {
                    setCompletedSteps(prev => [...prev, currentStep.id]);
                    triggerConfettiAndXp(25);
                  }
                }}
                onWarning={(msg) => {
                  setWarningMessage(msg);
                  setTimeout(() => setWarningMessage(null), 5000);
                }}
                checkProgressTrigger={checkProgressTrigger}
              />
            ) : lab.projectId.startsWith('esp-') ? (
              <EspSandbox 
                projectId={lab.projectId}
                currentStepIndex={currentStepIndex}
                onVerifyStep={handleVerifyEspStep}
                onStepSuccess={() => {
                  if (!completedSteps.includes(currentStep.id)) {
                    setCompletedSteps(prev => [...prev, currentStep.id]);
                    triggerConfettiAndXp(25);
                  }
                }}
                onWarning={(msg) => {
                  setWarningMessage(msg);
                  setTimeout(() => setWarningMessage(null), 5000);
                }}
                checkProgressTrigger={checkProgressTrigger}
              />
            ) : (lab.environment === 'cybersec-network' || lab.environment === 'cybersec-ids') ? (
              <CybersecNetworkSandbox
                currentStepIndex={currentStepIndex}
                onVerifyStep={handleVerifyNetworkSecStep}
                onStepSuccess={() => {
                  if (!completedSteps.includes(currentStep.id)) {
                    setCompletedSteps(prev => [...prev, currentStep.id]);
                    triggerConfettiAndXp(25);
                  }
                }}
                onWarning={(msg) => {
                  setWarningMessage(msg);
                  setTimeout(() => setWarningMessage(null), 5000);
                }}
                checkProgressTrigger={checkProgressTrigger}
              />
            ) : lab.environment === 'cybersec-webapp' ? (
              <CybersecWebSandbox
                currentStepIndex={currentStepIndex}
                onVerifyStep={handleVerifyWebSecStep}
                onStepSuccess={() => {
                  if (!completedSteps.includes(currentStep.id)) {
                    setCompletedSteps(prev => [...prev, currentStep.id]);
                    triggerConfettiAndXp(25);
                  }
                }}
                onWarning={(msg) => {
                  setWarningMessage(msg);
                  setTimeout(() => setWarningMessage(null), 5000);
                }}
                checkProgressTrigger={checkProgressTrigger}
              />
            ) : lab.environment === 'cybersec-soc' ? (
              <CybersecSocSandbox
                currentStepIndex={currentStepIndex}
                onVerifyStep={handleVerifySocStep}
                onStepSuccess={() => {
                  if (!completedSteps.includes(currentStep.id)) {
                    setCompletedSteps(prev => [...prev, currentStep.id]);
                    triggerConfettiAndXp(25);
                  }
                }}
                onWarning={(msg) => {
                  setWarningMessage(msg);
                  setTimeout(() => setWarningMessage(null), 5000);
                }}
                checkProgressTrigger={checkProgressTrigger}
              />
            ) : lab.projectId === '83' ? (
              <JenkinsSandbox
                currentStepIndex={currentStepIndex}
                onVerifyStep={handleVerifyJenkinsStep}
                onStepSuccess={() => {
                  if (!completedSteps.includes(currentStep.id)) {
                    setCompletedSteps(prev => [...prev, currentStep.id]);
                    triggerConfettiAndXp(25);
                  }
                }}
                onWarning={(msg) => {
                  setWarningMessage(msg);
                  setTimeout(() => setWarningMessage(null), 5000);
                }}
                checkProgressTrigger={checkProgressTrigger}
              />
            ) : (
              <Terminal 
                initialMessage={`Connected to ${lab.environment} instance... Ready for lab: ${projectTitle}`}
                hideSidebar={true}
                runCommandTrigger={runCommandTrigger}
                checkProgressTrigger={checkProgressTrigger}
                onCheckingProgressChange={(checking, progress) => {
                  setIsCheckingProgress(checking);
                  setProgressPercentage(progress);
                }}
                onCommandFix={handleCommandFix}
                onWarning={(msg) => {
                  setWarningMessage(msg);
                  setTimeout(() => setWarningMessage(null), 5000);
                }}
                currentStep={currentStep}
                allSteps={lab.steps}
                currentStepIndex={currentStepIndex}
                onNext={nextStep}
                onPrev={prevStep}
                isFirstStep={isFirstStep}
                isLastStep={isLastStep}
                onStepComplete={(stepId) => {
                  if (!completedSteps.includes(stepId)) {
                    setCompletedSteps(prev => [...prev, stepId]);
                    triggerConfettiAndXp(25);
                  }
                }}
                onComplete={handleLabComplete}
                xpReward={lab.xpReward || 250}
                flavor="ubuntu"
              />
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 border-t border-zinc-700/50 px-8 py-3 shrink-0 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-600/30 to-transparent" />
        <div className="max-w-7xl mx-auto flex items-center justify-between text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-blue/50" />
            {lab.projectId.startsWith('excel-') ? 'EXCEL SANDBOX READY' : lab.projectId.startsWith('sap-') ? 'SAP SANDBOX READY' : lab.projectId.startsWith('pbi-') ? 'POWER BI SANDBOX READY' : lab.projectId.startsWith('esp-') ? 'ESP WORKSTATION READY' : lab.projectId === '83' ? 'JENKINS CONTROLLER READY' : `${(lab?.environment || 'LINUX').toUpperCase()} ENVIRONMENT READY`}
          </div>
          <div className="flex items-center gap-4">
            <span className={`flex items-center gap-2 ${isStarted ? 'text-emerald-400' : 'text-zinc-500'}`}>
              <span className={`inline-block w-2 h-2 rounded-full ${isStarted ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)] animate-pulse' : 'bg-zinc-600'}`} />
              {isStarted ? 'LIVE SESSION ACTIVE' : 'SESSION IDLE'}
            </span>
          </div>
        </div>
      </footer>

      {/* XP + Rank Reward Overlay */}
      <AnimatePresence>
        {showReward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[70] bg-zinc-900/75 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.75, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: 'spring', damping: 18, stiffness: 260 }}
              className="bg-white rounded-[2rem] p-10 max-w-sm w-full text-center relative overflow-hidden shadow-2xl"
            >
              {/* Confetti particles */}
              {PARTICLES.map((p, i) => (
                <motion.span
                  key={i}
                  className="absolute w-2.5 h-2.5 rounded-full pointer-events-none"
                  style={{ left: `${p.x}%`, top: `${p.y}%`, background: p.color }}
                  initial={{ scale: 0, opacity: 1, y: 0 }}
                  animate={{ scale: [0, 1, 0.8, 0], opacity: [1, 1, 0.6, 0], y: p.dy }}
                  transition={{ delay: 0.15 + i * 0.04, duration: 1.1, ease: 'easeOut' }}
                />
              ))}

              <motion.div
                animate={{ rotate: [0, -12, 12, -6, 6, 0], scale: [1, 1.15, 1] }}
                transition={{ delay: 0.25, duration: 0.7, ease: 'easeInOut' }}
                className="text-6xl select-none mb-4"
              >
                🏆
              </motion.div>

              <h2 className="text-3xl font-black text-zinc-900 tracking-tight mb-1">Lab Complete!</h2>
              <p className="text-zinc-400 text-sm mb-7 truncate px-4">{projectTitle}</p>

              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.35, type: 'spring', stiffness: 300 }}
                className="bg-amber-50 border-2 border-amber-100 rounded-2xl py-5 px-6 mb-5"
              >
                <div className="text-4xl font-black text-amber-500 leading-none">+{earnedXp}</div>
                <div className="text-[10px] font-black text-amber-400 uppercase tracking-[0.25em] mt-1">XP Earned</div>
              </motion.div>

              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="bg-zinc-50 border border-zinc-100 rounded-2xl py-4 px-6 mb-7"
              >
                <div className="text-3xl mb-1">{newRank.icon}</div>
                <div className="text-base font-black text-zinc-900">{newRank.title}</div>
                <div className="text-xs text-zinc-400 mt-1 font-medium">{newTotalXp.toLocaleString()} XP total</div>
                {didRankUp && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6, type: 'spring', stiffness: 400 }}
                    className="mt-3 inline-block px-3 py-1 bg-brand-blue text-white text-[9px] font-black uppercase tracking-[0.2em] rounded-full"
                  >
                    ✦ Rank Up!
                  </motion.div>
                )}
              </motion.div>

              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => { setShowReward(false); onClose(); }}
                className="w-full py-3.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-500 rounded-2xl font-black uppercase tracking-widest text-xs transition-all"
              >
                Done
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating XP Success Badge */}
      <AnimatePresence>
        {floatingXp && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.5, x: '-50%' }}
            animate={{ opacity: 1, y: -100, scale: 1.2, x: '-50%' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="fixed top-1/2 left-1/2 -translate-y-1/2 z-[100] bg-emerald-500 text-white font-black px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 border-2 border-emerald-400"
          >
            <Sparkle className="w-5 h-5 text-amber-300 animate-spin" />
            +{floatingXp.amount} XP SUCCESS!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confetti Explosion particles */}
      {activeParticles.map(p => (
        <motion.div
          key={p.id}
          initial={{ opacity: 1, scale: 0, x: '50vw', y: '50vh' }}
          animate={{
            opacity: [1, 1, 0],
            scale: p.scale,
            x: `calc(${p.x}vw)`,
            y: `calc(${p.y}vh + 200px)`,
            rotate: p.rotation + 720
          }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="fixed w-2.5 h-3 z-[99] pointer-events-none rounded-sm"
          style={{ backgroundColor: p.color }}
        />
      ))}

      <AccessCodeModal
        isOpen={isAccessModalOpen}
        onClose={() => setIsAccessModalOpen(false)}
        onSuccess={() => {
          setIsAccessModalOpen(false);
          startLabSession();
        }}
      />
    </motion.div>
  );
};
