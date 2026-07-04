import { LabContent } from '../types/content';

export const ciArchitectureLab: LabContent = {
  projectId: 'ci-architecture-lab',
  environment: 'linux',
  description: 'Master Continuous Integration (CI) Architecture: inspect pipeline workflow definitions, register self-hosted runners, fire Webhook triggers, and trace runner execution logs.',
  objective: 'Configure a self-hosted pipeline runner, trigger jobs via curl webhook payloads, and verify real-time runner execution status.',
  missionNumber: 1,
  totalMissions: 1,
  xpReward: 600,
  questTheme: {
    icon: '⚙️',
    label: 'CI/CD QUEST',
    callsign: 'CI Architecture & Pipelines',
    briefing: 'Establish connection pipelines between your code repository and your self-hosted CI runner. Write validation scripts, boot the active runner, and trigger job dispatches using JSON webhook payloads.',
    headerBg: 'bg-gradient-to-br from-slate-950 via-zinc-900 to-cyan-950',
    accentText: 'text-cyan-400'
  },
  steps: [
    {
      id: 'ci-arch-0',
      title: "Navigate to runner directory",
      instruction: "Change active working directory to `/home/user/actions-runner`.",
      summary: "Moves execution path context into runner workspace.",
      whyNeeded: "Self-hosted runner execution scripts and setup manifests are located inside the dedicated runner workspace path.",
      commands: [
        { text: "cd /home/user/actions-runner", explanation: "Swaps terminal folder location to the actions-runner package directory." }
      ],
      expectedOutput: "Changed directory to: /home/user/actions-runner",
      hint: "Use 'cd /home/user/actions-runner' to navigate to the target directory.",
      command: "cd /home/user/actions-runner"
    },
    {
      id: 'ci-arch-1',
      title: "Inspect pipeline workflow configuration",
      instruction: "Read the content of the workflow definition file at `.github/workflows/ci.yml`.",
      summary: "Outputs pipeline job definitions, environment configurations, and trigger actions.",
      whyNeeded: "Workflow files define how jobs are distributed, which runner labels are targetted, and what testing stages run.",
      commands: [
        { text: "cat .github/workflows/ci.yml", explanation: "Reads workflow YAML declaration specifying steps and pipeline parameters." }
      ],
      expectedOutput: "name: CI Pipeline\non:\n  push:\n    branches: [ main ]\n\njobs:\n  build-and-test:\n    runs-on: self-hosted\n    steps:\n    - uses: actions/checkout@v4\n    - name: Run Tests\n      run: npm run test",
      hint: "Type 'cat .github/workflows/ci.yml' to print the yaml workflow contents.",
      command: "cat .github/workflows/ci.yml"
    },
    {
      id: 'ci-arch-2',
      title: "Configure self-hosted runner",
      instruction: "Register your self-hosted runner by calling config script with endpoint and authorization token arguments.",
      summary: "Registers local agent metadata inside GitHub repository hooks.",
      whyNeeded: "Before running jobs, the self-hosted agent must exchange security handshakes with repository endpoints using a validation token.",
      commands: [
        { text: "./config.sh --url https://github.com/acme/app --token REG_TOKEN", explanation: "Connects local agent script with repository using registration token." }
      ],
      expectedOutput: "✔ Runner successfully registered!\nRunner Name: self-hosted-runner-01\nLabels: [self-hosted, linux, x64]",
      hint: "Type './config.sh --url https://github.com/acme/app --token REG_TOKEN' to set up authentication.",
      command: "./config.sh --url https://github.com/acme/app --token REG_TOKEN"
    },
    {
      id: 'ci-arch-3',
      title: "Boot runner listener",
      instruction: "Launch the runner agent process using execution script.",
      summary: "Runs execution listener daemon to capture repository events.",
      whyNeeded: "Launching run.sh puts the runner in listen mode where it waits for queued build messages from the webhook dispatcher.",
      commands: [
        { text: "./run.sh", explanation: "Starts active runner thread loop to poll for queued workflow tasks." }
      ],
      expectedOutput: "√ Connected to GitHub\n\n2026-07-04 17:52:00 Z: Listening for Jobs...",
      hint: "Start the runner by typing './run.sh'.",
      command: "./run.sh"
    },
    {
      id: 'ci-arch-4',
      title: "Check webhook receiver status",
      instruction: "Test server health on webhook receiver port 8080.",
      summary: "Checks API status of the simulated GitHub webhook webhook-receiver router.",
      whyNeeded: "Webhooks forward repository push triggers directly to runner nodes. Checking receiver status ensures route is listening.",
      commands: [
        { text: "curl -s http://localhost:8080/webhook-receiver", explanation: "Queries mock webhook receiver API to check endpoint status." }
      ],
      expectedOutput: '{"receiver":"GitHub Webhook Server","status":"ready","endpoints":["/webhook-receiver"]}',
      hint: "Run 'curl -s http://localhost:8080/webhook-receiver' to check API health.",
      command: "curl -s http://localhost:8080/webhook-receiver"
    },
    {
      id: 'ci-arch-5',
      title: "Trigger pipeline via Webhook payload",
      instruction: "Fire a POST payload mapping to push event hook to trigger simulated runner builds.",
      summary: "Simulates GitHub notification triggers by posting event payloads.",
      whyNeeded: "Post requests to receiver routes simulate code pushes, forcing runner queues to spawn and process testing pipelines.",
      commands: [
        { text: 'curl -X POST -H "Content-Type: application/json" -d \'{"event":"push","ref":"refs/heads/main"}\' http://localhost:8080/webhook-receiver', explanation: "Posts JSON data trigger indicating main branch update." }
      ],
      expectedOutput: '{"status":"success","message":"Webhook received. Job queued: build-and-test"}',
      hint: "Fire the webhook by copying: 'curl -X POST -H \"Content-Type: application/json\" -d '{\"event\":\"push\",\"ref\":\"refs/heads/main\"}' http://localhost:8080/webhook-receiver'",
      command: 'curl -X POST -H "Content-Type: application/json" -d \'{"event":"push","ref":"refs/heads/main"}\' http://localhost:8080/webhook-receiver'
    },
    {
      id: 'ci-arch-6',
      title: "Verify runner log status",
      instruction: "Print the last 15 lines of runner process log file.",
      summary: "Reads execution state dumps showing build tasks execution and tests outcomes.",
      whyNeeded: "Runner logs are essential for verifying whether pipelines completed successfully, warning of dependency failures, or highlighting unit tests outcomes.",
      commands: [
        { text: "tail -n 15 /var/log/runner.log", explanation: "Reads execution history dumps from tail of runner log file." }
      ],
      expectedOutput: "Jul  4 17:52:10 Z: Job 'build-and-test' received\nJul  4 17:52:11 Z: Running step 'uses: actions/checkout@v4'\nJul  4 17:52:12 Z: Running step 'Run Tests'\nJul  4 17:52:13 Z: \nJul  4 17:52:13 Z: > acme-app@1.0.0 test\nJul  4 17:52:13 Z: > jest\nJul  4 17:52:13 Z: \nJul  4 17:52:14 Z: PASS tests/auth.test.js (1.24s)\nJul  4 17:52:14 Z: PASS tests/api.test.js (0.95s)\nJul  4 17:52:14 Z: \nJul  4 17:52:14 Z: Test Suites: 2 passed, 2 total\nJul  4 17:52:14 Z: Tests:       24 passed, 24 total\nJul  4 17:52:14 Z: Snapshots:   0 total\nJul  4 17:52:14 Z: Time:        2.35s\nJul  4 17:52:15 Z: Job 'build-and-test' completed with status: SUCCESS",
      hint: "Read execution records using 'tail -n 15 /var/log/runner.log'.",
      command: "tail -n 15 /var/log/runner.log"
    }
  ]
};
