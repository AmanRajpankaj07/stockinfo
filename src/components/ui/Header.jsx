import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
  { name: 'Home', path: '/homepage', icon: 'Home' },
  { name: 'Markets', path: '/market-dashboard', icon: 'TrendingUp' },
  { name: 'Categories', path: '/category-landing-pages', icon: 'Grid3X3' },
  { name: 'Articles', path: '/article-detail-pages', icon: 'FileText' }];


  const secondaryItems = [
  { name: 'Profile', path: '/user-profile-center', icon: 'User' },
  { name: 'Admin', path: '/admin-command-center', icon: 'Settings' }];


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ?
      'bg-background/95 backdrop-blur-md shadow-md border-b border-border' :
      'bg-background border-b border-border'}`
      }>

      <div className="container-fluid">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer group"
            onClick={() => handleNavigation('/homepage')}>

            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow duration-200">
                  <Icon
                    name="TrendingUp"
                    size={24}
                    color="white"
                    strokeWidth={2.5} />

                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full pulse-gentle"></div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-headline font-bold text-foreground group-hover:text-primary transition-colors duration-200">GlobalTrove

                </h1>
                <p className="text-xs text-muted-foreground font-mono tracking-wide">
                  Financial Intelligence
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) =>
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              isActivePath(item?.path) ?
              'bg-primary text-primary-foreground shadow-sm' :
              'text-muted-foreground hover:text-foreground hover:bg-muted'}`
              }>

                <Icon
                name={item?.icon}
                size={18}
                strokeWidth={2} />

                <span>{item?.name}</span>
              </button>
            )}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Live Market Indicator */}
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-success/10 border border-success/20 rounded-full">
              <div className="w-2 h-2 bg-success rounded-full pulse-gentle"></div>
              <span className="text-xs font-mono text-success font-medium">LIVE</span>
            </div>

            {/* More Menu */}
            <div className="relative group">
              <Button
                variant="ghost"
                size="sm"
                iconName="MoreHorizontal"
                iconSize={18}
                className="text-muted-foreground hover:text-foreground">

                More
              </Button>
              
              {/* Dropdown Menu */}
              <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                <div className="py-2">
                  {secondaryItems?.map((item) =>
                  <button
                    key={item?.path}
                    onClick={() => handleNavigation(item?.path)}
                    className={`w-full flex items-center space-x-3 px-4 py-2 text-sm transition-colors duration-150 ${
                    isActivePath(item?.path) ?
                    'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`
                    }>

                      <Icon name={item?.icon} size={16} strokeWidth={2} />
                      <span>{item?.name}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              variant="default"
              size="sm"
              iconName="Zap"
              iconPosition="left"
              iconSize={16}
              className="bg-gradient-primary hover:shadow-md">

              Get Premium
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              iconName={isMenuOpen ? "X" : "Menu"}
              iconSize={20}
              onClick={toggleMenu}
              className="text-muted-foreground hover:text-foreground" />

          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen &&
        <div className="lg:hidden border-t border-border bg-background">
            <div className="py-4 space-y-2">
              {/* Primary Navigation */}
              {navigationItems?.map((item) =>
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-all duration-200 ${
              isActivePath(item?.path) ?
              'bg-primary text-primary-foreground' :
              'text-muted-foreground hover:text-foreground hover:bg-muted'}`
              }>

                  <Icon name={item?.icon} size={20} strokeWidth={2} />
                  <span className="font-medium">{item?.name}</span>
                </button>
            )}

              {/* Divider */}
              <div className="border-t border-border my-4"></div>

              {/* Secondary Navigation */}
              {secondaryItems?.map((item) =>
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-all duration-200 ${
              isActivePath(item?.path) ?
              'bg-primary text-primary-foreground' :
              'text-muted-foreground hover:text-foreground hover:bg-muted'}`
              }>

                  <Icon name={item?.icon} size={20} strokeWidth={2} />
                  <span className="font-medium">{item?.name}</span>
                </button>
            )}

              {/* Mobile CTA */}
              <div className="pt-4">
                <Button
                variant="default"
                size="default"
                iconName="Zap"
                iconPosition="left"
                fullWidth
                className="bg-gradient-primary">

                  Get Premium Access
                </Button>
              </div>

              {/* Live Status */}
              <div className="flex items-center justify-center space-x-2 pt-4">
                <div className="w-2 h-2 bg-success rounded-full pulse-gentle"></div>
                <span className="text-xs font-mono text-success font-medium">Markets Live</span>
              </div>
            </div>
          </div>
        }
      </div>
    </header>);

};

export default Header;