'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getAttorneys, getActivities, getCampaigns } from '@/lib/mock-data';
import { formatRelativeTime, getScoreColor } from '@/lib/utils';
import { Target, Database, Mail, TrendingUp, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const attorneys = getAttorneys();
  const activities = getActivities();
  const campaigns = getCampaigns();
  
  // Get top 5 prospects
  const topProspects = attorneys.slice(0, 5);
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl xl:mr-72">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back, Hatim. Here's what's happening with your referral network.</p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Quick Actions */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/campaigns">
                <Button className="w-full justify-start gap-2 h-auto py-4" size="lg">
                  <Target className="h-5 w-5" />
                  <span className="text-base">Generate New Campaign</span>
                </Button>
              </Link>
              <Link href="/database">
                <Button variant="outline" className="w-full justify-start gap-2" size="lg">
                  <Database className="h-4 w-4" />
                  View All Prospects
                </Button>
              </Link>
              <Link href="/analytics">
                <Button variant="outline" className="w-full justify-start gap-2" size="lg">
                  <Mail className="h-4 w-4" />
                  Check Responses
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Campaign Status Cards */}
          <div className="mt-6 space-y-4">
            <h3 className="text-sm font-semibold text-gray-700">Active Campaigns</h3>
            {campaigns.filter(c => c.status === 'Active').map((campaign) => (
              <Card key={campaign.id} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">{campaign.name}</h4>
                      <p className="text-xs text-gray-500">{formatRelativeTime(campaign.dateSent)}</p>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Active
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Sent: {campaign.emailsSent}</span>
                      <span className="text-gray-600">Opened: {campaign.opened}</span>
                      <span className="text-gray-600">Responded: {campaign.responded}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${(campaign.responded / campaign.emailsSent) * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500">
                      {Math.round((campaign.responded / campaign.emailsSent) * 100)}% response rate
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Center Column - Recent Activity */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div key={activity.id} className="flex gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                    <div className="flex-shrink-0 w-2 h-2 mt-2 rounded-full bg-blue-600" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{formatRelativeTime(activity.timestamp)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Top Prospects */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>High-Priority Prospects</CardTitle>
              <Link href="/database">
                <Button variant="ghost" size="sm" className="gap-1">
                  View All
                  <ArrowRight className="h-3 w-3" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topProspects.map((attorney) => (
                  <div key={attorney.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-900 truncate">{attorney.name}</h4>
                        <p className="text-sm text-gray-500 truncate">{attorney.lawFirm}</p>
                      </div>
                      <Badge className={getScoreColor(attorney.score)}>
                        {attorney.score}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {attorney.practiceAreas.slice(0, 2).map((area) => (
                        <Badge key={area} variant="secondary" className="text-xs">
                          {area}
                        </Badge>
                      ))}
                      {attorney.practiceAreas.length > 2 && (
                        <Badge variant="secondary" className="text-xs">
                          +{attorney.practiceAreas.length - 2}
                        </Badge>
                      )}
                    </div>
                    <Link href="/campaigns">
                      <Button size="sm" variant="outline" className="w-full gap-2">
                        <Mail className="h-3 w-3" />
                        Generate Email
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Prospects</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{attorneys.length}</p>
                <p className="text-xs text-green-600 mt-1">+12 this week</p>
              </div>
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Database className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Campaigns Sent</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{campaigns.length}</p>
                <p className="text-xs text-gray-500 mt-1">67 total emails</p>
              </div>
              <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Mail className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Response Rate</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">18%</p>
                <p className="text-xs text-gray-500 mt-1">Industry avg: 15%</p>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Referral Partners</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">12</p>
                <p className="text-xs text-green-600 mt-1">8 active</p>
              </div>
              <div className="h-12 w-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <Target className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
