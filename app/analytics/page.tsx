'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getAttorneys, getCampaigns } from '@/lib/mock-data';
import { formatRelativeTime } from '@/lib/utils';
import { 
  TrendingUp, 
  Users, 
  Mail, 
  Target,
  ArrowUp,
  ArrowDown,
  Eye
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export default function Analytics() {
  const attorneys = getAttorneys();
  const campaigns = getCampaigns();

  // Mock data for charts
  const outreachData = [
    { date: 'Sep 1', emails: 0 },
    { date: 'Sep 8', emails: 0 },
    { date: 'Sep 15', emails: 18 },
    { date: 'Sep 22', emails: 2 },
    { date: 'Sep 29', emails: 24 },
    { date: 'Oct 6', emails: 3 },
    { date: 'Oct 13', emails: 25 },
    { date: 'Oct 20', emails: 5 },
  ];

  const funnelData = [
    { stage: 'Emails Sent', count: 67, percentage: 100 },
    { stage: 'Opened', count: 42, percentage: 63 },
    { stage: 'Responded', count: 12, percentage: 18 },
    { stage: 'Meetings', count: 5, percentage: 7 },
    { stage: 'Partners', count: 2, percentage: 3 },
  ];

  const recentResponses = [
    {
      id: 1,
      attorney: 'Michael Chen',
      date: new Date(Date.now() - 5 * 60 * 60 * 1000),
      type: 'Positive',
      status: 'Meeting Scheduled',
    },
    {
      id: 2,
      attorney: 'Sarah Johnson',
      date: new Date(Date.now() - 24 * 60 * 60 * 1000),
      type: 'Interested',
      status: 'Follow-up Needed',
    },
    {
      id: 3,
      attorney: 'David Rodriguez',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      type: 'Positive',
      status: 'In Discussion',
    },
    {
      id: 4,
      attorney: 'Maria Garcia',
      date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      type: 'Neutral',
      status: 'Responded',
    },
    {
      id: 5,
      attorney: 'James Wilson',
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      type: 'Positive',
      status: 'Referral Partner',
    },
  ];

  const totalEmails = campaigns.reduce((sum, c) => sum + c.emailsSent, 0);
  const totalOpened = campaigns.reduce((sum, c) => sum + c.opened, 0);
  const totalResponded = campaigns.reduce((sum, c) => sum + c.responded, 0);
  const responseRate = totalEmails > 0 ? Math.round((totalResponded / totalEmails) * 100) : 0;
  const openRate = totalEmails > 0 ? Math.round((totalOpened / totalEmails) * 100) : 0;

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl xl:mr-72">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
        <p className="text-gray-500 mt-1">Track your outreach performance and engagement metrics</p>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Prospects</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{attorneys.length}</p>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-green-600 font-medium">+12 this week</span>
                </div>
              </div>
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Campaigns Sent</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{campaigns.length}</p>
                <p className="text-sm text-gray-500 mt-2">{totalEmails} total emails</p>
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
                <p className="text-3xl font-bold text-gray-900 mt-2">{responseRate}%</p>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-gray-500">Industry avg: 15%</span>
                </div>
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
                <p className="text-3xl font-bold text-gray-900 mt-2">12</p>
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-sm text-green-600 font-medium">8 active</span>
                </div>
              </div>
              <div className="h-12 w-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <Target className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Outreach Activity Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Outreach Activity (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={outreachData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                <YAxis stroke="#6b7280" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="emails"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={{ fill: '#2563eb', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Response Funnel Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Response Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={funnelData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" fontSize={12} />
                <YAxis dataKey="stage" type="category" stroke="#6b7280" fontSize={12} width={100} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                  }}
                />
                <Bar dataKey="count" fill="#2563eb" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-5 gap-2 text-center">
              {funnelData.map((item) => (
                <div key={item.stage}>
                  <div className="text-xs text-gray-500">{item.stage}</div>
                  <div className="text-sm font-semibold text-gray-900">{item.percentage}%</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">Open Rate</p>
              <p className="text-4xl font-bold text-blue-600">{openRate}%</p>
              <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${openRate}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">{totalOpened} of {totalEmails} emails opened</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">Meetings Scheduled</p>
              <p className="text-4xl font-bold text-green-600">5</p>
              <div className="mt-4">
                <Badge className="bg-green-100 text-green-800">
                  3 this week
                </Badge>
              </div>
              <p className="text-xs text-gray-500 mt-2">7% conversion rate</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">Avg. Response Time</p>
              <p className="text-4xl font-bold text-purple-600">2.3</p>
              <p className="text-sm text-gray-600 mt-1">days</p>
              <div className="mt-4 flex items-center justify-center gap-1">
                <ArrowDown className="h-4 w-4 text-green-600" />
                <span className="text-xs text-green-600">Faster than last month</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Responses Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Responses</CardTitle>
          <Button variant="outline" size="sm">View All Responses</Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Attorney</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Date</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Response Type</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-700 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentResponses.map((response) => (
                  <tr key={response.id} className="hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <span className="font-medium text-gray-900">{response.attorney}</span>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">
                      {formatRelativeTime(response.date)}
                    </td>
                    <td className="py-4 px-4">
                      <Badge
                        className={
                          response.type === 'Positive'
                            ? 'bg-green-100 text-green-800'
                            : response.type === 'Interested'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                        }
                      >
                        {response.type}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant="secondary">{response.status}</Badge>
                    </td>
                    <td className="py-4 px-4">
                      <Button variant="ghost" size="sm" className="gap-2">
                        <Eye className="h-4 w-4" />
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
