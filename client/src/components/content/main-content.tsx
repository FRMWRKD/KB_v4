import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Lightbulb, Check, Square, ChevronDown } from 'lucide-react';
import { ContentHeader } from './content-header';
import { StepCounter } from './step-counter';
import { RelatedArticles } from './related-articles';
import type { KnowledgeBaseItem } from '@/data/knowledge-base-data';

interface MainContentProps {
  item: KnowledgeBaseItem | null;
  relatedArticles: KnowledgeBaseItem[];
}

export function MainContent({ item, relatedArticles }: MainContentProps) {
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());

  if (!item) {
    return (
      <main className="flex-1 max-w-none">
        <div className="max-w-4xl mx-auto p-8">
          <div className="text-center py-16">
            <h1 className="text-3xl font-bold text-foreground mb-4">Welcome to ProductionDocs</h1>
            <p className="text-lg text-muted-foreground">
              Select an item from the sidebar to view its content.
            </p>
          </div>
        </div>
      </main>
    );
  }

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => {
      const newSet = new Set(prev);
      if (newSet.has(tag)) {
        newSet.delete(tag);
      } else {
        newSet.add(tag);
      }
      return newSet;
    });
  };

  const isWorkflow = item.type === 'Workflow';

  return (
    <main className="flex-1 max-w-none">
      <div className="max-w-4xl mx-auto p-6 lg:p-8">
        <ContentHeader item={item} />

        {/* Step Counter for workflow content */}
        {isWorkflow && <StepCounter showSteps={true} />}

        {/* Main Article Content */}
        <article className="prose prose-gray max-w-none mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Detailed Setup Instructions</h2>
          
          <div className="bg-muted p-6 rounded-lg border-l-4 border-primary mb-6">
            <div className="flex items-start space-x-3">
              <Lightbulb className="text-primary mt-1 h-5 w-5" />
              <div>
                <h4 className="font-semibold text-foreground mb-2">Pro Tip</h4>
                <p className="text-muted-foreground text-sm">
                  Always arrive 30 minutes early to complete setup and testing before guests arrive. 
                  This prevents technical delays and maintains professionalism.
                </p>
              </div>
            </div>
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-3">Camera Setup Checklist</h3>
          <ul className="space-y-2 mb-6">
            <li className="flex items-center space-x-2">
              <Check className="text-accent h-4 w-4" />
              <span className="text-muted-foreground">Mount camera on sturdy tripod</span>
            </li>
            <li className="flex items-center space-x-2">
              <Check className="text-accent h-4 w-4" />
              <span className="text-muted-foreground">Set camera to manual focus</span>
            </li>
            <li className="flex items-center space-x-2">
              <Check className="text-accent h-4 w-4" />
              <span className="text-muted-foreground">Configure frame rate to 24fps</span>
            </li>
            <li className="flex items-center space-x-2">
              <Square className="text-muted-foreground h-4 w-4" />
              <span className="text-muted-foreground">Test recording quality</span>
            </li>
          </ul>

          <div className="bg-card border border-border rounded-lg p-6 mb-6">
            <h4 className="font-semibold text-foreground mb-3">Equipment List</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h5 className="font-medium text-foreground">Video Equipment</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Sony A7S III Camera</li>
                  <li>• Manfrotto Tripod</li>
                  <li>• 50mm f/1.4 Lens</li>
                  <li>• 64GB SD Card</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h5 className="font-medium text-foreground">Audio Equipment</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Rode Wireless GO II</li>
                  <li>• Audio Interface</li>
                  <li>• Backup Recorder</li>
                  <li>• Monitoring Headphones</li>
                </ul>
              </div>
            </div>
          </div>
        </article>

        {/* Tags and Footer */}
        <footer className="border-t border-border pt-8">
          {/* Tags Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant={selectedTags.has(tag) ? 'default' : 'secondary'}
                  className={`cursor-pointer transition-colors ${
                    selectedTags.has(tag) 
                      ? 'bg-primary text-primary-foreground hover:bg-primary/80' 
                      : 'hover:bg-secondary/80'
                  }`}
                  onClick={() => toggleTag(tag)}
                  data-testid={`tag-${tag}`}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Frequently Asked Questions</h3>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="early-guest" className="bg-card border border-border rounded-lg">
                <AccordionTrigger className="px-4 py-4 hover:bg-muted text-left">
                  <span className="font-medium text-foreground">What if the guest arrives early during setup?</span>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 text-muted-foreground text-sm">
                  Welcome them and offer refreshments while explaining that you're doing final technical checks. 
                  Most guests appreciate seeing the professional setup process.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="equipment-failure" className="bg-card border border-border rounded-lg">
                <AccordionTrigger className="px-4 py-4 hover:bg-muted text-left">
                  <span className="font-medium text-foreground">How do I handle equipment failures during setup?</span>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 text-muted-foreground text-sm">
                  Always have backup equipment ready and test all systems before the guest arrives. 
                  If issues occur, remain calm and professional while troubleshooting.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <RelatedArticles articles={relatedArticles} />
        </footer>
      </div>
    </main>
  );
}
