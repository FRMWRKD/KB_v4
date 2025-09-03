import { Badge } from '@/components/ui/badge';
import type { KnowledgeBaseItem } from '@/data/knowledge-base-data';

interface RelatedArticlesProps {
  articles: KnowledgeBaseItem[];
}

export function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  const getImageUrl = (item: KnowledgeBaseItem) => {
    // Use different stock images based on content type
    switch (item.type) {
      case 'Workflow':
        return 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200';
      case 'Article':
        return 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200';
      default:
        return 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200';
    }
  };

  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-foreground mb-4" data-testid="related-articles-title">
        Related Articles
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <div 
            key={article.id}
            className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
            data-testid={`card-related-article-${article.id}`}
          >
            <img 
              src={getImageUrl(article)}
              alt={article.title}
              className="w-full h-32 object-cover"
              data-testid={`img-related-article-${article.id}`}
            />
            <div className="p-4">
              <h4 className="font-semibold text-foreground mb-2" data-testid={`title-related-article-${article.id}`}>
                {article.title}
              </h4>
              <p className="text-muted-foreground text-sm mb-3" data-testid={`description-related-article-${article.id}`}>
                {article.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex space-x-2">
                  <Badge 
                    variant={article.type === 'Workflow' ? 'default' : article.type === 'Article' ? 'secondary' : 'outline'}
                    className={article.type === 'Workflow' ? 'bg-accent text-accent-foreground' : article.type === 'Article' ? 'bg-primary text-primary-foreground' : ''}
                    data-testid={`badge-related-article-type-${article.id}`}
                  >
                    {article.type}
                  </Badge>
                </div>
                <span className="text-xs text-muted-foreground" data-testid={`read-time-related-article-${article.id}`}>
                  {article.readTime}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
