import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle } from 'lucide-react';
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

        {/* Embedded Content */}
        {isWorkflow && (
          <div className="mb-8">
            <div style={{
              position: 'relative',
              height: 0,
              width: '100%',
              overflow: 'hidden',
              zIndex: 99999,
              boxSizing: 'border-box',
              paddingBottom: 'calc(55.07921715% + 32px)'
            }}>
              <iframe 
                src="https://www.guidejar.com/embed/eaed76a1-9526-43a1-8769-b139e73419a1?type=1&controls=on" 
                width="100%" 
                height="100%" 
                style={{position: 'absolute', inset: 0}} 
                allowFullScreen 
                frameBorder="0"
              />
            </div>
          </div>
        )}

        {/* Main Article Content */}
        <article className="prose max-w-none mb-12">
          <h2 className="text-xl font-medium text-gray-900 mb-6">Detailed Setup Instructions</h2>
          
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
            <h4 className="font-medium text-gray-900 mb-2">Before you begin</h4>
            <p className="text-gray-700 text-sm">
              Always arrive 30 minutes early to complete setup and testing before guests arrive. 
              This prevents technical delays and maintains professionalism.
            </p>
          </div>

          <h3 className="text-lg font-medium text-gray-900 mb-4">Camera Setup Checklist</h3>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center space-x-3">
              <CheckCircle className="text-green-500 h-5 w-5" />
              <span className="text-gray-700">Mount camera on sturdy tripod</span>
            </li>
            <li className="flex items-center space-x-3">
              <CheckCircle className="text-green-500 h-5 w-5" />
              <span className="text-gray-700">Set camera to manual focus</span>
            </li>
            <li className="flex items-center space-x-3">
              <CheckCircle className="text-green-500 h-5 w-5" />
              <span className="text-gray-700">Configure frame rate to 24fps</span>
            </li>
            <li className="flex items-center space-x-3">
              <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
              <span className="text-gray-700">Test recording quality</span>
            </li>
          </ul>

          <div className="border border-gray-200 rounded-lg p-6 mb-8">
            <h4 className="font-medium text-gray-900 mb-4">Equipment List</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Video Equipment</h5>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Sony A7S III Camera</li>
                  <li>• Manfrotto Tripod</li>
                  <li>• 50mm f/1.4 Lens</li>
                  <li>• 64GB SD Card</li>
                </ul>
              </div>
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Audio Equipment</h5>
                <ul className="text-sm text-gray-600 space-y-1">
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
        <footer className="border-t border-gray-200 pt-8">
          {/* Tags Section */}
          <div className="mb-8">
            <h3 className="text-base font-medium text-gray-900 mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded cursor-pointer hover:bg-gray-200 transition-colors"
                  onClick={() => toggleTag(tag)}
                  data-testid={`tag-${tag}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-8">
            <h3 className="text-base font-medium text-gray-900 mb-4">Frequently Asked Questions</h3>
            <Accordion type="single" collapsible className="space-y-2">
              <AccordionItem value="early-guest" className="border border-gray-200 rounded">
                <AccordionTrigger className="px-4 py-3 hover:bg-gray-50 text-left">
                  <span className="font-medium text-gray-900 text-sm">What if the guest arrives early during setup?</span>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-3 text-gray-600 text-sm">
                  Welcome them and offer refreshments while explaining that you're doing final technical checks. 
                  Most guests appreciate seeing the professional setup process.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="equipment-failure" className="border border-gray-200 rounded">
                <AccordionTrigger className="px-4 py-3 hover:bg-gray-50 text-left">
                  <span className="font-medium text-gray-900 text-sm">How do I handle equipment failures during setup?</span>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-3 text-gray-600 text-sm">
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
