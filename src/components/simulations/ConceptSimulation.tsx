import { CIIntegrationSimulation } from './CIIntegrationSimulation'
import { CDDeploymentSimulation } from './CDDeploymentSimulation'
import { WebhookTriggerSimulation } from './WebhookTriggerSimulation'
import { PipelineOverviewSimulation } from './PipelineOverviewSimulation'
import { StagesVsJobsSimulation } from './StagesVsJobsSimulation'
import { RunnersSimulation } from './RunnersSimulation'
import { BuildStepSimulation } from './BuildStepSimulation'
import { TestingSimulation } from './TestingSimulation'
import { BlueGreenDeploymentSimulation } from './BlueGreenDeploymentSimulation'
import { RollbackSimulation } from './RollbackSimulation'
import { CachingSimulation } from './CachingSimulation'
import { CompilationSimulation } from './CompilationSimulation'

// New Simulations (To be implemented)
import { DepInstallSimulation } from './DepInstallSimulation'
import { UnitTestsSimulation } from './UnitTestsSimulation'
import { IntegrationTestsSimulation } from './IntegrationTestsSimulation'
import { TestFailuresSimulation } from './TestFailuresSimulation'
import { ArtifactStorageSimulation } from './ArtifactStorageSimulation'
import { DockerBuildSimulation } from './DockerBuildSimulation'
import { ImageRegistrySimulation } from './ImageRegistrySimulation'
import { EnvPromotionSimulation } from './EnvPromotionSimulation'
import { DeployPipelinesSimulation } from './DeployPipelinesSimulation'
import { CanarySimulation } from './CanarySimulation'
import { RollingDeploySimulation } from './RollingDeploySimulation'
import { FeatureFlagsSimulation } from './FeatureFlagsSimulation'
import { PipelineFailuresSimulation } from './PipelineFailuresSimulation'
import { RetriesTimeoutsSimulation } from './RetriesTimeoutsSimulation'
import { ManualApprovalSimulation } from './ManualApprovalSimulation'
import { SecretsSimulation } from './SecretsSimulation'
import { AntiPatternsSimulation } from './AntiPatternsSimulation'

import type { Concept } from '../../types/pipeline'

const simulations = {
  'ci-integration': CIIntegrationSimulation,
  'cd-deployment': CDDeploymentSimulation,
  'trigger-webhook': WebhookTriggerSimulation,
  'pipeline-overview': PipelineOverviewSimulation,
  'stages-jobs': StagesVsJobsSimulation,
  'runners': RunnersSimulation,
  'build-step': BuildStepSimulation,
  'dep-install': DepInstallSimulation,
  'compilation': CompilationSimulation,
  'testing': TestingSimulation,
  'unit-tests': UnitTestsSimulation,
  'integration-tests': IntegrationTestsSimulation,
  'test-failures': TestFailuresSimulation,
  'artifacts': BuildStepSimulation,
  'artifact-storage': ArtifactStorageSimulation,
  'docker-build': DockerBuildSimulation,
  'image-registry': ImageRegistrySimulation,
  'env-promotion': EnvPromotionSimulation,
  'deploy-pipelines': DeployPipelinesSimulation,
  'blue-green': BlueGreenDeploymentSimulation,
  'canary': CanarySimulation,
  'rolling-deploy': RollingDeploySimulation,
  'feature-flags': FeatureFlagsSimulation,
  'pipeline-failures': PipelineFailuresSimulation,
  'retries-timeouts': RetriesTimeoutsSimulation,
  'rollback': RollbackSimulation,
  'manual-approval': ManualApprovalSimulation,
  'secrets': SecretsSimulation,
  'anti-patterns': AntiPatternsSimulation,
  'caching': CachingSimulation
}

interface ConceptSimulationProps {
  concept: Concept
}

export function ConceptSimulation({ concept }: ConceptSimulationProps) {
  if (!concept.simulationType) {
    return null
  }

  const SimulationComponent = simulations[concept.simulationType as keyof typeof simulations]

  if (!SimulationComponent) {
    return (
      <div className="simulation-stage rounded-2xl p-8 text-center border-2 border-dashed border-border/50">
        <p className="text-muted-foreground mono text-[10px] uppercase tracking-widest">
          Engine.Error: Simulation_Module_Not_Mapped ({concept.simulationType})
        </p>
      </div>
    )
  }

  return <SimulationComponent />
}