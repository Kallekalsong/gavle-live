# Gävle Live - Deployment Guide

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Git client
- GitHub account

### Local Development

```bash
cd gavle-live
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## GitHub Setup

### Step 1: Create Repository on GitHub

1. Go to https://github.com/new
2. Name: `gavle-live`
3. Description: "Modern local information website for Gävle, Sweden"
4. Keep it Public
5. Initialize with README (or create empty)
6. Click "Create repository"

### Step 2: Push Code to GitHub

```bash
git remote add origin https://github.com/Lucas/gavle-live.git
git branch -M main
git push -u origin main
```

If you get permission errors, use SSH or personal access tokens instead of passwords.

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Settings → Pages
3. Branch: `main` (or master)
4. Folder: `/ (root)`
5. Click Save

Your site will be available at: `https://github.com/Lucas/gavle-live/`

Note: For full GitHub Pages with dist folder, add a deployment script.

### Step 4: Automated Deployments with GitHub Actions (Optional)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        env:
          CI: true
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## Project Structure

```
gavle-live/
├── src/
│   ├── components/     # Reusable UI components
│   │   ├── Header.tsx  # Navigation header
│   │   ├── Hero.tsx    # Welcome section
│   │   ├── Dashboard.tsx  # Main dashboard
│   │   └── widgets/    # Weather, Events, Traffic, News widgets
│   ├── pages/          # Page components
│   │   ├── Weather.tsx
│   │   ├── Events.tsx
│   │   ├── Traffic.tsx
│   │   ├── News.tsx
│   │   └── About.tsx
│   ├── styles/         # CSS files
│   └── App.tsx         # Main app component
├── index.html          # HTML template
├── package.json        # Dependencies
└── vite.config.ts      # Vite configuration
```

## Features Implemented

### Homepage (/)
- Weather widget with current conditions and forecast placeholder
- Event cards showing upcoming events
- Traffic information status
- Local news highlights
- Useful links to official sources

### Pages
- `/weather` - Detailed weather from SMHI API
- `/events` - Events list with categories
- `/traffic` - Traffic updates and map placeholder
- `/news` - News articles and RSS feeds
- `/about` - About project and partnerships

### Design System
- Scandinavian color palette (blue, white, purple accents)
- Light/dark theme support
- Responsive layout for mobile/tablet/desktop
- Smooth animations and transitions
- Accessible with ARIA labels and keyboard navigation

## APIs Used

1. **SMHI Weather API**
   - URL: `https://api.smhi.se/weather/current/stockholm-gavle-2`
   - Usage: Free public weather data
   - No API key required for current conditions

2. **External Links (No API calls)**
   - Trafikverket for traffic info
   - X-Trafik for journey planning
   - Local news RSS feeds

## Accessibility

- Semantic HTML with ARIA labels
- Keyboard navigation support
- Screen reader friendly
- Color contrast compliance (WCAG AA)
- Focus indicators for all interactive elements

## Performance Optimizations

- Code splitting with React Router
- Lazy loading of images
- CSS containment for subcomponents
- Efficient state management
- No heavy libraries - minimal bundle size

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Troubleshooting

### Build Errors

If you see TypeScript errors during build:
1. Run `npm install` again to ensure dependencies are fresh
2. Clear cache: `rm -rf node_modules && npm install`
3. Try rebuilding: `npm run build`

### Vite not starting

```bash
# Kill any running processes on port 5173
lsof -ti:5173 | xargs kill -9

# Then start dev server again
npm run dev
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/YourFeature`
3. Commit your changes: `git commit -m 'Add new feature'`
4. Push to the branch: `git push origin feature/YourFeature`
5. Submit a pull request

## License

MIT License - See LICENSE file for details

## Credits

- Icons by Lucide React
- Weather data from SMHI (Meteorologiska institutet)
- Design inspired by Scandinavian minimalism

---

**Repository**: GitHub @ Lucas/gavle-live  
**Built with**: React + Vite + TypeScript
