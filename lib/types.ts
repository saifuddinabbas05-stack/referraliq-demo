// Core TypeScript types for ReferralIQ Demo

export type PracticeArea = 
  | 'Family Law'
  | 'Personal Injury'
  | 'Real Estate'
  | 'Criminal Defense'
  | 'Corporate Law'
  | 'Immigration'
  | 'Estate Planning'
  | 'Employment Law';

export type County = 
  | 'Middlesex'
  | 'Essex'
  | 'Hudson'
  | 'Bergen'
  | 'Monmouth'
  | 'Union'
  | 'Morris'
  | 'Somerset';

export type AttorneyStatus = 
  | 'New Prospect'
  | 'Contacted'
  | 'Opened'
  | 'Responded'
  | 'In Discussion'
  | 'Referral Partner'
  | 'Not Interested'
  | 'No Response';

export type EmailStatus = 
  | 'Needs Review'
  | 'Approved'
  | 'Rejected'
  | 'Edited';

export interface Attorney {
  id: string;
  name: string;
  lawFirm: string;
  practiceAreas: PracticeArea[];
  county: County;
  score: number;
  status: AttorneyStatus;
  email: string;
  phone: string;
  lastContact: Date | null;
  courtAppearances: number;
  estimatedCaseload: 'Low' | 'Medium' | 'High';
  communityConnections: boolean;
  isFavorite: boolean;
}

export interface Activity {
  id: string;
  type: 'email_opened' | 'email_responded' | 'new_prospect' | 'campaign_sent' | 'meeting_scheduled';
  attorneyName?: string;
  message: string;
  timestamp: Date;
}

export interface Campaign {
  id: string;
  name: string;
  dateSent: Date;
  emailsSent: number;
  opened: number;
  responded: number;
  status: 'Draft' | 'Sent' | 'Active' | 'Completed';
}

export interface GeneratedEmail {
  id: string;
  attorneyId: string;
  attorneyName: string;
  lawFirm: string;
  score: number;
  subject: string;
  body: string;
  reasoning: string[];
  status: EmailStatus;
}

export interface AnalyticsMetrics {
  totalProspects: number;
  newThisWeek: number;
  campaignsSent: number;
  totalEmails: number;
  responseRate: number;
  industryAvgResponseRate: number;
  referralPartners: number;
  activePartners: number;
}
