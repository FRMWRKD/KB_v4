import { useState } from 'react';
import { Search, User, Menu, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mainSections, shows } from '@/data/knowledge-base-data';

interface TopNavigationProps {
  onShowSelect: (showId: string) => void;
  onToggleSidebar: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function TopNavigation({ 
  onShowSelect, 
  onToggleSidebar, 
  searchQuery, 
  onSearchChange 
}: TopNavigationProps) {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <nav className="bg-card border-b border-border h-16 flex items-center px-4 fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between w-full max-w-screen-2xl mx-auto">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden p-2 hover:bg-muted"
            onClick={onToggleSidebar}
            data-testid="button-toggle-sidebar"
          >
            <Menu className="h-4 w-4 text-muted-foreground" />
          </Button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Video className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-lg" data-testid="text-brand-name">ProductionDocs</span>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {mainSections.slice(0, 3).map((section) => (
            <a
              key={section}
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid={`link-${section.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {section}
            </a>
          ))}
          
          {/* YouTube Shows Dropdown */}
          <div 
            className="dropdown relative"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <button 
              className="text-foreground font-medium hover:text-primary transition-colors flex items-center space-x-1"
              data-testid="button-youtube-shows-dropdown"
            >
              <span>YouTube Shows</span>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            <div className={`dropdown-content absolute top-full left-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-lg py-2 ${showDropdown ? 'opacity-100 transform-none pointer-events-auto' : ''}`}>
              {shows.map((show) => (
                <a
                  key={show.id}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onShowSelect(show.id);
                    setShowDropdown(false);
                  }}
                  className="block px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors"
                  data-testid={`link-show-${show.id}`}
                >
                  {show.name}
                </a>
              ))}
            </div>
          </div>
          
          {mainSections.slice(4).map((section) => (
            <a
              key={section}
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid={`link-${section.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {section}
            </a>
          ))}
        </div>

        {/* Search and User */}
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search docs..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-64 pl-10 pr-4 py-2 border border-input rounded-md bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              data-testid="input-search"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-secondary transition-colors p-0"
            data-testid="button-user-profile"
          >
            <User className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
