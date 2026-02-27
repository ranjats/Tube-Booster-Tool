# YouTube SEO Generator

A production-ready web application designed for YouTube creators to generate SEO-optimized tags, descriptions, and hashtags.

## Features

### 1. Tag Generator
- Input: Video topic/title
- Generates 30+ relevant tags with search volume indicators (High/Medium/Low)
- One-click "Copy All Tags" functionality
- Mix of broad and specific tags for optimal reach

### 2. Description Generator
- Input: Video topic, key points, channel information
- Generates SEO-optimized video descriptions including:
  - Engaging intro paragraph with keywords
  - Timestamps section (placeholder format)
  - Links section (social media, website)
  - Natural keyword integration
- Character count display
- Edit and copy functionality

### 3. Hashtag Generator
- Generates 15+ relevant hashtags
- Mix of niche and broad hashtags
- Trending indicators
- Select and copy individual or all hashtags

## Additional Features

- **Dark Mode**: Toggle between light and dark themes with YouTube red accent (#FF0000)
- **History**: Last 5 generations saved to browser localStorage
- **Generate All**: One-button generation for all three tools at once
- **SEO Tips Sidebar**: Helpful YouTube SEO tips and best practices
- **Export**: Download results as .txt file
- **Loading Animations**: Smooth animations during generation
- **Success Notifications**: Toast notifications on copy/export actions

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **UI Library**: Shadcn UI components
- **Styling**: Tailwind CSS with custom YouTube red theme
- **Animations**: Framer Motion
- **State**: React hooks + TanStack Query
- **Storage**: Browser localStorage for history
- **Backend**: Express.js (minimal, client-side app)

## Architecture

This is a **client-side application** with all generation logic handled in the browser. The backend serves the frontend only - no API calls are made for content generation.

### Key Files

- `client/src/lib/generators.ts` - Core generation algorithms
- `client/src/hooks/use-history.ts` - History management
- `client/src/components/generators/` - Generator card components
- `shared/schema.ts` - TypeScript types and Zod schemas

## Design

- Clean, modern card-based layout
- YouTube red (#FF0000) as primary accent color
- Responsive design optimized for mobile and desktop
- Dark mode support with proper contrast ratios
- Glassmorphism effects and subtle animations
- Professional color scheme that works in both light and dark modes

## User Experience

1. Users land on the dashboard with three generator cards
2. Each card accepts topic input and generates relevant content
3. Results display with copy buttons and volume/trending indicators
4. History sidebar tracks last 5 generations
5. SEO tips sidebar provides guidance
6. Export functionality allows saving results to files

## Future Enhancements

- Integration with YouTube Data API for real search volume data
- Competitor analysis features
- Thumbnail text suggestions
- Title optimization suggestions
- A/B testing recommendations
