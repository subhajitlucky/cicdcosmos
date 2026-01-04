# CI/CD Cosmos

A premium, visual-first educational microsite that teaches CI/CD pipelines end-to-end through interactive visualizations and a fully simulated pipeline engine.

## Features

- **Interactive Pipeline Lab**: Simulate complete CI/CD pipeline execution with build, test, and deploy stages
- **Visual Concept Explorer**: 26+ CI/CD concepts with animated explanations
- **Real-time Pipeline Visualization**: Watch stages execute sequentially or in parallel
- **Artifact Flow Tracking**: See how artifacts are created and used in deployments
- **Deployment Strategies**: Visualize blue-green, canary, and rolling deployments
- **Dark/Light Theme**: Full theme support with persistent preferences
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## What is Simulated

This application provides a realistic simulation of CI/CD behavior:

- **Pipeline Execution**: Stages execute sequentially with jobs running in parallel within stages
- **Build Process**: Simulates dependency installation and compilation
- **Automated Testing**: Runs unit and integration tests with realistic timing
- **Manual Approval**: Requires human approval before production deployment
- **Artifact Generation**: Creates build artifacts, Docker images, and test reports
- **Deployment Visualization**: Shows traffic shifting and environment transitions
- **Rollback Mechanism**: Simulates deployment rollback on failure

## Limitations of the Pipeline Model

This is an educational simulation, not a production CI/CD system:

- **No Real Git Integration**: Pipelines are triggered by simulated commits
- **No Actual Builds**: Compilation and packaging are simulated
- **No Real Testing**: Tests are simulated with randomized success/failure
- **No Infrastructure**: Runs entirely client-side with no backend services
- **No Security**: Environment variables and secrets are not actually encrypted
- **Simplified Model**: Does not capture all edge cases of real CI/CD systems

## How to Run

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173`

### Deployment Notes

**Important**: To avoid caching issues when deploying:

1. **Use the preview server with headers** (recommended for testing):
   ```bash
   npm run preview
   ```

2. **For static hosting**, ensure your server configuration includes proper cache headers:
   - **HTML files**: `no-cache, no-store, must-revalidate`
   - **Assets with hash**: `public, max-age=31536000, immutable`

   Example configurations are provided in:
   - `dist/.htaccess` - Apache configuration
   - `nginx.conf.example` - Nginx configuration

3. **Why Ctrl+Shift+R was needed**: The build uses hash-based filenames for cache busting, but the HTML file itself was being cached. The meta tags and server headers prevent this.

4. **Testing locally**: If you open `dist/index.html` directly in a browser, you may still need to clear cache. Use `npm run preview` instead.

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first styling
- **Framer Motion** - Animations
- **react-router-dom** - Client-side routing
- **Zustand** - State management
- **lucide-react** - Icons

## Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Sidebar, InspectorPanel
│   ├── ui/              # Reusable UI components (Button, Card, Badge)
│   └── visualizers/     # Pipeline visualization components
├── context/             # Theme context for dark/light mode
├── pages/               # Page components (Home, Concepts, Lab)
├── stores/              # Zustand store for pipeline state
├── types/               # TypeScript type definitions
├── data/                # Static data (concepts, categories)
└── lib/                 # Utility functions
```

## Usage

### Exploring Concepts

1. Navigate to the **Concepts** page
2. Browse categories or search for specific topics
3. Click any concept card to view detailed explanations
4. Review the mental model, example configurations, and common misconceptions

### Using the Pipeline Lab

1. Go to **Pipeline Lab**
2. Enter a commit message and click **Trigger**
3. Watch the pipeline execute in real-time
4. Click on stages to view details and logs
5. Approve manual steps when prompted
6. Trigger rollback to see failure handling
7. Reset and try different scenarios

## Learning Path

Recommended order for exploring concepts:

1. Start with **CI Fundamentals** to understand the basics
2. Move through **Build Systems** and **Testing**
3. Learn about **Artifacts & Registries**
4. Explore **Deployment Strategies**
5. Study **Pipeline Failures** and how to handle them
6. Dive into **Advanced DevOps** topics

## Accessibility

This application includes:
- Keyboard navigation support
- ARIA labels for screen readers
- Respects `prefers-reduced-motion` setting
- High contrast ratios in both themes
- Focus indicators for interactive elements

## Contributing

This is an educational project. Feel free to:
- Report bugs or issues
- Suggest new concepts to add
- Improve documentation
- Submit pull requests

## License

MIT License - feel free to use this project for learning and education.

## Credits

Built with modern web technologies to make DevOps concepts accessible to everyone.
