import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const RelatedArticles = ({ articles, onArticleClick }) => {
  return (
    <section className="bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-foreground flex items-center">
            <Icon name="Sparkles" size={24} className="mr-3 text-accent" />
            Recommended for You
          </h2>
          <Button
            variant="outline"
            size="sm"
            iconName="ArrowRight"
            iconPosition="right"
          >
            View All
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles?.map((article) => (
            <article
              key={article?.id}
              className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
              onClick={() => onArticleClick(article?.id)}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={article?.image}
                  alt={article?.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    article?.category === 'Breaking' ?'bg-accent text-white' :'bg-primary/10 text-primary'
                  }`}>
                    {article?.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Bookmark"
                    className="bg-white/90 hover:bg-white text-muted-foreground hover:text-foreground"
                  />
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-semibold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  {article?.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {article?.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Image
                      src={article?.author?.avatar}
                      alt={article?.author?.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-sm text-muted-foreground">
                      {article?.author?.name}
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={12} />
                      <span>{article?.readTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Eye" size={12} />
                      <span>{article?.views}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Icon name="ThumbsUp" size={14} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{article?.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="MessageCircle" size={14} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{article?.comments}</span>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {article?.publishedAt}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ML-Powered Recommendations Notice */}
        <div className="mt-8 p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="Brain" size={20} className="text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Personalized Recommendations
              </p>
              <p className="text-xs text-muted-foreground">
                These articles are curated based on your reading history and interests using machine learning
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RelatedArticles;