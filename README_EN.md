[中文](README.md) | [English](README_EN.md)

# Fleeting Moments ✨

A time recording and sharing platform built with React + TypeScript + Vite, where every moment has its own lifecycle.

## 🌟 Project Overview

"Fleeting Moments" is a unique time recording application that allows users to:
- Record what they see, hear, think and feel at this very moment
- Randomly encounter thoughts and feelings from strangers
- Review past moments and memories
- Experience the natural fading process of content

Each record has its own lifecycle and will automatically disappear after a set time, encouraging users to cherish every encounter in the present moment.

## 🚀 Core Features

### 📝 Record This Moment
- Support text content recording (up to 500 characters)
- Add image links
- Customize nickname (default: "Passerby")
- Set content lifespan (5 minutes to 7 days)

### 🎲 Time Drift Bottle
- Randomly retrieve records from other users
- Encounter strangers' momentary insights
- Add ritual sense and surprise to discovery

### 📚 Time Capsule
- View historical records by date
- Review all content from specific moments
- Time retrospection functionality

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.1.0
- **Development Language**: TypeScript
- **Build Tool**: Vite 6.3.5
- **Animation Library**: Framer Motion 12.12.1
- **Icon Library**: Lucide React 0.511.0
- **Date Processing**: date-fns 4.1.0
- **Unique Identifier**: uuid 11.1.0
- **Code Standards**: ESLint + TypeScript ESLint

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── CreateMoment.tsx    # Create record component
│   ├── DriftBottle.tsx     # Time drift bottle component
│   ├── MomentCard.tsx      # Record card component
│   └── TimeCapsule.tsx     # Time capsule component
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
├── storage.ts          # Local storage management
├── types.ts            # TypeScript type definitions
├── App.css             # Style file
└── index.css           # Global styles
```

## 🎯 Core Features

### Data Model
```typescript
interface Moment {
  id: string;           // Unique identifier
  content: string;      // Text content
  image?: string;       // Image link (optional)
  author: string;       // Author nickname
  timestamp: number;    // Creation timestamp
  isVisible: boolean;   // Visibility status
  lifespan: number;     // Existence duration (minutes)
}
```

### Lifecycle Management
- Automatic cleanup of expired content
- Real-time content status updates
- Progress bar showing remaining time

### Local Storage
- Use localStorage for data persistence
- Automatic expiration cleanup mechanism
- Data consistency guarantee

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
```

### Development Mode
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Code Linting
```bash
npm run lint
```

### Preview Build
```bash
npm run preview
```

## 🎨 Design Philosophy

- **Momentariness**: Each record has a lifecycle, emphasizing the preciousness of the present
- **Anonymity**: Users record as "passersby", reducing social pressure
- **Serendipity**: Random mechanisms add surprise to discovery
- **Temporality**: Content organized along timeline, reflecting the passage of time

## 📱 User Experience

- Smooth animation transitions
- Intuitive user interface
- Responsive design
- Chinese localization support

## 🔧 Development Configuration

The project uses a modern development toolchain:
- Vite provides fast development experience
- TypeScript ensures type safety
- ESLint maintains code quality
- Framer Motion provides rich animation effects

## 📄 License

This project is for learning and personal use only.
