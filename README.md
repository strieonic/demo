# Smart Structure AI

Professional AI-powered land feasibility and construction planning analysis platform for civil engineers and real estate developers.

## Overview

Smart Structure AI is a production-grade SaaS platform that combines civil engineering analysis, urban zoning intelligence, and AI-driven structural insights to help developers and engineers make data-driven construction and land investment decisions.

### Core Features

- **Feasibility Analysis**: Calculate buildable envelope, FSI utilization, ground coverage, and parking requirements
- **AI Engineering Insights**: Claude AI provides foundation recommendations and structural analysis based on soil types
- **Financial Analysis**: ROI calculations, investment breakdowns, and market value projections
- **Vastu Analysis**: Traditional orientation recommendations for optimal property layout
- **PDF Reports**: Generate professional feasibility reports for stakeholder presentations
- **User Authentication**: Supabase-based auth with project persistence
- **Multi-city Support**: Pre-configured zoning rules for 10+ Indian cities

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Supabase PostgreSQL, Node.js API routes
- **AI**: Vercel AI SDK v6 with Anthropic Claude for engineering analysis
- **State Management**: React Context + local state
- **Export**: jsPDF + html2canvas for PDF generation

## Project Structure

```
app/
  ├── page.tsx                  # Main wizard interface
  ├── welcome/                  # Welcome/landing page
  ├── auth/
  │   ├── login/               # Authentication
  │   └── signup/
  ├── dashboard/               # User dashboard
  └── api/
      ├── analyze/             # Claude AI analysis
      └── feasibility/         # Calculations API

components/
  ├── WizardStep1PlotInput.tsx    # Step 1: Plot details
  ├── WizardStep2Zoning.tsx       # Step 2: Zoning rules
  ├── WizardStep3Financial.tsx    # Step 3: Financial params
  ├── WizardStep4Vastu.tsx        # Step 4: Vastu analysis
  └── WizardResults.tsx           # Results dashboard

lib/
  ├── supabase.ts              # Database client
  ├── auth.ts                  # Authentication utilities
  ├── aiAnalyzer.ts            # Claude API integration
  ├── feasibilityCalculator.ts # Engineering calculations
  ├── zoningService.ts         # Zoning rules & financial
  └── wizardContext.tsx        # State management
```

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (or npm/yarn)
- Supabase project (optional, for persistence)
- Anthropic API key (for AI analysis)

### Installation

1. Clone the repository and install dependencies:

```bash
pnpm install
```

2. Set up environment variables (copy `.env.example` to `.env.local`):

```bash
cp .env.example .env.local
```

3. Configure the following in `.env.local`:

```
# Supabase (optional for authentication/persistence)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key

# Anthropic Claude API Key (required for AI analysis)
# Get your key from: https://console.anthropic.com/
ANTHROPIC_API_KEY=sk_ant_...your_key_here...
```

**Note**: The application uses the Vercel AI SDK v6 which handles API routing through Anthropic's Claude model. Ensure your API key is valid and has appropriate permissions.

### Running Locally

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

## Usage

### 1. Start Analysis

Navigate to the home page and click "New Analysis" or go directly to `http://localhost:3000`

### 2. Enter Plot Details (Step 1)

- City (10+ Indian cities supported)
- Plot area in sqm
- Soil type (Clay, Sandy, Rocky, Loam, Black Soil)
- Building type (Residential, Commercial, Mixed-Use)
- Budget in INR Lakhs

### 3. Review Zoning Rules (Step 2)

- FSI, max height, setback values
- Pre-filled with city regulations
- Customize as needed

### 4. Set Financial Parameters (Step 3)

- Construction cost per sqm
- Land value per sqm
- Market value per sqm

### 5. Vastu Analysis (Step 4)

- Plot shape and direction
- Entrance and road directions
- Slope orientation

### 6. View Results

The system calculates and displays:

- **Feasibility Tab**: Buildable area, floors, parking, ground coverage
- **Engineering Tab**: Soil analysis, foundation recommendations
- **Financial Tab**: Investment breakdown, ROI, profit calculations
- **Vastu Tab**: Vastu score and recommendations
- **AI Analysis Tab**: Claude AI insights, risks, opportunities

### 7. Export Report

Download a professional PDF report of the complete analysis.

## API Endpoints

### `POST /api/analyze`

Analyzes project feasibility using Claude AI.

**Request:**
```json
{
  "city": "Pune",
  "plotArea": 2000,
  "fsi": 2.0,
  "maxHeight": 24,
  "soilType": "Clay",
  "budget": 200,
  "buildingType": "Residential"
}
```

**Response:**
```json
{
  "score": 75,
  "estimated_cost": "₹3.5 Cr - ₹4.2 Cr",
  "foundation_recommendation": "Raft foundation with stabilization",
  "structural_notes": "...",
  "regulatory_notes": "...",
  "risks": [...],
  "opportunities": [...],
  "construction_timeline_months": 18
}
```

### `POST /api/feasibility`

Performs engineering calculations.

**Request:**
```json
{
  "plotArea": 2000,
  "fsi": 2.0,
  "maxHeight": 24,
  "soilType": "Clay",
  "buildingType": "Residential",
  "city": "Pune",
  "budget": 200,
  "costPerSqm": 2500,
  "landValuePerSqm": 8000,
  "marketValuePerSqm": 12000,
  "plotShape": "Rectangular",
  "plotDirection": "North",
  "roadDirection": "East",
  "entranceDirection": "North",
  "slope": "Level"
}
```

## Supported Cities & Zoning

Pre-configured regulations for:

- Pune
- Mumbai
- Bangalore
- Delhi
- Hyderabad
- Kolkata
- Chennai
- Jaipur
- Ahmedabad
- Lucknow

Add custom cities in `lib/zoningService.ts`

## Engineering Calculations

### Core Formulas

```
Max Buildable Area = Plot Area × FSI
Max Floors = Max Height / 3.5m per floor
Parking Required = Built-up Area / 100 sqm
Ground Coverage = Plot Area × 0.5
Open Space = Plot Area - Ground Coverage
```

### Soil Analysis

Supports analysis for:
- Clay: Raft foundation with stabilization
- Sandy: Pile foundation
- Rocky: Shallow foundation
- Loam: Strip foundation
- Black Soil: Custom stabilization

## Features

### Authentication

- Email/password signup and login
- Supabase auth integration
- Protected dashboard and project pages

### Multi-page Wizard

5-step flow with progress tracking:
1. Plot Input
2. Zoning Rules
3. Financial Parameters
4. Vastu Analysis
5. Results Dashboard

### AI Analysis

- Claude API integration
- Structured JSON responses
- Foundation recommendations
- Risk identification
- Feasibility scoring (0-100)

### Financial Analysis

- Land cost calculations
- Construction cost estimation
- Soft costs (15% default)
- Revenue projections
- ROI and break-even analysis

### Vastu Analysis

- Plot shape assessment
- Direction analysis
- Auspiciousness scoring (0-100)
- Layout recommendations

### PDF Export

- Professional report generation
- All analysis sections included
- Formatted for stakeholder presentation

## Customization

### Add Custom City Zoning

Edit `lib/zoningService.ts`:

```typescript
const CITY_ZONING_DB: Record<string, CityZoningRules> = {
  'yourcity': {
    city: 'Your City',
    fsi: 2.0,
    maxHeight: 20,
    setback: 3,
    roadWidth: 12,
    landUse: 'Residential',
    parkingRatio: 1.0,
  },
}
```

### Modify Engineering Calculations

Edit `lib/feasibilityCalculator.ts` to adjust formulas based on local requirements.

### Customize Financial Assumptions

Edit `lib/zoningService.ts` CITY_COSTS for region-specific pricing.

## Development

### Project Structure

- `app/` - Next.js App Router pages
- `components/` - React components
- `lib/` - Business logic and utilities
- `public/` - Static assets

### Code Standards

- TypeScript for type safety
- React hooks for state management
- Tailwind CSS for styling
- shadcn/ui components for consistency

### Building for Production

```bash
pnpm build
pnpm start
```

## Deployment

### Deploy to Vercel

1. Connect your GitHub repository
2. Set environment variables in Vercel dashboard
3. Deploy

```bash
# Environment variables needed:
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
ANTHROPIC_API_KEY
```

### Docker

Create a Dockerfile:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN pnpm install
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

## Future Enhancements

- Database storage of projects and analyses
- Team collaboration features
- Advanced soil investigation integration
- Satellite imagery analysis
- Municipal approval checklist
- Construction timeline generator
- Cost estimation refinement
- Comparison of multiple sites
- Investment portfolio analysis

## Support

For issues or questions, refer to:

- Supabase docs: https://supabase.com/docs
- Anthropic docs: https://docs.anthropic.com
- Next.js docs: https://nextjs.org/docs

## License

MIT

## Credits

Built with modern web technologies for the Indian real estate and construction industry.
