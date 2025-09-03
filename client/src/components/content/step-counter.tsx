import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import { workflowSteps, type WorkflowStep } from '@/data/knowledge-base-data';

interface StepCounterProps {
  showSteps?: boolean;
}

export function StepCounter({ showSteps = true }: StepCounterProps) {
  if (!showSteps) return null;

  const completedSteps = workflowSteps.filter(step => step.status === 'completed').length;
  const totalSteps = workflowSteps.length;
  const progressPercentage = (completedSteps / totalSteps) * 100;

  const getStepBadgeVariant = (status: WorkflowStep['status']) => {
    switch (status) {
      case 'completed':
        return 'default';
      case 'in-progress':
        return 'secondary';
      case 'pending':
        return 'outline';
    }
  };

  const getStepBadgeText = (status: WorkflowStep['status']) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      case 'pending':
        return 'Pending';
    }
  };

  return (
    <div className="mb-8">
      <div className="flex items-center mb-6">
        <div className="flex-1 bg-muted h-2 rounded-full overflow-hidden">
          <div 
            className="bg-primary h-full transition-all duration-300" 
            style={{ width: `${progressPercentage}%` }}
            data-testid="progress-bar"
          />
        </div>
        <span className="ml-3 text-sm text-muted-foreground" data-testid="progress-text">
          {completedSteps} of {totalSteps} steps completed
        </span>
      </div>
      
      <div className="step-counter space-y-4">
        {workflowSteps.map((step, index) => (
          <div 
            key={step.id} 
            className="step-item flex items-start space-x-4 p-4 bg-card border border-border rounded-lg"
            data-testid={`step-item-${step.id}`}
          >
            <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
              {index + 1}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-2" data-testid={`step-title-${step.id}`}>
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-3" data-testid={`step-description-${step.id}`}>
                {step.description}
              </p>
              <div className="flex items-center space-x-2">
                <Badge 
                  variant={getStepBadgeVariant(step.status)}
                  className={step.status === 'completed' ? 'bg-accent text-accent-foreground' : ''}
                  data-testid={`step-status-${step.id}`}
                >
                  {getStepBadgeText(step.status)}
                </Badge>
                <span className="text-xs text-muted-foreground" data-testid={`step-duration-${step.id}`}>
                  {step.duration}
                </span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="flex-shrink-0 p-2 hover:bg-muted"
              data-testid={`button-expand-step-${step.id}`}
            >
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
