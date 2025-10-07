import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import ArticleHeader from './components/ArticleHeader';
import ReadingProgress from './components/ReadingProgress';
import ArticleContent from './components/ArticleContent';
import AuthorBio from './components/AuthorBio';
import RelatedArticles from './components/RelatedArticles';
import CommentSection from './components/CommentSection';
import SocialShare from './components/SocialShare';

import Button from '../../components/ui/Button';

const ArticleDetailPages = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const articleRef = useRef(null);
  const navigate = useNavigate();

  // Mock article data
  const article = {
    id: "tech-ai-breakthrough-2025",
    title: "Revolutionary AI Breakthrough Transforms Financial Markets: How Machine Learning is Reshaping Investment Strategies",
    subtitle: "New artificial intelligence algorithms are enabling unprecedented market predictions, with early adopters seeing 40% improved returns while traditional investment firms scramble to adapt to the rapidly evolving landscape.",
    category: "Technology",
    tags: ["AI", "Machine Learning", "Finance", "Investment", "Technology"],
    publishedAt: "2 hours ago",
    updatedAt: "1 hour ago",
    readTime: "8 min read",
    views: "12,847",
    likes: 247,
    comments: 89,
    shares: 156,
    featuredImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop",
    imageCaption: "AI-powered trading algorithms are revolutionizing how financial markets operate, with machine learning models processing vast amounts of data in real-time.",
    author: {
      id: "sarah-chen",
      name: "Sarah Chen",
      title: "Senior Technology & Finance Reporter",
      avatar: "https://randomuser.me/api/portraits/women/32.jpg",
      verified: true,
      expert: true,
      location: "New York, NY",
      joinedDate: "March 2019",
      bio: `Sarah Chen is an award-winning journalist specializing in the intersection of technology and finance. With over 8 years of experience covering Wall Street and Silicon Valley, she has broken numerous stories about fintech innovations and their market impact. Sarah holds an MBA from Wharton and a Computer Science degree from MIT. Her analysis has been featured in major publications and she regularly appears on financial news networks as a technology expert.`,
      stats: {
        articles: "342",
        followers: "28.5K",
        views: "2.1M",
        rating: "4.8"
      },
      socialLinks: [
        { platform: "Twitter", icon: "Twitter", url: "https://twitter.com/sarahchen" },
        { platform: "LinkedIn", icon: "Linkedin", url: "https://linkedin.com/in/sarahchen" },
        { platform: "Email", icon: "Mail", url: "mailto:sarah.chen@cnbc.com" }
      ],
      recentArticles: [
        {
          id: "crypto-regulation-2025",
          title: "New Crypto Regulations Could Reshape Digital Asset Markets",
          publishedAt: "3 days ago",
          views: "8.2K",
          likes: 156
        },
        {
          id: "fintech-merger-wave",
          title: "The Great Fintech Consolidation: Why Smaller Players Are Merging",
          publishedAt: "1 week ago",
          views: "15.7K",
          likes: 289
        },
        {
          id: "quantum-computing-finance",
          title: "Quantum Computing\'s Promise for Financial Risk Management",
          publishedAt: "2 weeks ago",
          views: "11.3K",
          likes: 203
        }
      ]
    },
    content: {
      opening: `The financial world is experiencing a seismic shift as artificial intelligence technologies mature beyond experimental phases into practical, profit-generating tools. What began as academic research in machine learning has evolved into sophisticated trading algorithms that can process market data, news sentiment, and economic indicators at speeds impossible for human analysts. This transformation is not just changing how trades are executed—it's fundamentally altering the very nature of investment strategy and market dynamics.`,
      sections: [
        {
          title: "The AI Revolution in Trading",
          content: `Traditional investment firms that once relied on human intuition and decades of market experience are now racing to integrate AI-powered systems into their operations. These systems can analyze thousands of data points simultaneously, from social media sentiment to satellite imagery of retail parking lots, creating a comprehensive picture of market conditions that would take human analysts weeks to compile. The results have been remarkable: early adopters report average returns 40% higher than traditional methods, with significantly reduced risk exposure through better diversification strategies.`,
          expandable: true,
          expandedContent: `The sophistication of these AI systems extends far beyond simple pattern recognition. Modern algorithms employ deep learning techniques that can identify subtle correlations between seemingly unrelated market factors. For example, one hedge fund's AI system discovered that weather patterns in agricultural regions could predict commodity prices with 85% accuracy, leading to highly profitable trades that human analysts would never have considered. These systems continuously learn and adapt, improving their predictions as they process more data, creating a competitive advantage that compounds over time.`
        },
        {
          title: "Market Impact and Regulatory Response",
          content: `The widespread adoption of AI in financial markets has not gone unnoticed by regulators. The Securities and Exchange Commission has announced new guidelines for algorithmic trading, requiring firms to demonstrate that their AI systems can be audited and controlled. This regulatory scrutiny comes as market volatility has increased, with some experts attributing rapid price swings to AI systems reacting to the same signals simultaneously. The challenge for regulators is balancing innovation with market stability, ensuring that AI enhances rather than destabilizes financial markets.`,
          expandable: false
        },
        {
          title: "The Human Element in an AI-Driven World",
          content: `Despite the impressive capabilities of AI systems, successful investment firms are finding that the most effective approach combines artificial intelligence with human expertise. While AI excels at processing vast amounts of data and identifying patterns, human judgment remains crucial for interpreting results, understanding market psychology, and making strategic decisions that require contextual understanding. The most successful firms are those that have created seamless collaboration between their human analysts and AI systems, leveraging the strengths of both to achieve superior results.`,
          expandable: true,
          expandedContent: `This human-AI collaboration is reshaping job roles throughout the financial industry. Rather than replacing analysts, AI is augmenting their capabilities, allowing them to focus on higher-level strategic thinking while machines handle data processing and pattern recognition. Investment professionals are adapting by developing new skills in AI interpretation and system management, creating a new generation of hybrid analysts who can bridge the gap between technology and traditional financial expertise.`
        }
      ],
      conclusion: `The integration of AI into financial markets represents more than just a technological upgrade—it's a fundamental transformation of how investment decisions are made. As these systems become more sophisticated and widespread, the competitive advantage will belong to firms that can most effectively combine artificial intelligence with human insight. The future of finance is not about replacing human judgment with machines, but about creating powerful partnerships that leverage the best of both worlds to navigate increasingly complex global markets.`
    },
    keyPoints: [
      "AI-powered trading algorithms are delivering 40% higher returns than traditional methods",
      "Machine learning systems can process thousands of data points simultaneously for comprehensive market analysis",
      "Regulatory bodies are developing new guidelines to ensure AI trading systems remain auditable and controllable",
      "The most successful firms combine AI capabilities with human expertise rather than relying solely on automation",
      "Early adoption of AI trading technology is creating significant competitive advantages in the financial sector"
    ],
    quote: {
      text: "We\'re not just witnessing the digitization of finance—we\'re seeing the birth of truly intelligent markets that can adapt and learn in real-time. The firms that master this technology today will define the investment landscape for decades to come.",
      author: {
        name: "Dr. Michael Rodriguez",
        title: "Director of AI Research, Goldman Sachs",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg"
      }
    }
  };

  // Mock related articles
  const relatedArticles = [
    {
      id: "blockchain-banking-future",
      title: "How Blockchain Technology is Revolutionizing Traditional Banking",
      excerpt: "Major banks are investing billions in blockchain infrastructure to improve transaction speed and security while reducing operational costs.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=250&fit=crop",
      category: "Technology",
      author: {
        name: "David Kim",
        avatar: "https://randomuser.me/api/portraits/men/28.jpg"
      },
      publishedAt: "4 hours ago",
      readTime: "6 min",
      views: "8.2K",
      likes: 156,
      comments: 42
    },
    {
      id: "market-volatility-analysis",
      title: "Understanding Market Volatility in the Age of Algorithmic Trading",
      excerpt: "Recent market fluctuations highlight the complex relationship between automated trading systems and traditional market dynamics.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop",
      category: "Markets",
      author: {
        name: "Jennifer Walsh",
        avatar: "https://randomuser.me/api/portraits/women/41.jpg"
      },
      publishedAt: "6 hours ago",
      readTime: "7 min",
      views: "12.1K",
      likes: 203,
      comments: 67
    },
    {
      id: "fintech-startup-funding",
      title: "Fintech Startups Raise Record $2.1B in Q4 Funding Round",
      excerpt: "Venture capital continues to flow into financial technology companies as investors bet on the future of digital finance.",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=250&fit=crop",
      category: "Breaking",
      author: {
        name: "Alex Thompson",
        avatar: "https://randomuser.me/api/portraits/men/35.jpg"
      },
      publishedAt: "8 hours ago",
      readTime: "5 min",
      views: "15.7K",
      likes: 289,
      comments: 91
    }
  ];

  // Mock comments
  const comments = [
    {
      id: 1,
      content: "This is exactly what I've been seeing in my portfolio. The AI-driven funds I invested in last year have consistently outperformed my traditional investments. The key is finding firms that are transparent about their AI methodologies and have strong risk management protocols in place.",
      author: {
        name: "Michael Rodriguez",
        avatar: "https://randomuser.me/api/portraits/men/42.jpg",
        verified: true,
        expert: true
      },
      timestamp: "2 hours ago",
      likes: 24,
      replies: [
        {
          id: 11,
          content: "Which AI-driven funds would you recommend for someone just starting to explore this space?",
          author: {
            name: "Lisa Chen",
            avatar: "https://randomuser.me/api/portraits/women/28.jpg"
          },
          timestamp: "1 hour ago"
        }
      ],
      isLiked: false
    },
    {
      id: 2,
      content: "While the returns are impressive, I'm concerned about the systemic risks of having so many AI systems making similar decisions. What happens when they all react to the same market signal simultaneously? We could see flash crashes become more common.",
      author: {
        name: "Dr. Amanda Foster",
        avatar: "https://randomuser.me/api/portraits/women/45.jpg",
        verified: true
      },
      timestamp: "3 hours ago",
      likes: 18,
      replies: [],
      isLiked: false
    },
    {
      id: 3,
      content: "Great article! As someone working in fintech, I can confirm that the demand for AI expertise in finance has exploded. Companies are hiring data scientists and ML engineers at unprecedented rates. The talent shortage is real.",
      author: {
        name: "James Wilson",
        avatar: "https://randomuser.me/api/portraits/men/33.jpg",
        verified: false
      },
      timestamp: "4 hours ago",
      likes: 12,
      replies: [],
      isLiked: false
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShare = (article) => {
    setShowShareModal(true);
  };

  const handleSave = (articleId) => {
    setIsBookmarked(!isBookmarked);
  };

  const handleFollow = (authorId, isFollowing) => {
    console.log(`${isFollowing ? 'Following' : 'Unfollowing'} author:`, authorId);
  };

  const handleArticleClick = (articleId) => {
    navigate(`/article/${articleId}`);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar 
        isCollapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <main className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-80'} pt-16`}>
        {/* Reading Progress */}
        <ReadingProgress articleRef={articleRef} />

        {/* Article Header */}
        <ArticleHeader
          article={article}
          onShare={handleShare}
          onSave={handleSave}
          onFollow={handleFollow}
        />

        {/* Article Content */}
        <div ref={articleRef}>
          <ArticleContent article={article} />
        </div>

        {/* Author Bio */}
        <div className="container mx-auto px-4 py-8">
          <AuthorBio 
            author={article?.author} 
            onFollow={handleFollow}
          />
        </div>

        {/* Related Articles */}
        <RelatedArticles
          articles={relatedArticles}
          onArticleClick={handleArticleClick}
        />

        {/* Comment Section */}
        <CommentSection
          articleId={article?.id}
          initialComments={comments}
        />

        {/* Social Share Modal */}
        <SocialShare
          article={article}
          isVisible={showShareModal}
          onClose={() => setShowShareModal(false)}
        />

        {/* Scroll to Top Button */}
        {showScrollTop && (
          <Button
            variant="default"
            size="icon"
            iconName="ArrowUp"
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 shadow-lg bg-primary hover:bg-primary/90"
          />
        )}

        {/* Floating Action Bar */}
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-40 lg:hidden">
          <div className="flex items-center space-x-2 bg-card border border-border rounded-full px-4 py-2 shadow-lg">
            <Button
              variant="ghost"
              size="sm"
              iconName={isBookmarked ? "BookmarkCheck" : "Bookmark"}
              onClick={() => handleSave(article?.id)}
              className={isBookmarked ? "text-accent" : "text-muted-foreground"}
            />
            <Button
              variant="ghost"
              size="sm"
              iconName="Share2"
              onClick={() => handleShare(article)}
              className="text-muted-foreground"
            />
            <Button
              variant="ghost"
              size="sm"
              iconName="ThumbsUp"
              className="text-muted-foreground"
            />
            <Button
              variant="ghost"
              size="sm"
              iconName="MessageCircle"
              className="text-muted-foreground"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default ArticleDetailPages;