# DrawBoard - Quick Start Guide

## Development Setup

### Prerequisites
- Node.js 20 or higher
- npm 10 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/draw.rakeshkadam.me.git
cd draw.rakeshkadam.me

# Install dependencies
npm install --production=false

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`.

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Key Features Implemented

### Board Management
- Create unlimited boards stored in localStorage
- Search and filter boards by name
- Rename, duplicate, and delete boards
- Auto-save every 5 seconds
- Last opened board is remembered

### Drawing Features (via Excalidraw)
- Freehand drawing
- Shapes (rectangle, circle, diamond, arrow, line)
- Text with formatting
- Selection and manipulation tools
- Infinite canvas with pan and zoom
- Undo/Redo support
- Full color palette

### Export Options
1. **PNG** - High-quality raster image
2. **SVG** - Scalable vector graphics
3. **.drawboard** - Full-fidelity JSON format

### Import
- Import `.drawboard` files to restore boards
- Supports both single board and multi-board exports

### Theme Support
- Light mode
- Dark mode
- Auto (follows system preference)

### Storage Management
- View storage usage
- Warnings at 80% capacity
- Export all boards as backup
- Clear all data option

## Project Structure

```
src/
├── components/           # React components
│   ├── BoardSidebar.tsx        # Board list and management
│   ├── Header.tsx              # Top navigation with export/settings
│   ├── SettingsDialog.tsx      # Settings modal
│   └── WhiteboardCanvas.tsx    # Excalidraw integration
├── hooks/               # Custom React hooks
│   ├── useAutoSave.ts          # Debounced auto-save
│   ├── useBoards.ts            # Board state management (Zustand)
│   └── useTheme.ts             # Theme state management
├── utils/               # Utility functions
│   ├── export.ts               # Export to PNG/SVG/JSON
│   ├── helpers.ts              # Helper functions
│   ├── import.ts               # Import boards
│   └── storage.ts              # localStorage operations
├── types/               # TypeScript type definitions
│   ├── file-saver.d.ts         # file-saver types
│   └── index.ts                # Main type definitions
├── App.tsx              # Main application component
├── index.css            # Global styles with Tailwind
└── main.tsx             # Application entry point
```

## Environment Configuration

No environment variables needed! Everything runs client-side.

## Deployment

### Cloudflare Pages (Recommended)

The project includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically deploys to Cloudflare Pages.

**Required GitHub Secrets:**
- `CLOUDFLARE_API_TOKEN` - Get from Cloudflare dashboard
- `CLOUDFLARE_ACCOUNT_ID` - Your Cloudflare account ID

**Manual Deployment:**
1. Run `npm run build`
2. Upload the `dist` folder to Cloudflare Pages
3. Set build command: `npm run build`
4. Set build output: `dist`

### Other Platforms

The app is 100% static and can be deployed to:
- Vercel: Connect repo, build command `npm run build`, output `dist`
- Netlify: Same as Vercel
- GitHub Pages: Deploy `dist` folder
- Any static hosting service

## localStorage Structure

The app uses these localStorage keys:

- `drawboard_boards` - Metadata for all boards
- `drawboard_board_{id}` - Individual board data
- `drawboard_settings` - User preferences (theme, auto-save interval)
- `drawboard_last_board_id` - Last opened board ID

## Troubleshooting

### Build Issues

If you encounter build errors:

```bash
# Clean install
rm -rf node_modules package-lock.json
npm cache clean --force
npm install --production=false
npm run build
```

### Storage Full

If localStorage is full:
1. Open Settings
2. Check storage usage
3. Export important boards
4. Delete old boards or use "Clear All Data"

### Import Fails

Ensure the file is a valid `.drawboard` JSON file exported from DrawBoard.

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

Requires:
- localStorage API
- ES2020 support
- CSS Grid and Flexbox

## Performance

- Initial load: < 1s (cached)
- Build size: ~2.7MB (Excalidraw is large)
- Auto-save: Debounced to prevent excessive writes
- No network requests after initial load

## Privacy

- **Zero tracking** - No analytics, no telemetry
- **No backend** - All data stays in your browser
- **No accounts** - No authentication required
- **Offline-capable** - Works without internet after first load

## License

MIT License - see LICENSE file for details

---

**Need help?** Open an issue on GitHub!
