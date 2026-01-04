export type StageStatus = 'pending' | 'running' | 'success' | 'failed' | 'skipped' | 'waiting'

export interface PipelineStage {
  id: string
  name: string
  status: StageStatus
  jobs: Job[]
  startedAt?: Date
  completedAt?: Date
}

export interface Job {
  id: string
  name: string
  status: StageStatus
  command?: string
  logs: LogEntry[]
  startedAt?: Date
  completedAt?: Date
  artifacts?: Artifact[]
}

export interface LogEntry {
  id: string
  timestamp: Date
  level: 'info' | 'warning' | 'error' | 'success'
  message: string
}

export interface Artifact {
  id: string
  name: string
  type: 'docker-image' | 'build-artifact' | 'test-report' | 'deployment-manifest'
  size: string
  url?: string
}

export interface Environment {
  id: string
  name: string
  status: 'idle' | 'deploying' | 'deployed' | 'failed' | 'rolling-back'
  version: string
  deploymentStrategy: 'blue-green' | 'canary' | 'rolling'
}

export interface PipelineRun {
  id: string
  commitHash: string
  branch: string
  author: string
  message: string
  status: 'running' | 'success' | 'failed' | 'cancelled'
  stages: PipelineStage[]
  artifacts: Artifact[]
  environment?: Environment
  createdAt: Date
  completedAt?: Date
  manualApprovalRequired: boolean
  isPaused: boolean
  currentStageIndex: number
}

export interface Concept {
  id: string
  title: string
  slug: string
  category: string
  description: string
  mentalModel: string
  example: string
  misconceptions: string[]
  simulationType?: 
    | 'ci-integration' 
    | 'cd-deployment' 
    | 'trigger-webhook' 
    | 'pipeline-overview' 
    | 'stages-jobs' 
    | 'runners' 
    | 'build-step' 
    | 'dep-install' 
    | 'compilation' 
    | 'testing' 
    | 'unit-tests' 
    | 'integration-tests' 
    | 'test-failures' 
    | 'artifacts' 
    | 'artifact-storage' 
    | 'docker-build' 
    | 'image-registry' 
    | 'env-promotion' 
    | 'deploy-pipelines' 
    | 'blue-green' 
    | 'canary' 
    | 'rolling-deploy' 
    | 'feature-flags' 
    | 'pipeline-failures' 
    | 'retries-timeouts' 
    | 'rollback' 
    | 'manual-approval' 
    | 'secrets' 
    | 'anti-patterns' 
    | 'caching'
}
