# DrawBoard - Privacy-First Whiteboard

A **privacy-first, zero-backend static whiteboard application** built with React and Excalidraw. All data is stored locally in your browser - no servers, no tracking, no accounts required.

🔗 **Live Demo**: [draw.rakeshkadam.me](https://draw.rakeshkadam.me)

## Features

### Core Capabilities
- ✏️ **Full Drawing Tools**: Freehand drawing, shapes, text, arrows, and more via Excalidraw
- 📁 **Board Management**: Create, rename, duplicate, and delete multiple boards
- 💾 **Auto-Save**: Automatic saving every 5 seconds to localStorage
- 🔍 **Search**: Quickly find boards by name
- 📤 **Export**: Export boards as PNG, SVG, or `.drawboard` JSON format
- 📥 **Import**: Import `.drawboard` files to restore or share boards
- 🌓 **Dark Mode**: Light, dark, and auto (system) themes
- 📊 **Storage Monitoring**: Track localStorage usage with warnings
- 🔒 **Privacy-First**: All data stays in your browser - no external servers

### Technical Highlights
- ⚡ **Fast**: Built with Vite for instant hot module replacement
- 📦 **Zero Cost**: Deployed as a static site on Cloudflare Pages
- 🎨 **Modern UI**: Clean interface with Tailwind CSS and Radix UI
- 📱 **Responsive**: Works on desktop and mobile (view-only optimized)
- 🔄 **Offline-Ready**: Works offline after first load
- 🎯 **Type-Safe**: Built with TypeScript for reliability

## Getting Started

### Prerequisites
- Node.js 20+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/draw.rakeshkadam.me.git
cd draw.rakeshkadam.me

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready to deploy to any static hosting service.

## Usage

### Creating Boards
1. Click "New Board" in the sidebar
2. Start drawing on the infinite canvas
3. Your board auto-saves every 5 seconds

### Managing Boards
- **Rename**: Click the menu (⋮) next to a board → Rename
- **Duplicate**: Click the menu → Duplicate
- **Delete**: Click the menu → Delete (with confirmation)
- **Search**: Use the search box to filter boards

### Exporting Boards
1. Click "Export" in the header
2. Choose format:
   - **PNG**: High-quality raster image
   - **SVG**: Scalable vector graphics
   - **.drawboard**: Full-fidelity JSON format for re-importing

### Importing Boards
1. Click "Import Board" in the sidebar
2. Select a `.drawboard` or `.json` file
3. The board will be added to your collection

### Export All Boards
Click "Export All" in the sidebar to download all boards as a single JSON backup file.

## Project Structure

```
src/
├── components/
│   ├── BoardSidebar.tsx       # Board list and management
│   ├── WhiteboardCanvas.tsx   # Excalidraw integration
│   ├── Header.tsx             # Top navigation bar
│   └── SettingsDialog.tsx     # Settings modal
├── hooks/
│   ├── useBoards.ts           # Zustand store for board state
│   ├── useAutoSave.ts         # Auto-save logic
│   └── useTheme.ts            # Theme management
├── utils/
│   ├── storage.ts             # localStorage operations
│   ├── export.ts              # Export utilities
│   ├── import.ts              # Import utilities
│   └── helpers.ts             # Utility functions
├── types/
│   └── index.ts               # TypeScript types
├── App.tsx                    # Main app component
├── main.tsx                   # Entry point
└── index.css                  # Global styles
```

## Storage

### localStorage Keys
- `drawboard_boards`: Metadata for all boards
- `drawboard_board_{id}`: Individual board data
- `drawboard_settings`: User preferences
- `drawboard_last_board_id`: Last opened board

### Storage Limits
- Most browsers provide 5-10MB of localStorage
- The app monitors usage and warns at 80% capacity
- Consider exporting old boards if running low on space

## Deployment

### Cloudflare Pages (Recommended)

1. Create a Cloudflare Pages project
2. Connect your GitHub repository
3. Set build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Add custom domain (optional): `draw.rakeshkadam.me`

### GitHub Actions

The included workflow (`.github/workflows/deploy.yml`) automatically deploys to Cloudflare Pages on every push to main.

**Required Secrets**:
- `CLOUDFLARE_API_TOKEN`: Cloudflare API token with Pages permissions
- `CLOUDFLARE_ACCOUNT_ID`: Your Cloudflare account ID

### Other Hosting Options

The built site is 100% static and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static file hosting service

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5
- **Canvas**: Excalidraw
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **File Export**: file-saver

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

Requires support for:
- localStorage
- ES2020
- CSS Grid/Flexbox

## Privacy & Data

- **No Analytics**: Zero tracking or analytics
- **No Backend**: All processing happens in your browser
- **No Accounts**: No sign-up or login required
- **Local Storage**: All data stays on your device
- **No Network Requests**: After initial load, works completely offline

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- [Excalidraw](https://excalidraw.com/) for the amazing whiteboard library
- [Vite](https://vitejs.dev/) for the blazing-fast build tool
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Radix UI](https://www.radix-ui.com/) for accessible components

## Roadmap

- [ ] PWA support with service worker
- [ ] PDF export capability
- [ ] Board templates
- [ ] Keyboard shortcuts panel
- [ ] Board tags/categories
- [ ] Collaborative sharing (optional feature)
- [ ] Mobile app improvements

---

Made with ❤️ by [Rakesh Kadam](https://rakeshkadam.me)
