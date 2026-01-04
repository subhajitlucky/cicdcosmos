import { create } from 'zustand'
import type { PipelineRun, LogEntry, Environment, PipelineStage } from '../types/pipeline'

const createDefaultStages = (): PipelineStage[] => [
  {
    id: '1',
    name: 'Build',
    status: 'pending',
    jobs: [
      {
        id: '1-1',
        name: 'Install Dependencies',
        status: 'pending',
        logs: []
      },
      {
        id: '1-2',
        name: 'Compile',
        status: 'pending',
        logs: []
      }
    ]
  },
  {
    id: '2',
    name: 'Test',
    status: 'pending',
    jobs: [
      {
        id: '2-1',
        name: 'Unit Tests',
        status: 'pending',
        logs: []
      },
      {
        id: '2-2',
        name: 'Integration Tests',
        status: 'pending',
        logs: []
      }
    ]
  },
  {
    id: '3',
    name: 'Manual Approval',
    status: 'pending',
    jobs: [
      {
        id: '3-1',
        name: 'Human Review',
        status: 'waiting',
        logs: []
      }
    ]
  },
  {
    id: '4',
    name: 'Deploy Staging',
    status: 'pending',
    jobs: [
      {
        id: '4-1',
        name: 'Deploy to Staging',
        status: 'pending',
        logs: []
      }
    ]
  },
  {
    id: '5',
    name: 'Deploy Production',
    status: 'pending',
    jobs: [
      {
        id: '5-1',
        name: 'Deploy to Production',
        status: 'pending',
        logs: []
      }
    ]
  }
]

interface PipelineStore {
  currentRun: PipelineRun | null
  isRunning: boolean
  isPaused: boolean
  isManualStepMode: boolean
  logs: LogEntry[]
  selectedStage: string | null
  
  triggerPipeline: (commitMessage: string, manualMode?: boolean) => void
  pausePipeline: () => void
  resumePipeline: () => void
  executeNextStep: () => void
  approveManualStep: () => void
  rollbackDeployment: () => void
  resetPipeline: () => void
  setLogs: (logs: LogEntry[]) => void
  selectStage: (stageId: string) => void
  simulateFailure: (stageIndex: number) => void
}

export const usePipelineStore = create<PipelineStore>((set, get) => ({
  currentRun: null,
  isRunning: false,
  isPaused: false,
  isManualStepMode: false,
  logs: [],
  selectedStage: null,

  triggerPipeline: (commitMessage: string, manualMode = false) => {
    const newRun: PipelineRun = {
      id: Date.now().toString(),
      commitHash: Math.random().toString(16).substr(2, 7),
      branch: 'main',
      author: 'developer',
      message: commitMessage,
      status: 'running',
      stages: createDefaultStages(),
      artifacts: [],
      environment: undefined,
      createdAt: new Date(),
      manualApprovalRequired: true,
      isPaused: false,
      currentStageIndex: 0
    }
    set({ 
      currentRun: newRun, 
      isRunning: true, 
      isPaused: manualMode, 
      isManualStepMode: manualMode,
      logs: [] 
    })
    
    if (!manualMode) {
      executePipeline()
    } else {
      usePipelineStore.setState({ 
        logs: [{
          id: 'manual-init',
          timestamp: new Date(),
          level: 'info',
          message: 'Manual Step Mode initialized. Click "Next Step" to advance.'
        }]
      })
    }
  },

  executeNextStep: async () => {
    const state = get()
    if (!state.currentRun || !state.isRunning) return

    // Finding current stage/job to execute
    const stages = [...state.currentRun.stages]
    const targetStage = stages.find(s => s.status === 'pending' || s.status === 'running')
    
    if (!targetStage) {
      set({ isRunning: false, currentRun: { ...state.currentRun, status: 'success' } })
      return
    }

    if (targetStage.status === 'pending') {
      targetStage.status = 'running'
      targetStage.startedAt = new Date()
      set({ currentRun: { ...state.currentRun, stages } })
      return
    }

    const targetJob = targetStage.jobs.find(j => j.status === 'pending' || j.status === 'running')
    if (targetJob) {
      if (targetJob.status === 'pending') {
        targetJob.status = 'running'
        targetJob.startedAt = new Date()
        set({ currentRun: { ...state.currentRun, stages } })
        await simulateJobExecution(targetJob.id, targetJob.name)
        targetJob.status = 'success'
        targetJob.completedAt = new Date()
        set({ currentRun: { ...state.currentRun, stages } })
      }
    } else {
      targetStage.status = 'success'
      targetStage.completedAt = new Date()
      set({ currentRun: { ...state.currentRun, stages } })
    }
  },


  pausePipeline: () => {
    set({ isPaused: true })
    const { currentRun } = get()
    if (currentRun) {
      set({
        currentRun: { ...currentRun, isPaused: true }
      })
    }
  },

  resumePipeline: () => {
    set({ isPaused: false })
    const { currentRun } = get()
    if (currentRun) {
      set({
        currentRun: { ...currentRun, isPaused: false }
      })
      executePipeline()
    }
  },

  approveManualStep: () => {
    const { currentRun } = get()
    if (!currentRun) return

    const stages = [...currentRun.stages]
    const approvalStage = stages.find(s => s.name === 'Manual Approval')
    if (approvalStage) {
      approvalStage.status = 'success'
      approvalStage.completedAt = new Date()
      approvalStage.jobs[0].status = 'success'
      
      set({
        currentRun: { ...currentRun, stages, isPaused: false },
        isPaused: false
      })
      executePipeline()
    }
  },

  rollbackDeployment: () => {
    const { currentRun } = get()
    if (!currentRun) return

    const stages = [...currentRun.stages]
    stages.forEach(s => {
      if (s.name.includes('Deploy')) {
        s.status = 'failed'
      }
    })

    set({
      currentRun: { ...currentRun, stages, status: 'failed', completedAt: new Date() },
      isRunning: false,
      isPaused: false
    })
  },

  resetPipeline: () => {
    set({
      currentRun: null,
      isRunning: false,
      isPaused: false,
      logs: [],
      selectedStage: null
    })
  },

  setLogs: (logs) => set({ logs }),

  selectStage: (stageId) => set({ selectedStage: stageId }),

  simulateFailure: (stageIndex) => {
    const { currentRun } = get()
    if (!currentRun) return

    const stages = [...currentRun.stages]
    stages[stageIndex].status = 'failed'
    stages[stageIndex].jobs.forEach(job => job.status = 'failed')

    set({
      currentRun: { ...currentRun, stages, status: 'failed', completedAt: new Date() },
      isRunning: false,
      isPaused: false
    })
  }
}))

async function executePipeline() {
  const { currentRun, isPaused } = usePipelineStore.getState()

  if (!currentRun || isPaused) return

  for (let i = 0; i < currentRun.stages.length; i++) {
    if (usePipelineStore.getState().isPaused) break

    const stages = [...usePipelineStore.getState().currentRun!.stages]
    const stage = stages[i]
    stage.status = 'running'
    stage.startedAt = new Date()

    usePipelineStore.setState({
      currentRun: { ...usePipelineStore.getState().currentRun!, stages }
    })

    for (const job of stage.jobs) {
      if (usePipelineStore.getState().isPaused) break

      job.status = 'running'
      job.startedAt = new Date()

      await simulateJobExecution(job.id, job.name)

      if (usePipelineStore.getState().isPaused) break

      job.status = 'success'
      job.completedAt = new Date()
    }

    if (!usePipelineStore.getState().isPaused) {
      stage.status = 'success'
      stage.completedAt = new Date()

      if (stage.name === 'Manual Approval') {
        usePipelineStore.setState({ isPaused: true, currentRun: { ...usePipelineStore.getState().currentRun!, stages, isPaused: true } })
        break
      }

      if (stage.name.includes('Deploy')) {
        const env: Environment = {
          id: stage.id,
          name: stage.name.replace('Deploy ', ''),
          status: 'deployed',
          version: currentRun.commitHash,
          deploymentStrategy: 'rolling'
        }
        usePipelineStore.setState({
          currentRun: { ...usePipelineStore.getState().currentRun!, stages, environment: env }
        })
      } else {
        usePipelineStore.setState({
          currentRun: { ...usePipelineStore.getState().currentRun!, stages }
        })
      }
    }
  }

  if (!usePipelineStore.getState().isPaused) {
    usePipelineStore.setState({
      currentRun: { ...usePipelineStore.getState().currentRun!, status: 'success', completedAt: new Date() },
      isRunning: false
    })
  }
}

async function simulateJobExecution(jobId: string, jobName: string) {
  const steps = getJobSteps(jobName)
  const logs: LogEntry[] = []

  for (const step of steps) {
    await sleep(200 + Math.random() * 400)
    logs.push({
      id: `${jobId}-${Date.now()}`,
      timestamp: new Date(),
      level: 'info',
      message: step
    })
    usePipelineStore.setState({
      logs: [...usePipelineStore.getState().logs, ...logs]
    })
  }

  if (Math.random() > 0.9 && !jobName.includes('Review')) {
    logs.push({
      id: `${jobId}-error-${Date.now()}`,
      timestamp: new Date(),
      level: 'error',
      message: `Error: ${jobName} failed - connection timeout`
    })
    usePipelineStore.setState({
      logs: [...usePipelineStore.getState().logs, logs[logs.length - 1]]
    })
  } else {
    logs.push({
      id: `${jobId}-success-${Date.now()}`,
      timestamp: new Date(),
      level: 'success',
      message: `✓ ${jobName} completed successfully`
    })
    usePipelineStore.setState({
      logs: [...usePipelineStore.getState().logs, logs[logs.length - 1]]
    })
  }
}

function getJobSteps(jobName: string): string[] {
  const stepMap: Record<string, string[]> = {
    'Install Dependencies': [
      'Reading package.json...',
      'Downloading dependencies...',
      'Installing packages (node_modules)...',
      'Verifying package integrity...'
    ],
    'Compile': [
      'Starting compilation...',
      'Compiling TypeScript sources...',
      'Bundling with webpack...',
      'Optimizing build output...'
    ],
    'Unit Tests': [
      'Running test suite...',
      'Found 42 test files',
      'Running tests in parallel...',
      'Generating coverage report...'
    ],
    'Integration Tests': [
      'Starting test database...',
      'Running integration tests...',
      'Testing API endpoints...',
      'Verifying data consistency...'
    ],
    'Human Review': [
      'Waiting for manual approval...',
      'Please review the changes above',
      'Approve to continue deployment'
    ],
    'Deploy to Staging': [
      'Building deployment artifact...',
      'Pushing to staging registry...',
      'Updating staging environment...',
      'Health check passed'
    ],
    'Deploy to Production': [
      'Validating production deployment...',
      'Applying configuration changes...',
      'Shifting traffic gradually...',
      'Deployment complete'
    ]
  }
  return stepMap[jobName] || ['Executing...']
}

function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}
