import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProfileHeader = ({ user, onEditProfile, onUploadPhoto }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const handleSave = () => {
    onEditProfile(editedUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        {/* Profile Info */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Avatar */}
          <div className="relative group">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/20 shadow-lg">
              <Image
                src={user?.avatar}
                alt={`${user?.name}'s profile`}
                className="w-full h-full object-cover"
              />
            </div>
            <button
              onClick={onUploadPhoto}
              className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <Icon name="Camera" size={20} color="white" />
            </button>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full border-2 border-card flex items-center justify-center">
              <Icon name="Check" size={12} color="white" strokeWidth={3} />
            </div>
          </div>

          {/* User Details */}
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editedUser?.name}
                  onChange={(e) => setEditedUser({...editedUser, name: e?.target?.value})}
                  className="text-2xl font-bold bg-transparent border-b-2 border-primary focus:outline-none focus:border-accent"
                />
                <input
                  type="email"
                  value={editedUser?.email}
                  onChange={(e) => setEditedUser({...editedUser, email: e?.target?.value})}
                  className="text-muted-foreground bg-transparent border-b border-border focus:outline-none focus:border-primary"
                />
                <textarea
                  value={editedUser?.bio}
                  onChange={(e) => setEditedUser({...editedUser, bio: e?.target?.value})}
                  className="text-sm text-muted-foreground bg-transparent border border-border rounded-lg p-2 focus:outline-none focus:border-primary resize-none"
                  rows="2"
                  placeholder="Tell us about yourself..."
                />
              </div>
            ) : (
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-1">{user?.name}</h1>
                <p className="text-muted-foreground mb-2">{user?.email}</p>
                <p className="text-sm text-muted-foreground max-w-md">{user?.bio}</p>
              </div>
            )}

            {/* User Stats */}
            <div className="flex items-center gap-6 mt-4">
              <div className="text-center">
                <div className="text-lg font-bold text-foreground">{user?.stats?.articlesRead}</div>
                <div className="text-xs text-muted-foreground">Articles Read</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-foreground">{user?.stats?.savedArticles}</div>
                <div className="text-xs text-muted-foreground">Saved</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold text-foreground">{user?.stats?.readingStreak}</div>
                <div className="text-xs text-muted-foreground">Day Streak</div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={handleCancel}>
                Cancel
              </Button>
              <Button variant="default" onClick={handleSave}>
                Save Changes
              </Button>
            </>
          ) : (
            <>
              <Button 
                variant="outline" 
                iconName="Edit3" 
                iconPosition="left"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </Button>
              <Button 
                variant="default" 
                iconName="Settings" 
                iconPosition="left"
              >
                Settings
              </Button>
            </>
          )}
        </div>
      </div>
      {/* Premium Badge */}
      {user?.isPremium && (
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 bg-gradient-accent rounded-full text-white text-sm font-medium">
          <Icon name="Crown" size={16} color="white" />
          Premium Member
        </div>
      )}
    </div>
  );
};

export default ProfileHeader;