// pages/referral-management-hub/index.jsx


import React, { useState } from "react";
import NavigationHeader from "../../components/ui/NavigationHeader";
import DesktopSidebarNavigation from "../../components/ui/DesktopSidebarNavigation";
import MobileTabNavigation from "../../components/ui/MobileTabNavigation";

import ReferralStatsCard from "./components/ReferralStatsCard";
import ReferralLinkGenerator from "./components/ReferralLinkGenerator";
import ReferralTreeVisualization from "./components/ReferralTreeVisualization";
import ReferredUsersList from "./components/ReferredUsersList";
import ReferralMilestones from "./components/ReferralMilestones";

import Icon from "../../components/AppIcon";
import Button from "../../components/ui/Button";

const ReferralManagementHub = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedUser, setSelectedUser] = useState(null);

  const currentUser = {
    name: "Haldun Aydogdu",
    email: "haldun31448@gmail.com",
    referralCode: "id0000001",
  };

  const notifications = [
    {
      title: "New Referral",
      message: "Sarah joined using your link",
      time: "2 minutes ago",
      read: false,
    },
    {
      title: "Milestone Achieved",
      message: "You've reached 10 referrals!",
      time: "1 hour ago",
      read: false,
    },
    {
      title: "Tokens Earned",
      message: "500 tokens from referral activity",
      time: "3 hours ago",
      read: true,
    },
  ];

  const referralStats = {
    totalReferrals: 24,
    activeReferrals: 18,
    totalEarnings: 12500,
    monthlyGrowth: 15.2,
  };

  const referralTreeData = {
    id: "user-1",
    name: "Haldun Aydogdu",
    tokensEarned: 12500,
    isActive: true,
    children: [
      {
        id: "user-2",
        name: "Sarah Wilson",
        tokensEarned: 2500,
        isActive: true,
        children: [
          {
            id: "user-3",
            name: "Mike Chen",
            tokensEarned: 1200,
            isActive: true,
            children: [],
          },
          {
            id: "user-4",
            name: "Lisa Park",
            tokensEarned: 800,
            isActive: false,
            children: [],
          },
        ],
      },
      {
        id: "user-5",
        name: "David Brown",
        tokensEarned: 3200,
        isActive: true,
        children: [
          {
            id: "user-6",
            name: "Emma Davis",
            tokensEarned: 1500,
            isActive: true,
            children: [],
          },
        ],
      },
      {
        id: "user-7",
        name: "John Smith",
        tokensEarned: 1800,
        isActive: true,
        children: [],
      },
    ],
  };

  const referredUsers = [
    {
      id: "user-2",
      name: "Sarah Wilson",
      level: 1,
      joinDate: "2024-01-15",
      tokensEarned: 2500,
      estimatedValue: 125.0,
      isActive: true,
      referralsCount: 2,
    },
    {
      id: "user-5",
      name: "David Brown",
      level: 1,
      joinDate: "2024-01-10",
      tokensEarned: 3200,
      estimatedValue: 160.0,
      isActive: true,
      referralsCount: 1,
    },
    {
      id: "user-7",
      name: "John Smith",
      level: 1,
      joinDate: "2024-01-20",
      tokensEarned: 1800,
      estimatedValue: 90.0,
      isActive: true,
      referralsCount: 0,
    },
    {
      id: "user-3",
      name: "Mike Chen",
      level: 2,
      joinDate: "2024-01-18",
      tokensEarned: 1200,
      estimatedValue: 60.0,
      isActive: true,
      referralsCount: 0,
    },
    {
      id: "user-4",
      name: "Lisa Park",
      level: 2,
      joinDate: "2024-01-22",
      tokensEarned: 800,
      estimatedValue: 40.0,
      isActive: false,
      referralsCount: 0,
    },
    {
      id: "user-6",
      name: "Emma Davis",
      level: 2,
      joinDate: "2024-01-25",
      tokensEarned: 1500,
      estimatedValue: 75.0,
      isActive: true,
      referralsCount: 0,
    },
  ];

  const milestones = [
    {
      id: 1,
      title: "First Steps",
      target: 5,
      claimed: true,
      rewards: [
        { type: "tokens", amount: 500, icon: "Coins" },
        { type: "badge", amount: 1, icon: "Award" },
      ],
    },
    {
      id: 2,
      title: "Growing Network",
      target: 10,
      claimed: true,
      rewards: [
        { type: "tokens", amount: 1000, icon: "Coins" },
        { type: "multiplier", amount: "1.2x", icon: "TrendingUp" },
      ],
    },
    {
      id: 3,
      title: "Community Builder",
      target: 25,
      claimed: false,
      rewards: [
        { type: "tokens", amount: 2500, icon: "Coins" },
        { type: "exclusive access", amount: 1, icon: "Crown" },
      ],
    },
    {
      id: 4,
      title: "Network Master",
      target: 50,
      claimed: false,
      rewards: [
        { type: "tokens", amount: 5000, icon: "Coins" },
        { type: "NFT", amount: 1, icon: "Image" },
      ],
    },
  ];

  const handleLogout = () => {
    console.log("User logged out");
  };

  const handleShare = (platform) => {
    console.log(`Shared on ${platform}`);
  };

  const handleNodeClick = (node) => {
    setSelectedUser(node);
    console.log("Selected node:", node);
  };

  const handleUserClick = (user) => {
    setSelectedUser(user);
    console.log("Selected user:", user);
  };

  const handleClaimReward = (milestone) => {
    console.log("Claiming reward for milestone:", milestone);
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: "LayoutDashboard" },
    { id: "tree", label: "Network Tree", icon: "GitBranch" },
    { id: "users", label: "User List", icon: "Users" },
    { id: "milestones", label: "Milestones", icon: "Target" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <NavigationHeader
        user={currentUser}
        onLogout={handleLogout}
        notifications={notifications}
      />
      {/* Desktop Sidebar */}
      <DesktopSidebarNavigation
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      {/* Main Content */}
      <main
        className={`pt-16 pb-20 lg:pb-6 transition-all duration-300 ${
          sidebarCollapsed ? "lg:ml-16" : "lg:ml-60"
        }`}
      >
        <div className="p-4 lg:p-6 space-y-6">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Referral Management Hub
              </h1>
              <p className="text-muted-foreground">
                Track your network, share your link, and earn rewards
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" iconName="Download" iconPosition="left">
                Export Data
              </Button>
              <Button variant="default" iconName="Share" iconPosition="left">
                Share Link
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <ReferralStatsCard
              title="Total Referrals"
              value={referralStats?.totalReferrals}
              subtitle="All time referrals"
              icon="Users"
              trend="up"
              trendValue="+3 this week"
              color="primary"
            />
            <ReferralStatsCard
              title="Active Referrals"
              value={referralStats?.activeReferrals}
              subtitle="Currently active users"
              icon="UserCheck"
              trend="up"
              trendValue="+2 this week"
              color="success"
            />
            <ReferralStatsCard
              title="Total Earnings"
              value={`${referralStats?.totalEarnings?.toLocaleString()}`}
              subtitle="Tokens earned from referrals"
              icon="Coins"
              trend="up"
              trendValue="+500 today"
              color="warning"
            />
            <ReferralStatsCard
              title="Monthly Growth"
              value={`${referralStats?.monthlyGrowth}%`}
              subtitle="Referral growth rate"
              icon="TrendingUp"
              trend="up"
              trendValue="+2.1% vs last month"
              color="secondary"
            />
          </div>

          {/* Referral Link Generator */}
          <ReferralLinkGenerator
            referralCode={currentUser?.referralCode}
            onShare={handleShare}
          />

          {/* Tab Navigation */}
          <div className="bg-card rounded-xl border border-border p-1">
            <div className="flex space-x-1 overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth whitespace-nowrap ${
                    activeTab === tab?.id
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === "overview" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ReferralTreeVisualization
                  treeData={referralTreeData}
                  onNodeClick={handleNodeClick}
                />
                <ReferralMilestones
                  currentReferrals={referralStats?.totalReferrals}
                  milestones={milestones}
                  onClaimReward={handleClaimReward}
                />
              </div>
            )}

            {activeTab === "tree" && (
              <ReferralTreeVisualization
                treeData={referralTreeData}
                onNodeClick={handleNodeClick}
              />
            )}

            {activeTab === "users" && (
              <ReferredUsersList
                users={referredUsers}
                onUserClick={handleUserClick}
              />
            )}

            {activeTab === "milestones" && (
              <ReferralMilestones
                currentReferrals={referralStats?.totalReferrals}
                milestones={milestones}
                onClaimReward={handleClaimReward}
              />
            )}
          </div>

          {/* Selected User Details */}
          {selectedUser && (
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-foreground">
                  User Details
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSelectedUser(null)}
                  className="w-8 h-8"
                >
                  <Icon name="X" size={16} />
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                      <span className="text-white font-medium">
                        {selectedUser?.name?.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground">
                        {selectedUser?.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Level {selectedUser?.level || 1} Referral
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">
                        Tokens Earned:
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        {selectedUser?.tokensEarned?.toLocaleString()} tokens
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Status:</span>
                      <span
                        className={`text-sm font-medium ${
                          selectedUser?.isActive ? "text-success" : "text-muted-foreground"
                        }`}
                      >
                        {selectedUser?.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                    {selectedUser?.joinDate && (
                      <div className="flex justify-between">
                        <span className="text-sm text-muted-foreground">Join Date:</span>
                        <span className="text-sm font-medium text-foreground">
                          {new Date(selectedUser.joinDate)?.toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <h5 className="text-sm font-semibold text-foreground">Quick Actions</h5>
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                      iconName="MessageCircle"
                      iconPosition="left"
                    >
                      Send Message
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                      iconName="Gift"
                      iconPosition="left"
                    >
                      Send Bonus
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      fullWidth
                      iconName="BarChart3"
                      iconPosition="left"
                    >
                      View Analytics
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      {/* Mobile Tab Navigation */}
      <MobileTabNavigation />
    </div>
  );
};

export default ReferralManagementHub;
