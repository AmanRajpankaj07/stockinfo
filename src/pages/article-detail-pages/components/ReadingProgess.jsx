import React, { useState, useEffect } from 'react';

const ReadingProgress = ({ articleRef }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!articleRef?.current) return;

      const article = articleRef?.current;
      const articleTop = article?.offsetTop;
      const articleHeight = article?.offsetHeight;
      const windowHeight = window.innerHeight;
      const scrollTop = window.scrollY;

      // Show progress bar when article starts
      const articleStart = articleTop - windowHeight * 0.3;
      setIsVisible(scrollTop > articleStart);

      // Calculate reading progress
      const articleBottom = articleTop + articleHeight;
      const readingStart = articleTop;
      const readingEnd = articleBottom - windowHeight;

      if (scrollTop < readingStart) {
        setProgress(0);
      } else if (scrollTop > readingEnd) {
        setProgress(100);
      } else {
        const readingProgress = ((scrollTop - readingStart) / (readingEnd - readingStart)) * 100;
        setProgress(Math.min(100, Math.max(0, readingProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll);
  }, [articleRef]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-16 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="h-1 bg-muted">
        <div 
          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Reading Progress: {Math.round(progress)}%
          </span>
          <div className="flex items-center space-x-4 text-muted-foreground">
            <span>Est. {Math.max(1, Math.round((100 - progress) * 0.05))} min left</span>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full pulse-gentle"></div>
              <span className="text-xs font-mono text-success">LIVE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadingProgress;