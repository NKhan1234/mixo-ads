"use client";

import { useState, useMemo } from "react";
import useSWR from "swr";
import {
  Search,
  Filter,
  Target,
  Eye,
  MousePointer2,
  DollarSign,
  AlertCircle,
} from "lucide-react";
import { Sidebar } from "lucide-react";
import { MetricCard } from "../components/metric-cards";
import { PerformanceChart } from "../components/performance-chart";
import { CampaignTable } from "../components/campaign-table";
import { fetcher } from "../lib/fetcher";

const BASE_URL = "https://mixo-fe-backend-task.vercel.app";

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const {
    data: campaignsData,
    error: campaignsError,
    isLoading: campaignsLoading,
  } = useSWR(`${BASE_URL}/api/campaigns`, fetcher, {
    shouldRetryOnError: false,
  });

  const {
    data: statsData,
    error: statsError,
    isLoading: statsLoading,
  } = useSWR(`${BASE_URL}/api/stats`, fetcher, { shouldRetryOnError: false });

  const {
    data: overviewData,
    error: overviewError,
    isLoading: overviewLoading,
  } = useSWR(`${BASE_URL}/api/overview`, fetcher, {
    shouldRetryOnError: false,
  });

  const campaigns = campaignsData || [];
  const stats = statsData || {};
  const overview = overviewData || [];

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((c) => {
      const matchesSearch = c.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || c.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [campaigns, searchTerm, statusFilter]);

  const hasError = campaignsError || statsError || overviewError;

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8 bg-muted/30 min-h-screen transition-all">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Campaign Monitor
            </h1>
            <p className="text-muted-foreground">
              Monitor and manage your active marketing campaigns.
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 text-success text-sm font-medium border border-success/20">
            <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
            Live Updates
          </div>
        </header>

        {hasError && (
          <div className="dashboard-card p-4 mb-6 border-destructive bg-destructive/5 text-destructive">
            <h3 className="font-semibold flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Connection Error
            </h3>
            <p className="text-sm mt-1">
              Failed to fetch the latest campaign data. Please try refreshing
              the page.
            </p>
          </div>
        )}

        <div className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
          <MetricCard
            title="Total Spend"
            value={`$${(stats.totalSpend || 0).toLocaleString()}`}
            trend={{ value: 12, label: "vs last month", isPositive: true }}
            icon={DollarSign}
          />
          <MetricCard
            title="Impressions"
            value={(stats.totalImpressions || 0).toLocaleString()}
            trend={{ value: 8, label: "vs last month", isPositive: true }}
            icon={Eye}
          />
          <MetricCard
            title="Clicks"
            value={(stats.totalClicks || 0).toLocaleString()}
            trend={{ value: 5, label: "vs last month", isPositive: false }}
            icon={MousePointer2}
          />
          <MetricCard
            title="Avg. CTR"
            value={`${((stats.avgCtr || 0) * 100).toFixed(2)}%`}
            trend={{ value: 2, label: "vs last month", isPositive: true }}
            icon={Target}
          />
        </div>

        <div className="mb-6">
          <PerformanceChart data={overview} isLoading={overviewLoading} />
        </div>

        <div className="dashboard-card p-4 md:p-6 overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-semibold">Campaigns</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Manage and monitor your active campaigns
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search campaigns..."
                  className="dashboard-input pl-9 w-full sm:w-64 focus:ring-2 focus:ring-primary/20 outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <select
                  className="dashboard-input pl-9 w-full sm:w-40 focus:ring-2 focus:ring-primary/20 outline-none appearance-none"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
          </div>

          <CampaignTable
            campaigns={filteredCampaigns}
            isLoading={campaignsLoading}
          />
        </div>
      </main>
    </div>
  );
}
