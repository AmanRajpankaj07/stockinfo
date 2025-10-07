import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import UserProfileCenter from './pages/user-profile-center';
import CategoryLandingPages from './pages/category-landing-pages';
import AdminCommandCenter from './pages/admin-command-center';
import ArticleDetailPages from './pages/article-detail-pages';
import MarketDashboard from './pages/market-dashboard';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AdminCommandCenter />} />
        <Route path="/user-profile-center" element={<UserProfileCenter />} />
        <Route path="/category-landing-pages" element={<CategoryLandingPages />} />
        <Route path="/admin-command-center" element={<AdminCommandCenter />} />
        <Route path="/article-detail-pages" element={<ArticleDetailPages />} />
        <Route path="/market-dashboard" element={<MarketDashboard />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
