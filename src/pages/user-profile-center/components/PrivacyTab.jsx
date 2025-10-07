import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PrivacyTab = ({ privacySettings, onUpdateSettings, onExportData, onDeleteAccount }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const handleSettingChange = (category, setting, value) => {
    const updatedSettings = {
      ...privacySettings,
      [category]: {
        ...privacySettings?.[category],
        [setting]: value
      }
    };
    onUpdateSettings(updatedSettings);
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmText === 'DELETE') {
      onDeleteAccount();
      setShowDeleteConfirm(false);
      setDeleteConfirmText('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Privacy Overview */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Shield" size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Privacy & Security</h2>
            <p className="text-sm text-muted-foreground">Control your data and privacy preferences</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-success/5 border border-success/20 rounded-lg">
            <Icon name="Lock" size={24} className="text-success mx-auto mb-2" />
            <p className="text-sm font-medium text-success">Data Encrypted</p>
            <p className="text-xs text-muted-foreground">End-to-end encryption</p>
          </div>
          <div className="text-center p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <Icon name="Eye" size={24} className="text-primary mx-auto mb-2" />
            <p className="text-sm font-medium text-primary">Profile Visibility</p>
            <p className="text-xs text-muted-foreground">{privacySettings?.profile?.visibility}</p>
          </div>
          <div className="text-center p-4 bg-accent/5 border border-accent/20 rounded-lg">
            <Icon name="Database" size={24} className="text-accent mx-auto mb-2" />
            <p className="text-sm font-medium text-accent">Data Retention</p>
            <p className="text-xs text-muted-foreground">90 days backup</p>
          </div>
        </div>
      </div>
      {/* Profile Privacy */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="User" size={16} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Profile Privacy</h3>
            <p className="text-sm text-muted-foreground">Control who can see your profile information</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Profile visibility</p>
              <p className="text-xs text-muted-foreground">Who can see your profile</p>
            </div>
            <select
              value={privacySettings?.profile?.visibility}
              onChange={(e) => handleSettingChange('profile', 'visibility', e?.target?.value)}
              className="px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="public">Public</option>
              <option value="members">Members Only</option>
              <option value="private">Private</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Show reading activity</p>
              <p className="text-xs text-muted-foreground">Display articles you've read</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={privacySettings?.profile?.showActivity}
                onChange={(e) => handleSettingChange('profile', 'showActivity', e?.target?.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Show portfolio performance</p>
              <p className="text-xs text-muted-foreground">Display your investment returns</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={privacySettings?.profile?.showPortfolio}
                onChange={(e) => handleSettingChange('profile', 'showPortfolio', e?.target?.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>
      </div>
      {/* Data Sharing */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Share2" size={16} className="text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Data Sharing</h3>
            <p className="text-sm text-muted-foreground">Control how your data is used</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Analytics & Performance</p>
              <p className="text-xs text-muted-foreground">Help improve our services</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={privacySettings?.data?.analytics}
                onChange={(e) => handleSettingChange('data', 'analytics', e?.target?.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Personalized recommendations</p>
              <p className="text-xs text-muted-foreground">Use reading history for suggestions</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={privacySettings?.data?.recommendations}
                onChange={(e) => handleSettingChange('data', 'recommendations', e?.target?.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Third-party integrations</p>
              <p className="text-xs text-muted-foreground">Share data with connected services</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={privacySettings?.data?.thirdParty}
                onChange={(e) => handleSettingChange('data', 'thirdParty', e?.target?.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-muted peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>
      </div>
      {/* Data Management */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="Database" size={16} className="text-warning" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Data Management</h3>
            <p className="text-sm text-muted-foreground">Export or delete your data</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
            <div>
              <p className="text-sm font-medium text-foreground">Export your data</p>
              <p className="text-xs text-muted-foreground">Download a copy of all your data</p>
            </div>
            <Button variant="outline" iconName="Download" iconPosition="left" onClick={onExportData}>
              Export Data
            </Button>
          </div>

          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
            <div>
              <p className="text-sm font-medium text-foreground">Data retention</p>
              <p className="text-xs text-muted-foreground">How long we keep your data</p>
            </div>
            <select
              value={privacySettings?.data?.retention}
              onChange={(e) => handleSettingChange('data', 'retention', e?.target?.value)}
              className="px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="30">30 days</option>
              <option value="90">90 days</option>
              <option value="365">1 year</option>
              <option value="forever">Forever</option>
            </select>
          </div>
        </div>
      </div>
      {/* Account Deletion */}
      <div className="bg-card border border-error/20 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-error/10 rounded-lg flex items-center justify-center">
            <Icon name="AlertTriangle" size={16} className="text-error" />
          </div>
          <div>
            <h3 className="font-semibold text-error">Danger Zone</h3>
            <p className="text-sm text-muted-foreground">Irreversible actions</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-error/5 border border-error/20 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Delete Account</p>
                <p className="text-xs text-muted-foreground">
                  Permanently delete your account and all associated data
                </p>
              </div>
              <Button 
                variant="destructive" 
                iconName="Trash2" 
                iconPosition="left"
                onClick={() => setShowDeleteConfirm(true)}
              >
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
                <Icon name="AlertTriangle" size={20} className="text-error" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Delete Account</h3>
                <p className="text-sm text-muted-foreground">This action cannot be undone</p>
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mb-4">
              This will permanently delete your account, including all your saved articles, 
              portfolio data, and preferences. Type "DELETE" to confirm.
            </p>
            
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e?.target?.value)}
              placeholder="Type DELETE to confirm"
              className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-error mb-4"
            />
            
            <div className="flex items-center gap-3">
              <Button 
                variant="destructive" 
                onClick={handleDeleteAccount}
                disabled={deleteConfirmText !== 'DELETE'}
                fullWidth
              >
                Delete Account
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setDeleteConfirmText('');
                }}
                fullWidth
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrivacyTab;