# MyHomeTown - Connect with Your Hometown Community

A Next.js application that helps Indians connect with people from their hometown, no matter where they are currently living.

## Features

- **Community Feed**: Share updates, photos, and stories with people from your hometown
- **Directory**: Search and discover people from your hometown living in different cities
- **Events**: Create and join hometown-specific meetups and events
- **User Profiles**: Set up your profile with hometown information and connect with others

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI**: Custom components with responsive design

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
MyHomeTown/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Header.tsx        # Navigation header
│   ├── Hero.tsx          # Landing hero section
│   ├── Feed.tsx          # Community feed
│   ├── Directory.tsx     # User directory with search
│   ├── Events.tsx        # Events listing
│   ├── Profile.tsx       # User profile management
│   └── Footer.tsx        # Footer section
├── data/                 # Data and constants
│   ├── indian-cities.ts  # Comprehensive list of Indian cities
│   └── sample-data.ts    # Sample users, posts, and events
├── types/               # TypeScript type definitions
│   └── index.ts        # Core types (User, Post, Event, etc.)
└── lib/                # Utility functions (empty for now)
```

## Features in Detail

### Hometown Selection

The app includes a comprehensive database of Indian cities and towns across all states, making it easy for users to find and select their hometown.

### Community Feed

Users can:
- Share posts with their hometown community
- Like and comment on posts
- See what others from their hometown are up to
- Filter content by hometown

### Directory & Search

- Search for people by name or hometown
- Filter by state
- See current location and hometown information
- Connect with people from your hometown

### Events

- Browse upcoming hometown-specific events
- Create and host events for your hometown community
- RSVP to events
- See event details including date, location, and organizer

## Indian Cultural Context

The app is designed specifically for the Indian diaspora and includes:
- Comprehensive coverage of cities and towns across all Indian states
- Cultural elements in the design (color scheme inspired by Indian flag)
- Sample data featuring authentic Indian names, cities, and cultural references
- Events themed around Indian festivals and cultural celebrations

## Development

### Build for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Future Enhancements

- User authentication and authorization
- Real-time chat functionality
- Photo galleries for hometown memories
- Regional language support
- Mobile app (React Native)
- Backend API with database integration
- Email notifications for events and connections

## License

This project is created as a demo application.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
