import type { Concept } from '../types/pipeline'

export const concepts: Concept[] = [
  {
    id: 'what-is-ci',
    slug: 'what-is-ci',
    title: 'What is CI',
    category: 'CI Fundamentals',
    description: 'Continuous Integration (CI) is the practice of merging all developer working copies to a shared mainline several times a day.',
    mentalModel: 'A "Pre-flight Check" for code. Every change is rigorously verified in an isolated environment before it can be trusted in the main trunk.',
    example: 'on: [push]\njobs:\n  build:\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm test',
    misconceptions: ['CI is just running tests', 'CI replaces code review', 'CI only runs on main'],
    simulationType: 'ci-integration'
  },
  {
    id: 'what-is-cd',
    slug: 'what-is-cd',
    title: 'What is CD',
    category: 'CI Fundamentals',
    description: 'Continuous Deployment (CD) automatically releases every change that passes the CI pipeline directly to production.',
    mentalModel: 'A "Self-Driving Delivery" system. Once code passes all quality gates, it moves to production without human intervention.',
    example: 'deploy:\n  needs: [test]\n  run: kubectl apply -f manifest.yaml',
    misconceptions: ['CD means "Deploy on Friday"', 'CD is too risky for enterprise'],
    simulationType: 'cd-deployment'
  },
  {
    id: 'version-control-trigger',
    slug: 'version-control-trigger',
    title: 'Version Control Trigger',
    category: 'CI Fundamentals',
    description: 'Event-driven mechanisms that initiate pipeline execution based on VCS events like push, PR, or tags.',
    mentalModel: 'The "Nerve System" of DevOps. An event in GitHub sends an electrical signal (Webhook) to your CI server to wake it up.',
    example: 'on:\n  push:\n    branches: [main]\n  pull_request:\n    types: [opened]',
    misconceptions: ['Triggers are always instant', 'Webhooks only work for Git'],
    simulationType: 'trigger-webhook'
  },
  {
    id: 'pipeline-overview',
    slug: 'pipeline-overview',
    title: 'Pipeline Overview',
    category: 'CI Fundamentals',
    description: 'The holistic path code takes from a developer workstation to a production environment.',
    mentalModel: 'A "Factory Assembly Line" where raw code is refined, tested, and packaged into a high-quality product.',
    example: 'stages: [build, test, deploy]',
    misconceptions: ['Pipelines must be linear', 'All pipelines take hours'],
    simulationType: 'pipeline-overview'
  },
  {
    id: 'stages-vs-jobs',
    slug: 'stages-vs-jobs',
    title: 'Stages vs Jobs',
    category: 'CI Fundamentals',
    description: 'Stages define sequential phases, while Jobs are units of work that can run in parallel within a stage.',
    mentalModel: 'Stages are "Floors" in a building. Jobs are "Rooms" on that floor. You must finish all rooms before taking the elevator up.',
    example: 'stage: test\njobs:\n  unit-test: { ... }\n  lint: { ... }',
    misconceptions: ['Stages and Jobs are the same', 'Jobs cannot talk to each other'],
    simulationType: 'stages-jobs'
  },
  {
    id: 'runners-agents',
    slug: 'runners-agents',
    title: 'Runners / Agents',
    category: 'CI Fundamentals',
    description: 'The compute resources (VMs or Containers) where the pipeline logic actually executes.',
    mentalModel: 'The "Temporary Laboratory." A clean room is created, the build is run, and the room is demolished immediately after.',
    example: 'runs-on: ubuntu-latest\ncontainer: node:20',
    misconceptions: ['Runners must be physical servers', 'Runners are always persistent'],
    simulationType: 'runners'
  },
  {
    id: 'build-step',
    slug: 'build-step',
    title: 'Automated Build Step',
    category: 'Build Systems',
    description: 'The critical phase where source code is compiled, dependencies are linked, and executable binary artifacts are generated for downstream verification.',
    mentalModel: 'The "Refinery." Raw, unrefined code enters the system and is high-pressure processed into a standardized, usable energy source (Artifact) that can power the rest of the pipeline.',
    example: 'build:\n  script:\n    - npm install\n    - npm run build\n  artifacts:\n    paths: [dist/]',
    misconceptions: ['Builds are only for compiled languages', 'Build steps are optional in modern web dev', 'Re-building every commit is a waste'],
    simulationType: 'build-step'
  },
  {
    id: 'dependency-installation',
    slug: 'dependency-installation',
    title: 'Dependency Installation',
    category: 'Build Systems',
    description: 'The automated process of resolving, fetching, and locally linking the external libraries and frameworks required for the application to compile and run.',
    mentalModel: 'The "Inventory Logistics." Before the assembly line can produce a single unit, the logistics system must verify the manifest (package.json) and ensure every specialized component is delivered to the workstation.',
    example: 'steps:\n  - run: npm ci # Immutable install\n  - run: pip install -r requirements.txt',
    misconceptions: ['Dependencies should be committed to Git', 'Installation is always deterministic', 'All dependencies are safe by default'],
    simulationType: 'dep-install'
  },
  {
    id: 'compilation-packaging',
    slug: 'compilation-packaging',
    title: 'Compilation & Packaging',
    category: 'Build Systems',
    description: 'The transformation of high-level source code into machine-executable formats (binaries, bytecode) and the subsequent bundling into standardized, deployable units.',
    mentalModel: 'The "Precision Assembly." Converting raw blueprints (Code) into specialized, high-performance engine parts (Compilation) and then sealing them into a labeled shipping container (Packaging) ready for global logistics.',
    example: 'steps:\n  - run: go build -o app main.go\n  - run: tar -czf release.tar.gz ./app',
    misconceptions: ['Packaging is the same as Compression', 'Compilation only applies to C++/Java', 'Modern web apps don\'t need packaging'],
    simulationType: 'compilation'
  },
  {
    id: 'automated-testing',
    slug: 'automated-testing',
    title: 'Automated Testing',
    category: 'Testing & Quality Gates',
    description: 'The execution of software tests via automation to validate behavior, ensure regressions are caught, and maintain a high standard of quality without manual intervention.',
    mentalModel: 'The "Robotic Inspector." A high-speed scanning system that checks every component of your application against a known-good spec, 100 times a day, with total precision.',
    example: 'test:\n  script:\n    - npm test\n    - npm run test:e2e\n  artifacts:\n    reports: [coverage/]',
    misconceptions: ['Tests replace all manual QA', '100% code coverage guarantees zero bugs', 'Writing tests slows down overall delivery'],
    simulationType: 'testing'
  },
  {
    id: 'unit-tests',
    slug: 'unit-tests',
    title: 'Unit Testing',
    category: 'Testing & Quality Gates',
    description: 'The practice of verifying the smallest testable parts of an application (functions, methods, classes) in total isolation from external dependencies.',
    mentalModel: 'The "Precision Caliper." Measuring every individual component against a sub-millimeter spec. If a single bolt (function) is out of tolerance, the entire engine (application) is prevented from assembly.',
    example: 'describe("Math.sqrt", () => {\n  it("verifies positive numbers", () => {\n    expect(Math.sqrt(4)).toBe(2);\n  });\n});',
    misconceptions: ['Unit tests catch network latency issues', 'Mocking dependencies is a "fake" test', 'High coverage means the app works correctly'],
    simulationType: 'unit-tests'
  },
  {
    id: 'integration-tests',
    slug: 'integration-tests',
    title: 'Integration Testing',
    category: 'Testing & Quality Gates',
    description: 'The phase where individual software modules are combined and tested as a group to verify functional, performance, and reliability requirements between integrated units.',
    mentalModel: 'The "Structural Load Test." While each steel beam (Unit) might be perfect, integration testing ensures that the connections between them can hold the weight of the entire skyscraper (System) without collapsing.',
    example: 'it("verifies user creation flow", async () => {\n  const res = await request(app).post("/users").send(userData);\n  expect(res.status).toBe(201);\n  expect(await db.findUser(userData.id)).toBeDefined();\n});',
    misconceptions: ['Integration tests are just slow unit tests', 'Mocks should be used for everything in integration', 'Success in dev environment guarantees success in CI'],
    simulationType: 'integration-tests'
  },
  {
    id: 'test-failures',
    slug: 'test-failures',
    title: 'Test Failures',
    category: 'Testing & Quality Gates',
    description: 'A signal that the current code changes have broken expected functionality.',
    mentalModel: 'The "Emergency Stop Cord." Anyone can pull it to stop the assembly line if a defect is found.',
    example: 'exit_code: 1 # Standard failure signal',
    misconceptions: ['Failures are "bad luck"', 'Ignore failures if they are flaky'],
    simulationType: 'test-failures'
  },
  {
    id: 'artifacts',
    slug: 'artifacts',
    title: 'Artifacts',
    category: 'Artifacts & Registries',
    description: 'The immutable output files generated by a build stage (binaries, images, metadata).',
    mentalModel: 'The "Finished Good." A sealed box that is ready to be sold or used.',
    example: 'artifacts:\n  paths: [dist/]',
    misconceptions: ['Artifacts are just logs', 'Artifacts change during deploy'],
    simulationType: 'artifacts'
  },
  {
    id: 'artifact-storage',
    slug: 'artifact-storage',
    title: 'Artifact Storage',
    category: 'Artifacts & Registries',
    description: 'Long-term persistence for build outputs to ensure they can be retrieved for deployment or debugging.',
    mentalModel: 'The "Warehouse." Every product is given a serial number and put on a shelf for later retrieval.',
    example: 'uses: actions/upload-artifact@v4',
    misconceptions: ['Storage is infinite', 'Artifacts are kept forever'],
    simulationType: 'artifact-storage'
  },
  {
    id: 'docker-image-build',
    slug: 'docker-image-build',
    title: 'Docker Image Build',
    category: 'Artifacts & Registries',
    description: 'Packaging an application and its entire environment into a lightweight, portable container image.',
    mentalModel: 'The "Shipping Container." It contains the engine, the fuel, and the cargo—everything needed to run anywhere.',
    example: 'run: docker build -t app:v1 .',
    misconceptions: ['Docker is only for cloud', 'Images are just virtual machines'],
    simulationType: 'docker-build'
  },
  {
    id: 'image-registry',
    slug: 'image-registry',
    title: 'Image Registry',
    category: 'Artifacts & Registries',
    description: 'A centralized system for sharing and versioning container images (e.g., Docker Hub, ECR).',
    mentalModel: 'The "App Store" for your company\'s services.',
    example: 'run: docker push registry.io/app:v1',
    misconceptions: ['Registries are only for production', 'Public registries are always safe'],
    simulationType: 'image-registry'
  },
  {
    id: 'environment-promotion',
    slug: 'environment-promotion',
    title: 'Environment Promotion',
    category: 'Deployment Strategies',
    description: 'The process of moving a verified artifact from lower environments (Dev/QA) to higher ones (Prod).',
    mentalModel: 'The "Staircase." You must prove stability on step 1 before you are allowed to step onto step 2.',
    example: 'if: github.ref == "refs/tags/*"',
    misconceptions: ['Every environment is unique', 'Promotion is manual only'],
    simulationType: 'env-promotion'
  },
  {
    id: 'deployment-pipelines',
    slug: 'deployment-pipelines',
    title: 'Deployment Pipelines',
    category: 'Deployment Strategies',
    description: 'A subset of the CI/CD pipeline focused specifically on delivery and release mechanics.',
    mentalModel: 'The "Delivery Truck Route." Optimized for speed and safety to reach the final destination.',
    example: 'deploy-prod:\n  stage: deploy',
    misconceptions: ['Deployment is just copying files', 'Downtime is unavoidable'],
    simulationType: 'deploy-pipelines'
  },
  {
    id: 'blue-green-deployment',
    slug: 'blue-green-deployment',
    title: 'Blue-Green Deployment',
    category: 'Deployment Strategies',
    description: 'A release strategy that uses two identical environments to ensure zero-downtime updates.',
    mentalModel: 'The "Parallel Stage." Pull the curtain to swap audiences from the old stage to the new one instantly.',
    example: 'target: green-env',
    misconceptions: ['It doubles infrastructure cost permanently', 'Rollback is always instant'],
    simulationType: 'blue-green'
  },
  {
    id: 'canary-deployment',
    slug: 'canary-deployment',
    title: 'Canary Deployment',
    category: 'Deployment Strategies',
    description: 'Gradually rolling out a change to a small subset of users before scaling to the entire population.',
    mentalModel: 'The "Mine Shaft Bird." Send a few users in first; if they stay happy, let everyone else in.',
    example: 'traffic: 5%',
    misconceptions: ['Canary is for testing bugs', 'Canary replaces staging'],
    simulationType: 'canary'
  },
  {
    id: 'rolling-deployment',
    slug: 'rolling-deployment',
    title: 'Rolling Deployment',
    category: 'Deployment Strategies',
    description: 'Sequentially updating instances of an application until all are running the new version.',
    mentalModel: 'The "Relay Race." One runner finishes (instance updates) before the next one starts, keeping the race going.',
    example: 'maxUnavailable: 1',
    misconceptions: ['Rolling is always safe', 'It handles breaking DB changes'],
    simulationType: 'rolling-deploy'
  },
  {
    id: 'feature-flags',
    slug: 'feature-flags',
    title: 'Feature Flags',
    category: 'Deployment Strategies',
    description: 'Decoupling code deployment from feature release by using conditional toggles.',
    mentalModel: 'The "Light Switch." You can install the bulb (code) today, but turn it on next week when ready.',
    example: 'if (flags.isEnabled("new-ui"))',
    misconceptions: ['Feature flags are only for UI', 'Flags should live forever'],
    simulationType: 'feature-flags'
  },
  {
    id: 'pipeline-failures',
    slug: 'pipeline-failures',
    title: 'Pipeline Failures',
    category: 'Pipeline Failures',
    description: 'Handling errors gracefully when a stage or job does not meet the success criteria.',
    mentalModel: 'The "Safety Fuse." It blows to protect the house (Production) when there is a surge (Bug).',
    example: 'allow_failure: true',
    misconceptions: ['A failed pipeline is a human failure', 'All failures need a rewrite'],
    simulationType: 'pipeline-failures'
  },
  {
    id: 'retries-timeouts',
    slug: 'retries-timeouts',
    title: 'Retries & Timeouts',
    category: 'Pipeline Failures',
    description: 'Automated rules to handle flaky tests or hanging processes.',
    mentalModel: 'The "Patience Limit." Trying again 3 times, then giving up to avoid wasting energy.',
    example: 'retry: 2\ntimeout: 10m',
    misconceptions: ['Infinite retries are safe', 'Short timeouts are always better'],
    simulationType: 'retries-timeouts'
  },
  {
    id: 'rollback-strategies',
    slug: 'rollback-strategies',
    title: 'Rollback Strategies',
    category: 'Pipeline Failures',
    description: 'Automated or manual procedures to return a service to its last-known-good state.',
    mentalModel: 'The "Undo Button." Going back in time to when things actually worked.',
    example: 'on_failure: rollback',
    misconceptions: ['Rollbacks fix the bug', 'Rollbacks are always automatic'],
    simulationType: 'rollback'
  },
  {
    id: 'manual-approval-gates',
    slug: 'manual-approval-gates',
    title: 'Manual Approval Gates',
    category: 'Pipeline Failures',
    description: 'Intentional pauses in a pipeline that require human verification before proceeding.',
    mentalModel: 'The "Security Guard." He checks your ID before letting you into the high-security vault.',
    example: 'when: manual',
    misconceptions: ['Manual gates kill agility', 'Approvals are for managers only'],
    simulationType: 'manual-approval'
  },
  {
    id: 'environment-variables-secrets',
    slug: 'environment-variables-secrets',
    title: 'Env Variables & Secrets',
    category: 'Advanced DevOps',
    description: 'Securing sensitive data like API keys and database credentials outside of the source code.',
    mentalModel: 'The "Key Cabinet." The recipe (Code) is public, but the secret sauce (Keys) is kept in a locked drawer.',
    example: 'API_KEY: ${{ secrets.PROD_KEY }}',
    misconceptions: ['Secrets in Git are fine if encrypted', 'Env vars are only for Prod'],
    simulationType: 'secrets'
  },
  {
    id: 'cicd-anti-patterns',
    slug: 'cicd-anti-patterns',
    title: 'CI/CD Anti-Patterns',
    category: 'Advanced DevOps',
    description: 'Common but suboptimal practices that lead to pipeline fragility and technical debt.',
    mentalModel: 'The "Wrong Way Sign." It looks like a shortcut, but it leads to a dead end.',
    example: 'anti-pattern: "manual-steps-in-ci"',
    misconceptions: ['Anti-patterns are always obvious', 'Tools prevent anti-patterns'],
    simulationType: 'anti-patterns'
  }
]

export const conceptCategories = [
  'CI Fundamentals',
  'Build Systems',
  'Testing & Quality Gates',
  'Artifacts & Registries',
  'Deployment Strategies',
  'Pipeline Failures',
  'Advanced DevOps'
]