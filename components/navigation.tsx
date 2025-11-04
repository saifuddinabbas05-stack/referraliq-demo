'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { 
  Home, 
  Database, 
  Mail, 
  BarChart3, 
  Bell, 
  Settings, 
  User,
  Sparkles,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/database', label: 'Attorney Database', icon: Database },
  { href: '/campaigns', label: 'Campaigns', icon: Mail },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
];

export function Navigation() {
  const pathname = usePathname();
  const [statsOpen, setStatsOpen] = useState(true);

  useEffect(() => {
    try {
      const v = localStorage.getItem('riq-stats-open');
      if (v !== null) setStatsOpen(v === '1');
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('riq-stats-open', statsOpen ? '1' : '0');
    } catch {}
  }, [statsOpen]);

  return (
    <nav className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 text-blue-600">
              <Sparkles className="h-6 w-6" />
              <span className="text-xl font-bold">ReferralIQ</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Settings */}
            <button className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors">
              <Settings className="h-5 w-5" />
            </button>

            {/* User Profile */}
            <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
              <div className="hidden sm:block text-right">
                <div className="text-sm font-medium text-gray-900">Hatim Sabir</div>
                <div className="text-xs text-gray-500">Partner</div>
              </div>
              <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-medium">
                <User className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Side Metrics Panel - Always visible on desktop */}
      <div className="hidden xl:block fixed right-4 top-20">
        {statsOpen ? (
          <div className="w-64 space-y-3">
            <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-gray-900">Quick Stats</h3>
                <button
                  aria-label="Hide Quick Stats"
                  className="p-1 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                  onClick={() => setStatsOpen(false)}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="text-xs text-gray-500">New Prospects This Week</div>
                  <div className="text-2xl font-bold text-gray-900">52</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Active Campaigns</div>
                  <div className="text-2xl font-bold text-blue-600">3</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Response Rate</div>
                  <div className="text-2xl font-bold text-green-600">18%</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Referral Partners</div>
                  <div className="text-2xl font-bold text-gray-900">12</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <button
            aria-label="Show Quick Stats"
            className="bg-white rounded-full border border-gray-200 shadow-sm px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
            onClick={() => setStatsOpen(true)}
          >
            <ChevronLeft className="h-4 w-4 text-gray-600" />
            Quick Stats
          </button>
        )}
      </div>
    </nav>
  );
}
