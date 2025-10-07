import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CommentSection = ({ articleId, comments: initialComments }) => {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [showReplies, setShowReplies] = useState({});

  const handleSubmitComment = (e) => {
    e?.preventDefault();
    if (!newComment?.trim()) return;

    const comment = {
      id: Date.now(),
      content: newComment,
      author: {
        name: "Current User",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg",
        verified: false
      },
      timestamp: "Just now",
      likes: 0,
      replies: [],
      isLiked: false
    };

    setComments([comment, ...comments]);
    setNewComment('');
  };

  const handleLikeComment = (commentId) => {
    setComments(comments?.map(comment => 
      comment?.id === commentId 
        ? { 
            ...comment, 
            likes: comment?.isLiked ? comment?.likes - 1 : comment?.likes + 1,
            isLiked: !comment?.isLiked 
          }
        : comment
    ));
  };

  const toggleReplies = (commentId) => {
    setShowReplies(prev => ({
      ...prev,
      [commentId]: !prev?.[commentId]
    }));
  };

  const sortedComments = [...comments]?.sort((a, b) => {
    if (sortBy === 'newest') return b?.id - a?.id;
    if (sortBy === 'oldest') return a?.id - b?.id;
    if (sortBy === 'popular') return b?.likes - a?.likes;
    return 0;
  });

  return (
    <section className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-semibold text-foreground flex items-center">
            <Icon name="MessageCircle" size={24} className="mr-3 text-primary" />
            Discussion ({comments?.length})
          </h2>
          
          <div className="flex items-center space-x-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>

        {/* Comment Form */}
        <div className="mb-8 p-6 bg-muted/30 rounded-lg border border-border">
          <h3 className="font-semibold mb-4 flex items-center">
            <Icon name="Edit3" size={18} className="mr-2 text-primary" />
            Join the Discussion
          </h3>
          <form onSubmit={handleSubmitComment} className="space-y-4">
            <Input
              type="text"
              placeholder="Share your thoughts on this article..."
              value={newComment}
              onChange={(e) => setNewComment(e?.target?.value)}
              className="w-full"
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Icon name="Users" size={16} />
                  <span>Be respectful and constructive</span>
                </div>
              </div>
              <Button
                type="submit"
                variant="default"
                size="sm"
                iconName="Send"
                iconPosition="right"
                disabled={!newComment?.trim()}
              >
                Post Comment
              </Button>
            </div>
          </form>
        </div>

        {/* Comments List */}
        <div className="space-y-6">
          {sortedComments?.map((comment) => (
            <div key={comment?.id} className="border border-border rounded-lg p-6 bg-background">
              {/* Comment Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Image
                    src={comment?.author?.avatar}
                    alt={comment?.author?.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-semibold text-foreground">
                        {comment?.author?.name}
                      </h4>
                      {comment?.author?.verified && (
                        <Icon name="BadgeCheck" size={16} className="text-primary" />
                      )}
                      {comment?.author?.expert && (
                        <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                          Expert
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {comment?.timestamp}
                    </p>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="MoreHorizontal"
                  className="text-muted-foreground"
                />
              </div>

              {/* Comment Content */}
              <p className="text-foreground mb-4 leading-relaxed">
                {comment?.content}
              </p>

              {/* Comment Actions */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="ThumbsUp"
                    iconPosition="left"
                    onClick={() => handleLikeComment(comment?.id)}
                    className={`${comment?.isLiked ? 'text-success' : 'text-muted-foreground'}`}
                  >
                    {comment?.likes}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="MessageCircle"
                    iconPosition="left"
                    onClick={() => toggleReplies(comment?.id)}
                    className="text-muted-foreground"
                  >
                    Reply
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Share2"
                    className="text-muted-foreground"
                  >
                    Share
                  </Button>
                </div>
                
                {comment?.replies && comment?.replies?.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName={showReplies?.[comment?.id] ? "ChevronUp" : "ChevronDown"}
                    iconPosition="right"
                    onClick={() => toggleReplies(comment?.id)}
                    className="text-muted-foreground"
                  >
                    {comment?.replies?.length} replies
                  </Button>
                )}
              </div>

              {/* Replies */}
              {showReplies?.[comment?.id] && comment?.replies && comment?.replies?.length > 0 && (
                <div className="mt-6 pl-6 border-l-2 border-border space-y-4">
                  {comment?.replies?.map((reply) => (
                    <div key={reply?.id} className="flex items-start space-x-3">
                      <Image
                        src={reply?.author?.avatar}
                        alt={reply?.author?.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-foreground text-sm">
                            {reply?.author?.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {reply?.timestamp}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {reply?.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Load More Comments */}
        <div className="text-center mt-8">
          <Button
            variant="outline"
            iconName="ChevronDown"
            iconPosition="right"
          >
            Load More Comments
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CommentSection;