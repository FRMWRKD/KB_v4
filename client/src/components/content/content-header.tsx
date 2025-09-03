import { Badge } from '@/components/ui/badge';
import type { KnowledgeBaseItem } from '@/data/knowledge-base-data';

interface ContentHeaderProps {
  item: KnowledgeBaseItem;
}

export function ContentHeader({ item }: ContentHeaderProps) {
  return (
    <header className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <h1 className="text-3xl font-bold text-foreground" data-testid="content-title">
            {item.title}
          </h1>
          <Badge 
            variant={item.type === 'Workflow' ? 'default' : 'secondary'}
            className={item.type === 'Workflow' ? 'bg-accent text-accent-foreground' : ''}
            data-testid="content-type-badge"
          >
            {item.type}
          </Badge>
        </div>
        <div className="text-sm text-muted-foreground" data-testid="content-last-updated">
          Last updated: <span>{item.lastUpdated}</span>
        </div>
      </div>
      <p className="text-lg text-muted-foreground leading-relaxed" data-testid="content-description">
        {item.description}
      </p>
    </header>
  );
}
