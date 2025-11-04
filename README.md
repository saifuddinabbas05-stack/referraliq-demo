# ReferralIQ Demo UI

A professional demo UI for ReferralIQ - an AI-powered attorney referral network builder for Sabir Legal LLC.

## Overview

This is a **client demonstration application** showcasing the proposed ReferralIQ system architecture and workflow. It uses mock data throughout and is designed to visualize the value proposition of the platform.

## Features

- **Dashboard**: Overview of prospects, campaigns, and activity feed
- **Attorney Database**: Searchable spreadsheet view with 50 mock NJ attorneys
- **Campaign Generator**: Multi-step workflow for creating personalized email campaigns
- **Analytics Dashboard**: Performance metrics and engagement tracking

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **TanStack Table** (for spreadsheet interface)
- **Recharts** (for analytics charts)
- **Lucide React** (icons)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Dashboard (landing page)
│   ├── database/          # Attorney database spreadsheet
│   ├── campaigns/         # Campaign generator workflow
│   └── analytics/         # Analytics dashboard
├── components/
│   ├── ui/                # Reusable UI components
│   └── navigation.tsx     # Top navigation bar
└── lib/
    ├── types.ts           # TypeScript type definitions
    ├── utils.ts           # Utility functions
    └── mock-data.ts       # Mock data generator (50 attorneys)
```

## Demo Flow

The UI supports this demonstration narrative:

1. **Dashboard** - Shows new prospects, activity feed, and quick actions
2. **Attorney Database** - Browse all 50 attorneys with filtering and sorting
3. **Campaign Generator** - Select prospects → AI generates emails → Review & approve → Send
4. **Analytics** - Track responses, engagement metrics, and conversion funnel

## Key Features for Demo

### Attorney Database
- Sortable, filterable spreadsheet with 50 realistic NJ attorneys
- Detailed attorney profiles with practice areas, scores, and signals
- Status tracking (New Prospect, Contacted, Responded, etc.)

### Campaign Generator
- Select top prospects or use custom criteria
- AI-powered email generation with personalized content
- Review and edit interface with approval workflow
- Confirmation modal before sending

### Analytics Dashboard
- Key metrics: prospects, campaigns, response rate, partners
- Outreach activity chart (last 30 days)
- Response funnel visualization
- Recent responses table

## Mock Data

The application generates 50 realistic New Jersey attorneys with:
- Diverse names and law firms
- Practice areas: Family Law, Personal Injury, Real Estate, Criminal Defense, etc.
- Counties: Middlesex, Essex, Hudson, Bergen, Monmouth, etc.
- Referral probability scores (bell curve distribution, centered at 75)
- Various statuses and contact history
- Court appearances, caseload estimates, community connections

## Important Notes

- **No Backend**: Everything runs client-side with mock data
- **No Real APIs**: API calls are simulated with setTimeout delays
- **Demo Purpose**: Designed for client presentations, not production use
- **Mock Emails**: Email generation uses template-based content

## Customization

To customize for your demo:

1. **Colors/Branding**: Edit `src/app/globals.css` and component styles
2. **Mock Data**: Modify `src/lib/mock-data.ts` to adjust attorney profiles
3. **Email Templates**: Update templates in `generateEmailForAttorney()` function
4. **Metrics**: Adjust numbers in Analytics dashboard as needed

## Browser Support

Tested and optimized for:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Fast initial load (< 2s)
- Smooth interactions and transitions
- Efficient table rendering with 50+ rows
- No console errors or warnings

## Future Enhancements

For production version:
- Real backend API integration
- Actual AI email generation
- Email sending via SMTP/SendGrid
- User authentication
- Database persistence
- Advanced analytics and reporting

## License

Proprietary - Sabir Legal LLC

## Contact

For questions or customization requests, contact the development team.
