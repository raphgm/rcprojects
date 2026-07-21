import { LabContent } from '../types/content';

export const goOssNavigationDrill: LabContent = {
  projectId: 'go-oss-navigation-drill',
  title: 'Open Source Go CLI Scaffolding & Git Workflow',
  subtitle: 'Master the standard open-source contribution workflow in Go from repository setup to pull requests.',
  estimatedTime: '25 mins',
  difficulty: 'Intermediate',
  category: 'Go & OSS',
  environment: 'linux',
  description: 'In this drill, you will scaffold an open-source Go CLI project named super-cli, set up unit tests, configure GitHub Actions CI, handle Git version control, and follow best practices for open-source releases.',
  pillarConnections: [
    {
      pillar: 'Operational Excellence',
      explanation: 'Standardized repo structure and CI automation make open source software maintainable and easy for contributors.'
    }
  ],
  prerequisites: [
    'Basic knowledge of Go programming',
    'Understanding of Git commands'
  ],
  learningObjectives: [
    'Initialize a Go module for open-source distribution',
    'Structure Go packages and test suites',
    'Set up CI workflows with GitHub Actions',
    'Follow Git branching and conventional commit standards'
  ],
  steps: [
    {
      id: 'go-drill-1',
      title: 'Initialize Go Module',
      instruction: 'Run the following command to complete Mission 1.',
      summary: 'Creates a go.mod file for super-cli.',
      whyNeeded: 'Every modern Go project requires a go.mod file to define module path and dependencies.',
      commands: [
        { text: 'go mod init github.com/student/super-cli', explanation: 'Initializes new Go module.' }
      ],
      expectedOutput: 'creating new go.mod: module github.com/student/super-cli',
      hint: 'Type go mod init github.com/student/super-cli to initialize the project.',
      command: 'go mod init github.com/student/super-cli'
    },
    {
      id: 'go-drill-20',
      title: 'Add a LICENSE',
      instruction: 'Run the following command to complete Mission 20.',
      summary: 'Creates an MIT license file.',
      whyNeeded: 'Without a license, a project is fully copyright protected and legally NOT open source.',
      commands: [
        { text: "echo 'MIT License' > LICENSE", explanation: 'Adds a placeholder license file.' }
      ],
      hint: 'Copy the echo command to create the LICENSE.',
      command: "echo 'MIT License' > LICENSE"
    },
    {
      id: 'go-drill-21',
      title: 'Scaffold GitHub Actions CI',
      instruction: 'Run the following command to complete Mission 21.',
      summary: 'Creates a GitHub Actions workflow to run tests automatically.',
      whyNeeded: 'Maintainers rely on CI pipelines to automatically format-check and test incoming Pull Requests.',
      commands: [
        { text: 'mkdir -p .github/workflows && echo "name: Go" > .github/workflows/test.yml', explanation: 'Creates a CI pipeline definition.' }
      ],
      hint: 'Copy the command to build the .github/workflows directory and test.yml file.',
      command: 'mkdir -p .github/workflows && echo "name: Go" > .github/workflows/test.yml'
    },
    {
      id: 'go-drill-22',
      title: 'Create a feature branch',
      instruction: 'Run the following command to complete Mission 22.',
      summary: 'Creates and switches to a new Git branch.',
      whyNeeded: 'Open source contributions should never be made directly to the main branch.',
      commands: [
        { text: 'git checkout -b feat/initial-release', explanation: 'Creates a new branch called feat/initial-release.' }
      ],
      expectedOutput: "Switched to a new branch 'feat/initial-release'",
      hint: 'Type git checkout -b feat/initial-release to start your contribution.',
      command: 'git checkout -b feat/initial-release'
    },
    {
      id: 'go-drill-23',
      title: 'Stage your changes',
      instruction: 'Run the following command to complete Mission 23.',
      summary: 'Adds all modified files to the Git staging area.',
      whyNeeded: 'Before you can commit, you must tell Git which changes you want to include.',
      commands: [
        { text: 'git add .', explanation: 'Stages all current directory changes.' }
      ],
      hint: 'Type git add . to stage your files.',
      command: 'git add .'
    },
    {
      id: 'go-drill-24',
      title: 'Commit using Conventional Commits',
      instruction: 'Run the following command to complete Mission 24.',
      summary: 'Records your changes to the repository with a descriptive message.',
      whyNeeded: 'Many open source projects require Conventional Commits.',
      commands: [
        { text: 'git commit -m "feat: initial scaffolding for super-cli with tests and CI"', explanation: 'Commits the staged files.' }
      ],
      expectedOutput: '[feat/initial-release 1a2b3c4] feat: initial scaffolding for super-cli with tests and CI',
      hint: 'Type the exact git commit command provided.',
      command: 'git commit -m "feat: initial scaffolding for super-cli with tests and CI"'
    },
    {
      id: 'go-drill-25',
      title: 'Push your branch',
      instruction: 'Run the following command to complete Mission 25.',
      summary: 'Uploads your local branch to the remote repository.',
      whyNeeded: 'To create a Pull Request, your branch must exist on the remote server.',
      commands: [
        { text: 'git push -u origin feat/initial-release', explanation: 'Pushes the branch and sets upstream.' }
      ],
      expectedOutput: "Branch 'feat/initial-release' set up to track remote branch.",
      hint: 'Type git push -u origin feat/initial-release to publish your changes.',
      command: 'git push -u origin feat/initial-release'
    }
  ]
};
