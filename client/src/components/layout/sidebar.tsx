import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Show, KnowledgeBaseItem } from '@/data/knowledge-base-data';

interface SidebarProps {
  show: Show | null;
  selectedItem: KnowledgeBaseItem | null;
  isOpen: boolean;
  breadcrumb: {
    home: string;
    section: string;
    current: string;
  };
  onItemSelect: (itemId: string) => void;
}

export function Sidebar({ show, selectedItem, isOpen, breadcrumb, onItemSelect }: SidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(show?.sections.map(s => s.id) || [])
  );

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  };

  if (!show) {
    return (
      <aside className={cn(
        "sidebar w-72 bg-card border-r border-border h-screen sticky top-14 overflow-y-auto",
        isOpen && "open"
      )}>
        <div className="p-4">
          <div className="text-muted-foreground text-center py-8">
            Select a show to view its content
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside className={cn(
      "sidebar w-72 bg-card border-r border-border h-screen sticky top-14 overflow-y-auto",
      isOpen && "open"
    )}>
      <div className="p-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6" data-testid="breadcrumb-navigation">
          <span data-testid="breadcrumb-home">{breadcrumb.home}</span>
          <ChevronRight className="h-3 w-3" />
          <span data-testid="breadcrumb-section">{breadcrumb.section}</span>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium" data-testid="breadcrumb-current">{breadcrumb.current}</span>
        </nav>

        {/* Show Navigation */}
        <div className="space-y-2" data-testid="sidebar-content">
          {show.sections.map((section) => {
            const isExpanded = expandedSections.has(section.id);
            
            return (
              <div key={section.id} className="sidebar-section">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="flex items-center justify-between w-full p-3 text-left font-medium text-foreground hover:bg-muted rounded-md transition-colors"
                  data-testid={`button-section-${section.id}`}
                >
                  <span>{section.title}</span>
                  {isExpanded ? (
                    <ChevronDown className="h-3 w-3 transition-transform" />
                  ) : (
                    <ChevronRight className="h-3 w-3 transition-transform" />
                  )}
                </button>
                
                {isExpanded && (
                  <div className="ml-4 mt-2 space-y-1">
                    {section.items.map((item) => (
                      <a
                        key={item.id}
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          onItemSelect(item.id);
                        }}
                        className={cn(
                          "sidebar-item block p-2 text-sm rounded-md pl-4 transition-colors",
                          selectedItem?.id === item.id
                            ? "active"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                        data-testid={`link-item-${item.id}`}
                      >
                        {item.title}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
