# Hip Hop Artist Profile Website

A modern, interactive artist profile website built with Next.js, React, Tailwind CSS, and Three.js. Features stunning 3D animations, smooth scrolling sections, and a vibrant color scheme perfect for showcasing a hip hop artist.

## Features

- **Interactive 3D Hero Section**: Animated 3D sphere with floating effect using Three.js
- **Artist Bio Section**: Beautiful gradient design with animated stats and artist information
- **Photo Gallery**: Grid layout with hover effects for showcasing artist photos
- **Music & Videos Section**: Embedded YouTube videos and streaming platform links
- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Framer Motion animations with scroll-triggered effects
- **Modern Tech Stack**: Built with the latest web technologies

## Tech Stack

- **Next.js 15+** - React framework with App Router
- **React 18+** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Three.js** - 3D graphics library
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for react-three-fiber
- **Framer Motion** - Animation library

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun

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

## Customization Guide

### 1. Update Artist Information

#### Hero Section (`components/Hero.tsx`)
- Line 38-40: Update artist name
- Line 41-43: Update tagline/role
- Line 45-50: Update call-to-action button

#### Bio Section (`components/Bio.tsx`)
- Line 51-70: Update bio text
- Line 75-87: Update stats (streams, singles, followers)

### 2. Add Artist Photos

#### Replace Placeholders in Gallery (`components/Gallery.tsx`)
Current placeholders are at lines 10-17. To add real images:

```typescript
const photos = [
  { id: 1, title: 'Studio Session', image: '/images/studio.jpg' },
  { id: 2, title: 'Live Performance', image: '/images/live.jpg' },
  // ... add more
];
```

Then update the component to use the images:
```tsx
<img src={photo.image} alt={photo.title} className="absolute inset-0 w-full h-full object-cover" />
```

Place your images in the `public/images/` directory.

#### Bio Section Photo
Update the placeholder at line 27-35 in `components/Bio.tsx`:
```tsx
<img
  src="/images/artist-photo.jpg"
  alt="Artist Name"
  className="absolute inset-0 w-full h-full object-cover"
/>
```

### 3. Add YouTube Videos

In `components/Music.tsx` (lines 9-19):

1. Replace the placeholder `videoId` with your actual YouTube video IDs
2. Uncomment the iframe code (lines 91-97)
3. Comment out or remove the placeholder div (lines 79-89)

```typescript
const videos = [
  {
    id: 1,
    title: 'Latest Single - Music Video',
    videoId: 'YOUR_YOUTUBE_VIDEO_ID', // Get this from your YouTube URL
  },
];
```

### 4. Add Music Streaming Links

In `components/Music.tsx` (lines 22-63), update the URLs:

```typescript
const musicLinks = [
  {
    name: 'Apple Music',
    url: 'https://music.apple.com/artist/YOUR_ARTIST_ID',
    // ...
  },
  {
    name: 'SoundCloud',
    url: 'https://soundcloud.com/YOUR_ARTIST_NAME',
    // ...
  },
  // Add Spotify, etc.
];
```

### 5. Customize Colors

The current color scheme uses pink, purple, and blue gradients. To customize:

#### Update Tailwind Classes
Search for gradient classes and replace them:
- `from-pink-500 via-purple-500 to-blue-500`
- `from-pink-400 to-purple-600`
- etc.

#### Customize 3D Sphere Color
In `components/Hero.tsx` line 12:
```tsx
<MeshDistortMaterial
  color="#YOUR_HEX_COLOR" // Change this
  // ...
/>
```

### 6. Update Metadata

In `app/layout.tsx` (lines 15-18):
```typescript
export const metadata: Metadata = {
  title: "Your Artist Name - Hip Hop Artist",
  description: "Official website of [Your Name] - Hip Hop Artist...",
};
```

### 7. Add Social Media Links

In `components/Gallery.tsx` (lines 92-117), update the social media URLs and add more platforms:

```tsx
<motion.a
  href="https://instagram.com/YOUR_HANDLE"
  // ...
>
```

## Project Structure

```
artist-profile/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main page component
│   └── globals.css     # Global styles
├── components/
│   ├── Hero.tsx        # Hero section with 3D animation
│   ├── Bio.tsx         # About/bio section
│   ├── Gallery.tsx     # Photo gallery
│   └── Music.tsx       # Music and videos section
├── public/             # Static assets (add your images here)
└── package.json
```

## Building for Production

```bash
npm run build
npm run start
```

## Deploy

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms
This is a standard Next.js app and can be deployed to:
- Netlify
- AWS Amplify
- Railway
- Render
- etc.

## Performance Tips

1. **Optimize Images**: Use Next.js Image component for better performance
2. **Lazy Load Videos**: Consider lazy loading YouTube embeds
3. **Code Splitting**: Next.js handles this automatically
4. **Minimize 3D Scene**: Keep the 3D elements simple for better performance on mobile

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

Note: 3D features require WebGL support.

## License

MIT

## Credits

Built with love using modern web technologies.
