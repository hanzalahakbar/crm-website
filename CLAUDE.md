# CRM Website Project

## Overview
A modern CRM (Customer Relationship Management) web application built with React.js. The project focuses on building production-ready dashboards, handling complex business logic, managing state effectively, and delivering a polished user experience.

## Current Goals

### 1. Build Responsive Navigation & Layout

| Component | Description |
|-----------|-------------|
| **Sidebar** | Left-side navigation, collapsible on mobile, persistent on desktop |
| **Topbar** | Global search input + user menu dropdown (avatar, settings, logout) |
| **Content Area** | Main content region with modal support |
| **Kanban Board** | Drag-and-drop pipeline view (React Beautiful DND) |
| **Data Tables** | Sortable, filterable tables with pagination |

#### Layout Structure
```
┌─────────────────────────────────────────────────────────┐
│                        Topbar                           │
│  [☰] [Logo]        [🔍 Search...]        [🔔] [Avatar]  │
├──────────┬──────────────────────────────────────────────┤
│          │                                              │
│ Sidebar  │              Content Area                    │
│          │                                              │
│ • Dash   │   ┌─────────┐ ┌─────────┐ ┌─────────┐       │
│ • Deals  │   │  Card   │ │  Card   │ │  Card   │       │
│ • People │   └─────────┘ └─────────┘ └─────────┘       │
│ • Tasks  │                                              │
│ • Reports│   ┌──────────────────────────────────┐      │
│          │   │          Table / Kanban          │      │
│          │   └──────────────────────────────────┘      │
└──────────┴──────────────────────────────────────────────┘
```

### 2. Apply Design Polish

| Element | Implementation |
|---------|----------------|
| **Soft Shadows** | `shadow-sm` for cards, `shadow-lg` for modals/dropdowns |
| **Rounded Cards** | `rounded-lg` (8px) - balanced, not too round |
| **Clear Spacing** | 8px base grid, consistent `p-4`/`p-6` padding |
| **Icons** | Heroicons (primary) or Lucide React |
| **Hover States** | `hover:bg-neutral-50 dark:hover:bg-neutral-800` on rows |
| **Loading Skeletons** | Animated placeholders during data fetch |

#### Shadow Scale
```jsx
// Cards, containers
className="shadow-sm"  // 0 1px 2px rgba(0,0,0,0.05)

// Elevated cards, dropdowns
className="shadow-md"  // 0 4px 6px rgba(0,0,0,0.1)

// Modals, popovers
className="shadow-lg"  // 0 10px 15px rgba(0,0,0,0.1)
```

#### Border Radius Scale
```jsx
// Buttons, inputs, badges
className="rounded-md"   // 6px

// Cards, containers
className="rounded-lg"   // 8px (default)

// Modals, large panels
className="rounded-xl"   // 12px
```

#### Icon Usage (Heroicons)
```bash
npm install @heroicons/react
```
```jsx
import { HomeIcon, UserIcon, ChartBarIcon } from '@heroicons/react/24/outline'
import { HomeIcon as HomeIconSolid } from '@heroicons/react/24/solid'

// Sizing
<HomeIcon className="w-5 h-5" />       // Navigation icons
<HomeIcon className="w-6 h-6" />       // Action icons
<HomeIcon className="w-4 h-4" />       // Inline/small icons
```

#### Row Hover Pattern
```jsx
<tr className="
  hover:bg-neutral-50 dark:hover:bg-neutral-800
  transition-colors duration-150
  cursor-pointer
">
```

#### Loading Skeleton
```jsx
// Skeleton component
const Skeleton = ({ className }) => (
  <div className={`
    animate-pulse
    bg-neutral-200 dark:bg-neutral-700
    rounded-md
    ${className}
  `} />
)

// Usage
<Skeleton className="h-4 w-32" />      // Text line
<Skeleton className="h-10 w-full" />   // Input field
<Skeleton className="h-48 w-full" />   // Card content
<Skeleton className="h-8 w-8 rounded-full" />  // Avatar
```

#### Card Skeleton Example
```jsx
const CardSkeleton = () => (
  <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-sm p-6 space-y-4">
    <Skeleton className="h-6 w-1/3" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-2/3" />
    <div className="flex gap-2 pt-2">
      <Skeleton className="h-8 w-20" />
      <Skeleton className="h-8 w-20" />
    </div>
  </div>
)
```

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React.js |
| Routing | React Router |
| State Management | Context API / Zustand |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Drag & Drop | React Beautiful DND |
| UI Components | Headless UI |
| Authentication | JWT-based (mocked initially) |
| Authorization | Role-based guards |

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── common/        # Buttons, inputs, modals, etc.
│   ├── charts/        # Recharts wrapper components
│   ├── layout/        # Header, sidebar, page layouts
│   └── dnd/           # Drag and drop components
├── pages/             # Route-level page components
├── features/          # Feature-based modules (contacts, deals, etc.)
├── hooks/             # Custom React hooks
├── context/           # React Context providers
├── services/          # API calls and external services
├── utils/             # Helper functions and utilities
├── guards/            # Route guards and auth wrappers
├── types/             # TypeScript types/interfaces (if using TS)
├── constants/         # App-wide constants
└── styles/            # Global styles and Tailwind config
```

## Architecture Decisions

### Authentication
- JWT tokens stored in memory (preferred) or localStorage
- Mocked auth service initially, designed for easy swap to real API
- Auth state managed via dedicated AuthContext
- Automatic token refresh handling

### Authorization
- Role-based access control (RBAC)
- Roles: `admin`, `manager`, `sales_rep`, `viewer`
- Route guards wrap protected pages
- Component-level permission checks via `usePermissions` hook

### State Management
- **Local state**: useState for component-specific state
- **Shared state**: Context API for auth, theme, user preferences
- **Complex state**: Zustand for feature-specific stores (contacts, deals, pipeline)
- Avoid prop drilling beyond 2 levels

### Styling
- Tailwind CSS with custom design tokens
- Dark mode via `dark:` variants and CSS variables
- Component variants handled with `clsx` or `class-variance-authority`
- No inline styles except for dynamic values

## Coding Standards

### Component Patterns
```jsx
// Prefer functional components with hooks
const Component = ({ prop1, prop2 }) => {
  // 1. Hooks at the top
  // 2. Derived state / computations
  // 3. Event handlers
  // 4. Effects at the bottom before return

  return <div>...</div>
}
```

### File Naming
- Components: `PascalCase.jsx` (e.g., `ContactCard.jsx`)
- Hooks: `camelCase.js` with `use` prefix (e.g., `useContacts.js`)
- Utils: `camelCase.js` (e.g., `formatCurrency.js`)
- Constants: `SCREAMING_SNAKE_CASE` for values

### Import Order
1. React and external libraries
2. Internal components
3. Hooks and utilities
4. Types and constants
5. Styles

### Error Handling
- Wrap async operations in try/catch
- Use error boundaries for component trees
- Display user-friendly error messages
- Log errors for debugging (console in dev, service in prod)

## UI/UX Guidelines

### Design Principles
- **Minimal**: Remove unnecessary elements, focus on content
- **Consistent**: Reuse components, maintain spacing rhythm
- **Accessible**: ARIA labels, keyboard navigation, focus states
- **Responsive**: Mobile-first, breakpoints at sm/md/lg/xl

### Dark Mode
- Default to system preference
- User toggle persisted in localStorage
- Use semantic color tokens: `bg-surface`, `text-primary`, etc.
- Test both modes for contrast and readability

### Dashboard Components
- Cards with consistent padding (p-4 or p-6)
- Charts with proper legends and tooltips
- Tables with sorting, filtering, pagination
- Skeleton loaders during data fetch

## Design System

### Color Palette

#### Primary (Green)
| Token | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| `primary-50` | `#f0fdf4` | `green-50` | Subtle backgrounds |
| `primary-100` | `#dcfce7` | `green-100` | Hover states (light) |
| `primary-200` | `#bbf7d0` | `green-200` | Borders, dividers |
| `primary-300` | `#86efac` | `green-300` | Icons (inactive) |
| `primary-400` | `#4ade80` | `green-400` | Icons (active) |
| `primary-500` | `#22c55e` | `green-500` | **Primary buttons, links** |
| `primary-600` | `#16a34a` | `green-600` | Button hover |
| `primary-700` | `#15803d` | `green-700` | Button active/pressed |
| `primary-800` | `#166534` | `green-800` | Dark mode buttons |
| `primary-900` | `#14532d` | `green-900` | Dark mode hover |

#### Secondary (Black/Neutral)
| Token | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| `secondary-50` | `#fafafa` | `neutral-50` | Page background (light) |
| `secondary-100` | `#f5f5f5` | `neutral-100` | Card background (light) |
| `secondary-200` | `#e5e5e5` | `neutral-200` | Borders, dividers (light) |
| `secondary-300` | `#d4d4d4` | `neutral-300` | Disabled states |
| `secondary-400` | `#a3a3a3` | `neutral-400` | Placeholder text |
| `secondary-500` | `#737373` | `neutral-500` | Secondary text |
| `secondary-600` | `#525252` | `neutral-600` | Body text (light mode) |
| `secondary-700` | `#404040` | `neutral-700` | Headings (light mode) |
| `secondary-800` | `#262626` | `neutral-800` | Card background (dark) |
| `secondary-900` | `#171717` | `neutral-900` | Page background (dark) |
| `secondary-950` | `#0a0a0a` | `neutral-950` | True black, high contrast |

#### Semantic Colors
| Token | Light Mode | Dark Mode | Usage |
|-------|------------|-----------|-------|
| `success` | `#22c55e` | `#4ade80` | Success states, positive metrics |
| `warning` | `#f59e0b` | `#fbbf24` | Warnings, caution states |
| `error` | `#ef4444` | `#f87171` | Errors, destructive actions |
| `info` | `#3b82f6` | `#60a5fa` | Informational, neutral alerts |

#### Tailwind Config
```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',  // Default
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        surface: {
          light: '#ffffff',
          dark: '#171717',
        },
        card: {
          light: '#f5f5f5',
          dark: '#262626',
        }
      }
    }
  }
}
```

### Spacing Scale (8px Base)

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| `space-0` | 0px | `0` | Reset |
| `space-1` | 4px | `1` | Tight spacing, icon gaps |
| `space-2` | 8px | `2` | **Base unit**, inline elements |
| `space-3` | 12px | `3` | Compact padding |
| `space-4` | 16px | `4` | Default padding, form gaps |
| `space-5` | 20px | `5` | Medium spacing |
| `space-6` | 24px | `6` | Card padding, section gaps |
| `space-8` | 32px | `8` | Large gaps, section spacing |
| `space-10` | 40px | `10` | Page margins (mobile) |
| `space-12` | 48px | `12` | Section dividers |
| `space-16` | 64px | `16` | Page margins (desktop) |
| `space-20` | 80px | `20` | Hero sections |
| `space-24` | 96px | `24` | Major section breaks |

#### Spacing Guidelines
```
Card padding:      p-4 (16px) default, p-6 (24px) for larger cards
Form field gaps:   space-y-4 (16px)
Inline elements:   gap-2 (8px)
Section spacing:   py-8 (32px) or py-12 (48px)
Page padding:      px-4 sm:px-6 lg:px-8
```

### Typography Scale

#### Font Family
```js
// tailwind.config.js
fontFamily: {
  sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
  mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
}
```

#### Type Scale
| Token | Size | Line Height | Weight | Tailwind | Usage |
|-------|------|-------------|--------|----------|-------|
| `text-xs` | 12px | 16px | 400 | `text-xs` | Labels, captions, badges |
| `text-sm` | 14px | 20px | 400 | `text-sm` | Secondary text, table cells |
| `text-base` | 16px | 24px | 400 | `text-base` | **Body text default** |
| `text-lg` | 18px | 28px | 500 | `text-lg` | Lead paragraphs |
| `text-xl` | 20px | 28px | 600 | `text-xl` | Card titles, H4 |
| `text-2xl` | 24px | 32px | 600 | `text-2xl` | Section titles, H3 |
| `text-3xl` | 30px | 36px | 700 | `text-3xl` | Page titles, H2 |
| `text-4xl` | 36px | 40px | 700 | `text-4xl` | Hero text, H1 |
| `text-5xl` | 48px | 48px | 800 | `text-5xl` | Display, marketing |

#### Font Weights
| Token | Weight | Tailwind | Usage |
|-------|--------|----------|-------|
| `normal` | 400 | `font-normal` | Body text |
| `medium` | 500 | `font-medium` | Emphasis, labels |
| `semibold` | 600 | `font-semibold` | Subheadings, buttons |
| `bold` | 700 | `font-bold` | Headings |
| `extrabold` | 800 | `font-extrabold` | Display text |

#### Typography Patterns
```jsx
// Headings
<h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-50">
<h2 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50">
<h3 className="text-2xl font-semibold text-neutral-800 dark:text-neutral-100">
<h4 className="text-xl font-semibold text-neutral-800 dark:text-neutral-100">

// Body
<p className="text-base text-neutral-600 dark:text-neutral-400">
<span className="text-sm text-neutral-500 dark:text-neutral-500">

// Links
<a className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400">
```

### Component Patterns

#### Button Variants
```jsx
// Primary Button
<button className="
  px-4 py-2 rounded-lg font-semibold text-sm
  bg-primary-500 text-white
  hover:bg-primary-600 active:bg-primary-700
  focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
  disabled:opacity-50 disabled:cursor-not-allowed
  transition-colors duration-150
">

// Secondary Button
<button className="
  px-4 py-2 rounded-lg font-semibold text-sm
  bg-neutral-200 text-neutral-900
  dark:bg-neutral-700 dark:text-neutral-100
  hover:bg-neutral-300 dark:hover:bg-neutral-600
  focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2
  transition-colors duration-150
">

// Ghost Button
<button className="
  px-4 py-2 rounded-lg font-semibold text-sm
  text-neutral-600 dark:text-neutral-400
  hover:bg-neutral-100 dark:hover:bg-neutral-800
  focus:outline-none focus:ring-2 focus:ring-neutral-500
  transition-colors duration-150
">

// Danger Button
<button className="
  px-4 py-2 rounded-lg font-semibold text-sm
  bg-red-500 text-white
  hover:bg-red-600 active:bg-red-700
  focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2
  transition-colors duration-150
">
```

#### Card Component
```jsx
<div className="
  bg-white dark:bg-neutral-800
  border border-neutral-200 dark:border-neutral-700
  rounded-xl shadow-sm
  p-6
">
  <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
    Card Title
  </h3>
  <p className="mt-2 text-neutral-600 dark:text-neutral-400">
    Card content goes here.
  </p>
</div>
```

#### Input Field
```jsx
<div className="space-y-1">
  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">
    Label
  </label>
  <input
    type="text"
    className="
      w-full px-3 py-2 rounded-lg text-sm
      bg-white dark:bg-neutral-800
      border border-neutral-300 dark:border-neutral-600
      text-neutral-900 dark:text-neutral-100
      placeholder-neutral-400 dark:placeholder-neutral-500
      focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
      disabled:opacity-50 disabled:cursor-not-allowed
      transition-colors duration-150
    "
    placeholder="Placeholder text"
  />
</div>
```

#### Badge/Tag
```jsx
// Status badges
<span className="px-2 py-1 text-xs font-medium rounded-full bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300">
  Active
</span>

<span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">
  Pending
</span>

<span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300">
  Closed
</span>
```

#### Table
```jsx
<div className="overflow-x-auto rounded-lg border border-neutral-200 dark:border-neutral-700">
  <table className="min-w-full divide-y divide-neutral-200 dark:divide-neutral-700">
    <thead className="bg-neutral-50 dark:bg-neutral-800">
      <tr>
        <th className="px-4 py-3 text-left text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
          Column
        </th>
      </tr>
    </thead>
    <tbody className="bg-white dark:bg-neutral-900 divide-y divide-neutral-200 dark:divide-neutral-700">
      <tr className="hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">
        <td className="px-4 py-3 text-sm text-neutral-900 dark:text-neutral-100">
          Cell content
        </td>
      </tr>
    </tbody>
  </table>
</div>
```

#### Modal (with Headless UI)
```jsx
<Dialog className="relative z-50">
  <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
  <div className="fixed inset-0 flex items-center justify-center p-4">
    <Dialog.Panel className="
      w-full max-w-md
      bg-white dark:bg-neutral-800
      rounded-xl shadow-xl
      p-6
    ">
      <Dialog.Title className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
        Modal Title
      </Dialog.Title>
      <Dialog.Description className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
        Modal description text.
      </Dialog.Description>
      {/* Content */}
    </Dialog.Panel>
  </div>
</Dialog>
```

#### Sidebar Navigation
```jsx
<nav className="w-64 bg-neutral-900 text-neutral-100 h-screen p-4">
  <div className="mb-8">
    <span className="text-xl font-bold text-primary-500">CRM</span>
  </div>
  <ul className="space-y-1">
    <li>
      <a href="#" className="
        flex items-center gap-3 px-3 py-2 rounded-lg
        text-neutral-300 hover:text-white
        hover:bg-neutral-800
        transition-colors duration-150
      ">
        <IconDashboard className="w-5 h-5" />
        <span className="text-sm font-medium">Dashboard</span>
      </a>
    </li>
    <li>
      <a href="#" className="
        flex items-center gap-3 px-3 py-2 rounded-lg
        bg-primary-500/10 text-primary-500
      ">
        <IconContacts className="w-5 h-5" />
        <span className="text-sm font-medium">Contacts</span>
      </a>
    </li>
  </ul>
</nav>
```

## Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Production build
npm run preview      # Preview production build

# Testing
npm run test         # Run tests
npm run test:watch   # Watch mode

# Linting
npm run lint         # ESLint check
npm run lint:fix     # Auto-fix issues
```

## Key Features to Implement

### Dashboard
- Overview metrics (cards with KPIs)
- Sales pipeline chart (Recharts)
- Recent activity feed
- Quick actions

### Contacts Management
- List view with search/filter
- Contact detail page
- Add/edit contact forms
- Import/export functionality

### Deals Pipeline
- Kanban board (React Beautiful DND)
- Deal cards with status
- Drag to update stage
- Pipeline value calculations

### Reports
- Date range selectors
- Multiple chart types
- Data export (CSV/PDF)
- Saved report templates

## Mock Data Strategy

Until backend is ready:
- Use `src/mocks/` directory for mock data
- Simulate API delays with `setTimeout`
- Mock service functions mirror real API structure
- Easy toggle between mock and real services

```js
// services/api.js
const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true'

export const getContacts = USE_MOCKS
  ? mockGetContacts
  : realGetContacts
```

## Performance Considerations

- Lazy load routes with `React.lazy()`
- Memoize expensive computations with `useMemo`
- Virtualize long lists (react-window)
- Debounce search inputs
- Optimize re-renders with `React.memo` where needed

## Security Notes

- Never store sensitive data in localStorage (use memory for tokens when possible)
- Sanitize user inputs
- Validate on both client and server
- Use HTTPS in production
- Implement CSRF protection when connecting to real backend
