import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Get color classes based on score
export function getScoreColor(score: number): string {
  if (score >= 90) return 'bg-green-100 text-green-800 border-green-200';
  if (score >= 80) return 'bg-blue-100 text-blue-800 border-blue-200';
  if (score >= 70) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
  if (score >= 60) return 'bg-orange-100 text-orange-800 border-orange-200';
  return 'bg-gray-100 text-gray-800 border-gray-200';
}

// Get color classes based on status
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    'New Prospect': 'bg-blue-100 text-blue-800',
    'Contacted': 'bg-purple-100 text-purple-800',
    'Opened': 'bg-indigo-100 text-indigo-800',
    'Responded': 'bg-green-100 text-green-800',
    'In Discussion': 'bg-teal-100 text-teal-800',
    'Referral Partner': 'bg-emerald-100 text-emerald-800',
    'Not Interested': 'bg-red-100 text-red-800',
    'No Response': 'bg-gray-100 text-gray-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

// Format date for display
export function formatDate(date: Date | null): string {
  if (!date) return 'Never';
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Format relative time
export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// Simulate API delay
export function simulateDelay(ms: number = 1000): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
