import { workflowSteps, type WorkflowStep } from '@/data/knowledge-base-data';

interface StepCounterProps {
  showSteps?: boolean;
}

export function StepCounter({ showSteps = true }: StepCounterProps) {
  if (!showSteps) return null;

  const completedSteps = workflowSteps.filter(step => step.status === 'completed').length;
  const totalSteps = workflowSteps.length;
  const progressPercentage = (completedSteps / totalSteps) * 100;

  const getStepStatusColor = (status: WorkflowStep['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500 text-white';
      case 'in-progress':
        return 'bg-blue-500 text-white';
      case 'pending':
        return 'bg-gray-200 text-gray-600';
    }
  };

  return (
    <div className="mb-8">
      <div className="flex items-center mb-8">
        <div className="flex-1 bg-gray-200 h-1 rounded-full overflow-hidden">
          <div 
            className="bg-blue-500 h-full transition-all duration-300" 
            style={{ width: `${progressPercentage}%` }}
            data-testid="progress-bar"
          />
        </div>
        <span className="ml-4 text-sm text-gray-600" data-testid="progress-text">
          {completedSteps} of {totalSteps} completed
        </span>
      </div>
      
      <div className="step-counter space-y-6">
        {workflowSteps.map((step, index) => (
          <div 
            key={step.id} 
            className="step-item flex items-start space-x-4"
            data-testid={`step-item-${step.id}`}
          >
            <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium ${getStepStatusColor(step.status)}`}>
              {index + 1}
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-900 mb-1" data-testid={`step-title-${step.id}`}>
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm mb-2" data-testid={`step-description-${step.id}`}>
                {step.description}
              </p>
              <span className="text-xs text-gray-500" data-testid={`step-duration-${step.id}`}>
                {step.duration}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
