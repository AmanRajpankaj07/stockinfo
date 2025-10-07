import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const ArticleContent = ({ article }) => {
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev?.[sectionId]
    }));
  };

  const marketData = [
    { name: 'Q1', revenue: 4000, growth: 24 },
    { name: 'Q2', revenue: 3000, growth: 13 },
    { name: 'Q3', revenue: 5000, growth: 35 },
    { name: 'Q4', revenue: 4500, growth: 28 }
  ];

  const stockPerformance = [
    { date: 'Jan', price: 150 },
    { date: 'Feb', price: 165 },
    { date: 'Mar', price: 142 },
    { date: 'Apr', price: 178 },
    { date: 'May', price: 195 },
    { date: 'Jun', price: 188 }
  ];

  return (
    <article className="max-w-4xl mx-auto px-4 py-8">
      {/* Featured Image */}
      <div className="mb-8 overflow-hidden rounded-xl">
        <Image
          src={article?.featuredImage}
          alt={article?.title}
          className="w-full h-96 object-cover hover:scale-105 transition-transform duration-500"
        />
        <div className="bg-muted/50 px-4 py-2 text-sm text-muted-foreground">
          {article?.imageCaption}
        </div>
      </div>
      {/* Article Body */}
      <div className="prose prose-lg max-w-none">
        {/* Opening Paragraph */}
        <p className="text-lg leading-relaxed mb-6 first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:float-left first-letter:mr-2 first-letter:mt-1">
          {article?.content?.opening}
        </p>

        {/* Key Points Highlight */}
        <div className="bg-accent/5 border-l-4 border-accent rounded-r-lg p-6 my-8">
          <h3 className="flex items-center text-lg font-semibold text-accent mb-4">
            <Icon name="Lightbulb" size={20} className="mr-2" />
            Key Takeaways
          </h3>
          <ul className="space-y-2">
            {article?.keyPoints?.map((point, index) => (
              <li key={index} className="flex items-start space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success mt-1 flex-shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Chart Section */}
        <div className="my-12">
          <h3 className="text-2xl font-semibold mb-6 flex items-center">
            <Icon name="BarChart3" size={24} className="mr-3 text-primary" />
            Market Performance Analysis
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Revenue Chart */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-semibold mb-4">Quarterly Revenue Growth</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={marketData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar dataKey="revenue" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Stock Performance */}
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-semibold mb-4">Stock Price Trend</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stockPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="date" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="price" 
                      stroke="var(--color-success)" 
                      strokeWidth={3}
                      dot={{ fill: 'var(--color-success)', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Sections */}
        {article?.content?.sections?.map((section, index) => (
          <div key={index} className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-foreground">
              {section?.title}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {section?.content}
            </p>
            
            {section?.expandable && (
              <div className="border border-border rounded-lg overflow-hidden">
                <Button
                  variant="ghost"
                  onClick={() => toggleSection(`section-${index}`)}
                  className="w-full justify-between p-4 rounded-none"
                  iconName={expandedSections?.[`section-${index}`] ? "ChevronUp" : "ChevronDown"}
                  iconPosition="right"
                >
                  <span className="font-medium">Deep Dive Analysis</span>
                </Button>
                {expandedSections?.[`section-${index}`] && (
                  <div className="p-4 border-t border-border bg-muted/20">
                    <p className="text-muted-foreground leading-relaxed">
                      {section?.expandedContent}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {/* Quote Section */}
        <blockquote className="border-l-4 border-primary bg-primary/5 p-6 my-8 rounded-r-lg">
          <p className="text-lg italic text-foreground mb-4">
            "{article?.quote?.text}"
          </p>
          <footer className="flex items-center space-x-3">
            <Image
              src={article?.quote?.author?.avatar}
              alt={article?.quote?.author?.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <cite className="font-semibold text-foreground not-italic">
                {article?.quote?.author?.name}
              </cite>
              <p className="text-sm text-muted-foreground">
                {article?.quote?.author?.title}
              </p>
            </div>
          </footer>
        </blockquote>

        {/* Conclusion */}
        <div className="mt-12 p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg border border-primary/20">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Icon name="Target" size={20} className="mr-2 text-primary" />
            Bottom Line
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {article?.content?.conclusion}
          </p>
        </div>
      </div>
    </article>
  );
};

export default ArticleContent;