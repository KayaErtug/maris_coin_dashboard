import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import ErrorBoundary from "@/components/ErrorBoundary";
import NotFound from "@/pages/NotFound";
import DashboardOverview from "@/pages/dashboard-overview";
import DailyTasksMissions from "@/pages/daily-tasks-missions";
import AuthenticationScreen from "@/pages/authentication-screen";
import UserProfileSettings from "@/pages/user-profile-settings";
import TokenPortfolioBalance from "@/pages/token-portfolio-balance";
import ReferralManagementHub from "@/pages/referral-management-hub";

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <RouterRoutes>
          <Route path="/" element={<AuthenticationScreen />} />
          <Route path="/dashboard-overview" element={<DashboardOverview />} />
          <Route path="/daily-tasks-missions" element={<DailyTasksMissions />} />
          <Route path="/authentication-screen" element={<AuthenticationScreen />} />
          <Route path="/user-profile-settings" element={<UserProfileSettings />} />
          <Route path="/token-portfolio-balance" element={<TokenPortfolioBalance />} />
          <Route path="/referral-management-hub" element={<ReferralManagementHub />} />
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
