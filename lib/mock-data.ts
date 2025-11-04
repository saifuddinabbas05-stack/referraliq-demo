// Mock data generator for ReferralIQ Demo
import { Attorney, Activity, Campaign, PracticeArea, County, AttorneyStatus } from './types';

// Realistic NJ attorney names (diverse)
const firstNames = [
  'Sarah', 'Michael', 'Jennifer', 'David', 'Maria', 'James', 'Lisa', 'Robert',
  'Patricia', 'John', 'Linda', 'William', 'Barbara', 'Richard', 'Elizabeth',
  'Joseph', 'Susan', 'Thomas', 'Jessica', 'Christopher', 'Karen', 'Daniel',
  'Nancy', 'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald',
  'Ashley', 'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua',
  'Michelle', 'Kenneth', 'Carol', 'Kevin', 'Amanda', 'Brian', 'Melissa', 'George',
  'Deborah', 'Timothy', 'Stephanie', 'Ronald', 'Rebecca', 'Edward', 'Sharon'
];

const lastNames = [
  'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez',
  'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas',
  'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White',
  'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
  'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill',
  'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell',
  'Mitchell', 'Carter', 'Roberts', 'Gomez', 'Phillips', 'Evans', 'Turner'
];

// Realistic NJ law firm names
const firmTypes = [
  'Law Offices of',
  'Law Firm of',
  '& Associates',
  'Legal Group',
  'Law Group',
  'Attorneys at Law',
  'Legal Services',
  'P.C.',
  'LLC',
  'LLP'
];

const practiceAreas: PracticeArea[] = [
  'Family Law',
  'Personal Injury',
  'Real Estate',
  'Criminal Defense',
  'Corporate Law',
  'Immigration',
  'Estate Planning',
  'Employment Law'
];

const counties: County[] = [
  'Middlesex',
  'Essex',
  'Hudson',
  'Bergen',
  'Monmouth',
  'Union',
  'Morris',
  'Somerset'
];

const statuses: AttorneyStatus[] = [
  'New Prospect',
  'Contacted',
  'Opened',
  'Responded',
  'In Discussion',
  'Referral Partner',
  'Not Interested',
  'No Response'
];

// Generate a random name
function generateName(): string {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  return `${firstName} ${lastName}`;
}

// Generate a law firm name
function generateFirmName(attorneyName: string): string {
  const random = Math.random();
  const lastName = attorneyName.split(' ')[1];
  
  if (random < 0.3) {
    // Solo practitioner
    return `Law Offices of ${attorneyName}`;
  } else if (random < 0.5) {
    // Name + type
    return `${lastName} ${firmTypes[Math.floor(Math.random() * firmTypes.length)]}`;
  } else {
    // Partnership
    const partner2 = lastNames[Math.floor(Math.random() * lastNames.length)];
    return `${lastName} & ${partner2} ${firmTypes[Math.floor(Math.random() * firmTypes.length)]}`;
  }
}

// Generate practice areas (1-3 per attorney)
function generatePracticeAreas(): PracticeArea[] {
  const count = Math.random() < 0.3 ? 3 : Math.random() < 0.6 ? 2 : 1;
  const areas: PracticeArea[] = [];
  const available = [...practiceAreas];
  
  for (let i = 0; i < count; i++) {
    const index = Math.floor(Math.random() * available.length);
    areas.push(available[index]);
    available.splice(index, 1);
  }
  
  return areas;
}

// Generate score with bell curve distribution (centered around 75)
function generateScore(): number {
  // Box-Muller transform for normal distribution
  const u1 = Math.random();
  const u2 = Math.random();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  
  // Mean 75, standard deviation 10
  const score = Math.round(75 + z * 10);
  
  // Clamp between 45 and 98
  return Math.max(45, Math.min(98, score));
}

// Generate status with realistic distribution
function generateStatus(): AttorneyStatus {
  const random = Math.random();
  if (random < 0.60) return 'New Prospect';
  if (random < 0.75) return 'Contacted';
  if (random < 0.82) return 'Opened';
  if (random < 0.88) return 'Responded';
  if (random < 0.92) return 'In Discussion';
  if (random < 0.96) return 'Referral Partner';
  return 'Not Interested';
}

// Generate last contact date
function generateLastContact(status: AttorneyStatus): Date | null {
  if (status === 'New Prospect') return null;
  
  const daysAgo = Math.floor(Math.random() * 30) + 1;
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date;
}

// Generate 50 attorneys
export function generateAttorneys(): Attorney[] {
  const attorneys: Attorney[] = [];
  const usedNames = new Set<string>();
  
  for (let i = 0; i < 50; i++) {
    let name = generateName();
    // Ensure unique names
    while (usedNames.has(name)) {
      name = generateName();
    }
    usedNames.add(name);
    
    const status = generateStatus();
    const score = generateScore();
    
    attorneys.push({
      id: `attorney-${i + 1}`,
      name,
      lawFirm: generateFirmName(name),
      practiceAreas: generatePracticeAreas(),
      county: counties[Math.floor(Math.random() * counties.length)],
      score,
      status,
      email: `${name.toLowerCase().replace(' ', '.')}@lawfirm.com`,
      phone: `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
      lastContact: generateLastContact(status),
      courtAppearances: Math.floor(Math.random() * 50) + 5,
      estimatedCaseload: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)] as 'Low' | 'Medium' | 'High',
      communityConnections: Math.random() > 0.4,
      isFavorite: Math.random() > 0.9
    });
  }
  
  // Sort by score descending
  return attorneys.sort((a, b) => b.score - a.score);
}

// Generate recent activities
export function generateActivities(): Activity[] {
  const activities: Activity[] = [
    {
      id: 'activity-1',
      type: 'email_opened',
      attorneyName: 'Jane Smith',
      message: 'Jane Smith opened email',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    },
    {
      id: 'activity-2',
      type: 'email_responded',
      attorneyName: 'Michael Chen',
      message: 'Michael Chen responded to outreach',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000) // 5 hours ago
    },
    {
      id: 'activity-3',
      type: 'new_prospect',
      attorneyName: 'Sarah Johnson',
      message: 'New prospect scored 94: Sarah Johnson',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000) // 1 day ago
    },
    {
      id: 'activity-4',
      type: 'campaign_sent',
      message: "Campaign 'October Batch' sent to 25 attorneys",
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
    },
    {
      id: 'activity-5',
      type: 'meeting_scheduled',
      attorneyName: 'David Rodriguez',
      message: 'Meeting scheduled with David Rodriguez',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
    },
    {
      id: 'activity-6',
      type: 'email_opened',
      attorneyName: 'Maria Garcia',
      message: 'Maria Garcia opened email',
      timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) // 4 days ago
    },
    {
      id: 'activity-7',
      type: 'new_prospect',
      attorneyName: 'James Wilson',
      message: 'New prospect scored 87: James Wilson',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) // 5 days ago
    }
  ];
  
  return activities;
}

// Generate campaigns
export function generateCampaigns(): Campaign[] {
  return [
    {
      id: 'campaign-1',
      name: 'October Batch',
      dateSent: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      emailsSent: 25,
      opened: 16,
      responded: 5,
      status: 'Active'
    },
    {
      id: 'campaign-2',
      name: 'September Follow-ups',
      dateSent: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      emailsSent: 18,
      opened: 12,
      responded: 4,
      status: 'Active'
    },
    {
      id: 'campaign-3',
      name: 'High Priority Prospects',
      dateSent: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      emailsSent: 24,
      opened: 14,
      responded: 3,
      status: 'Completed'
    }
  ];
}

// Generate email for an attorney
export function generateEmailForAttorney(attorney: Attorney): string {
  const templates = [
    `Dear ${attorney.name.split(' ')[0]},

I hope this email finds you well. My name is Hatim Sabir, and I'm a partner at Sabir Legal LLC in ${attorney.county} County.

I noticed your excellent work in ${attorney.practiceAreas[0].toLowerCase()} and wanted to reach out about a potential referral partnership. We frequently receive cases outside our primary practice areas, and I believe we could establish a mutually beneficial relationship.

Given your strong presence in ${attorney.county} County and your expertise in ${attorney.practiceAreas[0].toLowerCase()}, I think there could be significant value in connecting. I'd love to schedule a brief 15-minute call to explore how we might support each other's practices.

Would you be available for a quick conversation next week? You can book directly on my calendar: [calendar link]

Best regards,
Hatim Sabir
Partner, Sabir Legal LLC
hatim@sabirlegal.com
(732) 555-0100`,

    `Hi ${attorney.name.split(' ')[0]},

I'm reaching out from Sabir Legal LLC - we're a ${attorney.county} County-based firm that specializes in complementary practice areas to yours.

I've been impressed by your track record in ${attorney.practiceAreas[0].toLowerCase()}, and I think there's an opportunity for us to refer cases to each other. We often get inquiries for ${attorney.practiceAreas[0].toLowerCase()} matters that would be perfect for your practice.

I'd love to grab a quick coffee or jump on a call to discuss how we might work together. Are you available for a 15-minute conversation this week or next?

Looking forward to connecting,
Hatim Sabir
Sabir Legal LLC
hatim@sabirlegal.com`,

    `Dear ${attorney.name.split(' ')[0]},

I came across your profile and was particularly interested in your work with ${attorney.practiceAreas[0].toLowerCase()} cases in ${attorney.county} County.

At Sabir Legal LLC, we're building a network of trusted attorneys across New Jersey to ensure our clients always get the best representation, even when cases fall outside our expertise. Your background and reputation make you an ideal potential partner.

Would you be open to a brief introductory call? I'd love to learn more about your practice and share how we might support each other with referrals.

Please let me know if you have 15 minutes in the coming week.

Best,
Hatim Sabir
Partner, Sabir Legal LLC`
  ];

  return templates[Math.floor(Math.random() * templates.length)];
}

// Generate reasoning for email
export function generateEmailReasoning(attorney: Attorney): string[] {
  const reasons: string[] = [];
  
  reasons.push(`${attorney.name} practices ${attorney.practiceAreas[0].toLowerCase()} (non-competitive with Sabir Legal)`);
  
  if (attorney.courtAppearances > 20) {
    reasons.push(`High court activity (${attorney.courtAppearances} appearances) suggests active practice`);
  }
  
  if (attorney.estimatedCaseload === 'High') {
    reasons.push('High caseload indicates likely overflow referral opportunities');
  } else if (attorney.estimatedCaseload === 'Medium') {
    reasons.push('Moderate caseload suggests capacity for referrals');
  }
  
  if (attorney.communityConnections) {
    reasons.push('Strong community connections increase referral network value');
  }
  
  reasons.push(`Located in ${attorney.county} County - overlapping geographic market`);
  
  if (attorney.score >= 85) {
    reasons.push('High compatibility score based on practice profile analysis');
  }
  
  return reasons;
}

// Singleton instances
let attorneysInstance: Attorney[] | null = null;
let activitiesInstance: Activity[] | null = null;
let campaignsInstance: Campaign[] | null = null;

export function getAttorneys(): Attorney[] {
  if (!attorneysInstance) {
    attorneysInstance = generateAttorneys();
  }
  return attorneysInstance;
}

export function getActivities(): Activity[] {
  if (!activitiesInstance) {
    activitiesInstance = generateActivities();
  }
  return activitiesInstance;
}

export function getCampaigns(): Campaign[] {
  if (!campaignsInstance) {
    campaignsInstance = generateCampaigns();
  }
  return campaignsInstance;
}
