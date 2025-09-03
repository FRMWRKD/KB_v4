import { useState, useEffect, useCallback } from 'react';
import { Search, FileText, Video, Workflow, Book } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { shows, type KnowledgeBaseItem } from '@/data/knowledge-base-data';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onItemSelect: (showId: string, itemId: string) => void;
}

const getItemIcon = (type: KnowledgeBaseItem['type']) => {
  switch (type) {
    case 'Article':
      return FileText;
    case 'Video':
      return Video;
    case 'Workflow':
      return Workflow;
    default:
      return Book;
  }
};

export function CommandPalette({ open, onOpenChange, onItemSelect }: CommandPaletteProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Get all searchable items
  const allItems = shows.flatMap(show => 
    show.sections.flatMap(section => 
      section.items.map(item => ({
        ...item,
        showName: show.name,
        showId: show.id,
        sectionName: section.title
      }))
    )
  );

  // Filter items based on search query
  const filteredItems = allItems.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
    item.showName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.sectionName.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 8); // Limit to 8 results

  // Reset selected index when search changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchQuery]);

  // Reset search when dialog closes
  useEffect(() => {
    if (!open) {
      setSearchQuery('');
      setSelectedIndex(0);
    }
  }, [open]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!open) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredItems.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
        break;
      case 'Enter':
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          const item = filteredItems[selectedIndex];
          onItemSelect(item.showId, item.id);
          onOpenChange(false);
        }
        break;
      case 'Escape':
        e.preventDefault();
        onOpenChange(false);
        break;
    }
  }, [open, filteredItems, selectedIndex, onItemSelect, onOpenChange]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 max-w-2xl bg-background border border-border shadow-lg" data-testid="command-palette">
        <DialogTitle className="sr-only">Search Documentation</DialogTitle>
        <DialogDescription className="sr-only">
          Search through all documentation articles, workflows, and videos
        </DialogDescription>
        {/* Search Input */}
        <div className="flex items-center border-b border-border px-4 py-3">
          <Search className="h-4 w-4 text-muted-foreground mr-3" />
          <Input
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for articles, workflows, or videos..."
            className="flex-1 border-0 bg-transparent text-sm placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 outline-none"
            data-testid="search-input"
          />
          {searchQuery && (
            <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-xs font-medium text-muted-foreground">
              ESC
            </kbd>
          )}
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto">
          {filteredItems.length === 0 ? (
            <div className="p-6 text-center text-sm text-muted-foreground" data-testid="no-results">
              {searchQuery ? 'No results found.' : 'Start typing to search...'}
            </div>
          ) : (
            <div className="p-2">
              {filteredItems.map((item, index) => {
                const Icon = getItemIcon(item.type);
                return (
                  <button
                    key={`${item.showId}-${item.id}`}
                    onClick={() => {
                      onItemSelect(item.showId, item.id);
                      onOpenChange(false);
                    }}
                    className={cn(
                      "w-full text-left p-3 rounded transition-colors hover:bg-gray-50 dark:hover:bg-gray-800",
                      index === selectedIndex && "bg-gray-50 dark:bg-gray-800"
                    )}
                    data-testid={`search-result-${item.id}`}
                  >
                    <div className="flex items-start space-x-3">
                      <Icon className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-sm text-foreground truncate">
                            {item.title}
                          </h4>
                          <Badge variant="outline" className="text-xs">
                            {item.type}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                          {item.description}
                        </p>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <span>{item.showName}</span>
                          <span>•</span>
                          <span>{item.sectionName}</span>
                          <span>•</span>
                          <span>{item.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-gray-50 dark:bg-gray-900">
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <kbd className="pointer-events-none inline-flex h-4 select-none items-center gap-1 rounded border bg-background px-1 font-mono text-xs">
                ↑↓
              </kbd>
              <span>Navigate</span>
            </div>
            <div className="flex items-center space-x-1">
              <kbd className="pointer-events-none inline-flex h-4 select-none items-center gap-1 rounded border bg-background px-1 font-mono text-xs">
                ↵
              </kbd>
              <span>Select</span>
            </div>
          </div>
          <div className="text-xs text-muted-foreground">
            {filteredItems.length} results
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}