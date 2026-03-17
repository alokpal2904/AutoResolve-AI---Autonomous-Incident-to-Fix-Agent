#Team Name- Agentic RAG-E
#Problem Statement Title-Autonomous Incident-to-Fix Engineering Agent

# DevGuardian Dashboard

An intelligent incident investigation and code analysis platform powered by AI. DevGuardian helps development teams quickly identify, analyze, and resolve production incidents with automated root cause analysis and intelligent fix suggestions.

## 📋 Overview

The DevGuardian Dashboard is a modern web application designed to streamline incident management and code analysis workflows. It provides real-time visibility into system incidents, automated code analysis, AI-powered explanations, and intelligent fix recommendations.

**Design Reference:** [Figma Design](https://www.figma.com/design/wvgMCPsr2acj3Z1t70A8Ge/Design-DevGuardian-Dashboard)

## ✨ Features

- **Dashboard**: Real-time overview of system health and incident metrics
- **Incident Management**: Track, analyze, and manage production incidents
- **Code Analysis**: Automated code diff and impact analysis
- **AI-Powered Explanations**: Machine learning-driven root cause analysis
- **Fix Suggestions**: Intelligent recommendations for resolving issues
- **Test Results**: Comprehensive test execution and validation tracking
- **Reports**: Generate and export incident reports
- **Settings**: Configurable system preferences and integrations
- **Authentication**: Secure user authentication and session management
- **Responsive Design**: Dark theme optimized for developer workflows

## 🛠️ Tech Stack

- **Frontend Framework**: [React 19](https://react.dev/) with TypeScript
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Routing**: [React Router](https://reactrouter.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: Custom component library with shadcn/ui patterns
- **Icons**: [Lucide React](https://lucide.dev/)
- **Toast Notifications**: [Sonner](https://sonner.emilkowal.sk/)
- **CSS Processing**: PostCSS

## 🚀 Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Design AutoResolve AI Dashboard"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint (if configured)

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── figma/              # Figma integration components
│   │   ├── incident/           # Incident-related components
│   │   │   ├── ai-explanation-panel.tsx
│   │   │   ├── code-diff-viewer.tsx
│   │   │   ├── error-log-panel.tsx
│   │   │   ├── incident-summary-card.tsx
│   │   │   ├── incident-timeline.tsx
│   │   │   ├── root-cause-graph.tsx
│   │   │   └── test-validation-panel.tsx
│   │   ├── layouts/            # Layout components
│   │   ├── navigation/         # Header and sidebar navigation
│   │   ├── pages/              # Page components
│   │   │   ├── authentication-page.tsx
│   │   │   ├── code-analysis-page.tsx
│   │   │   ├── dashboard-page.tsx
│   │   │   ├── fix-suggestions-page.tsx
│   │   │   ├── incidents-page.tsx
│   │   │   ├── reports-page.tsx
│   │   │   ├── settings-page.tsx
│   │   │   └── test-results-page.tsx
│   │   └── ui/                 # Reusable UI components
│   ├── data/                   # Mock data and constants
│   ├── App.tsx                 # Main application component
│   └── routes.tsx              # Route configuration
├── styles/                     # Global and theme styles
│   ├── custom.css
│   ├── fonts.css
│   ├── index.css
│   ├── tailwind.css
│   └── theme.css
└── main.tsx                    # Application entry point
```

## 🗺️ Navigation Routes

The application includes the following main routes:

- `/` - Landing page
- `/auth` - Authentication page
- `/dashboard` - Main dashboard
- `/dashboard/incidents` - Incidents listing and management
- `/dashboard/code-analysis` - Code analysis view
- `/dashboard/fix-suggestions` - AI-powered fix recommendations
- `/dashboard/test-results` - Test execution results
- `/dashboard/reports` - Generated reports
- `/dashboard/settings` - Application settings

## 🎨 Design System

The application uses a dark theme optimized for developer workflows with:
- **Primary Colors**: Purple and Cyan gradients
- **Background**: Deep dark (#010409)
- **Borders**: Subtle gray (#30363d)
- **Text**: Light gray (#e6edf3) to white
- **Accent**: Blue (#58a6ff)
- **Success**: Green (#3fb950)

## 🔧 Configuration

### Vite Configuration
Standard Vite configuration for React with TypeScript support (see `vite.config.ts`).

### Tailwind CSS
Custom Tailwind configuration for consistent styling across the dashboard (see `tailwind.config.js` if present).

### PostCSS
Configured for Tailwind CSS processing (see `postcss.config.mjs`).

## 📦 Key Dependencies

- `react-router`: Client-side routing
- `lucide-react`: Icon library
- `sonner`: Toast notifications
- `tailwindcss`: Utility-first CSS framework
- Additional UI component libraries as configured

## 🚢 Deployment

To build for production:

```bash
npm run build
```

The optimized build output will be in the `dist/` directory, ready for deployment to any static hosting service.

## 📄 License

This project is part of the Design DevGuardian initiative. See [ATTRIBUTIONS.md](./ATTRIBUTIONS.md) for detailed attribution information.

## 📚 Additional Resources

- **Design Files**: [Figma Project](https://www.figma.com/design/wvgMCPsr2acj3Z1t70A8Ge/Design-DevGuardian-Dashboard)
- **Guidelines**: See [Guidelines.md](./guidelines/Guidelines.md) for design and development guidelines
- **React Documentation**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **React Router**: https://reactrouter.com/

## 💡 Development Tips

1. **Component Organization**: New components should be organized in their respective category folders
2. **Styling**: Use Tailwind CSS utility classes; avoid inline styles where possible
3. **Icons**: Use Lucide React for consistent iconography
4. **State Management**: For complex state, consider implementing Redux or Zustand
5. **Type Safety**: Ensure TypeScript types are properly defined for all props and data structures

---

**DevGuardian Dashboard** - Transforming incident investigation with AI-powered insights.
