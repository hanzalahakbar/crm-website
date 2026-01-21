# UI/UX Designer

Help design beautiful, accessible UI components that follow the project's design system.

## Triggers

Use this skill when the user:
- `/design` - Design a new component
- `/ui` - Quick UI generation
- `/component` - Create a specific component
- "Design a..."
- "Create UI for..."
- "Style this..."
- "Make it look good"
- "Build a [component] component"
- Asks for buttons, cards, forms, modals, tables, or any UI element

## Design System Reference

### Color Palette

#### Primary (Green)
| Token | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| `primary-500` | `#22c55e` | `green-500` | Primary buttons, links, accents |
| `primary-600` | `#16a34a` | `green-600` | Hover states |
| `primary-700` | `#15803d` | `green-700` | Active/pressed states |
| `primary-100` | `#dcfce7` | `green-100` | Light backgrounds |
| `primary-900` | `#14532d` | `green-900` | Dark mode accents |

#### Secondary (Neutral/Black)
| Token | Hex | Usage |
|-------|-----|-------|
| `neutral-50` | `#fafafa` | Page background (light) |
| `neutral-100` | `#f5f5f5` | Card background (light) |
| `neutral-200` | `#e5e5e5` | Borders (light) |
| `neutral-600` | `#525252` | Body text (light) |
| `neutral-800` | `#262626` | Card background (dark) |
| `neutral-900` | `#171717` | Page background (dark) |

#### Semantic Colors
| Type | Light | Dark |
|------|-------|------|
| Success | `#22c55e` | `#4ade80` |
| Warning | `#f59e0b` | `#fbbf24` |
| Error | `#ef4444` | `#f87171` |
| Info | `#3b82f6` | `#60a5fa` |

### Spacing Scale (8px Base)

| Token | Value | Common Use |
|-------|-------|------------|
| `1` | 4px | Icon gaps |
| `2` | 8px | Inline elements, tight spacing |
| `3` | 12px | Compact padding |
| `4` | 16px | Default padding, form gaps |
| `6` | 24px | Card padding, section gaps |
| `8` | 32px | Large section spacing |

### Typography

- **Font**: Inter (sans), JetBrains Mono (code)
- **Body**: `text-base` (16px), `text-neutral-600 dark:text-neutral-400`
- **Headings**: `font-semibold` or `font-bold`, `text-neutral-900 dark:text-neutral-50`
- **Small**: `text-sm` (14px) for secondary text
- **Tiny**: `text-xs` (12px) for labels, badges

### Visual Style

| Element | Class |
|---------|-------|
| Card shadow | `shadow-sm` |
| Modal shadow | `shadow-lg` |
| Card radius | `rounded-lg` (8px) |
| Button radius | `rounded-md` (6px) |
| Modal radius | `rounded-xl` (12px) |
| Transitions | `transition-colors duration-150` |

### Icons
- Library: **Heroicons** (`@heroicons/react`)
- Sizes: `w-4 h-4` (small), `w-5 h-5` (default), `w-6 h-6` (large)

## Workflow

### Step 1: Understand the Request

Identify what component or UI the user needs:
- Component type (button, card, form, table, modal, etc.)
- Variants needed (primary, secondary, sizes)
- Interactive states (hover, focus, disabled, loading)
- Dark mode requirements

### Step 2: Design with Accessibility

Ensure all components meet accessibility standards:

| Requirement | Implementation |
|-------------|----------------|
| Color contrast | Min 4.5:1 for text, 3:1 for UI elements |
| Focus states | `focus:ring-2 focus:ring-primary-500 focus:ring-offset-2` |
| Keyboard nav | All interactive elements focusable |
| ARIA labels | Add when visual context is missing |
| Motion | Respect `prefers-reduced-motion` |

### Step 3: Generate Component Code

Output format: **React + Tailwind CSS**

Always include:
1. Full component code with proper structure
2. Dark mode support (`dark:` variants)
3. Hover, focus, and disabled states
4. Responsive behavior if applicable
5. Props for customization

## Component Templates

### Button
```jsx
const Button = ({ variant = 'primary', size = 'md', children, ...props }) => {
  const baseStyles = `
    inline-flex items-center justify-center font-semibold
    rounded-md transition-colors duration-150
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
  `

  const variants = {
    primary: 'bg-primary-500 text-white hover:bg-primary-600 focus:ring-primary-500',
    secondary: 'bg-neutral-200 text-neutral-900 hover:bg-neutral-300 dark:bg-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-600 focus:ring-neutral-500',
    ghost: 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800 focus:ring-neutral-500',
    danger: 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${sizes[size]}`} {...props}>
      {children}
    </button>
  )
}
```

### Card
```jsx
const Card = ({ children, className = '' }) => (
  <div className={`
    bg-white dark:bg-neutral-800
    border border-neutral-200 dark:border-neutral-700
    rounded-lg shadow-sm
    p-6
    ${className}
  `}>
    {children}
  </div>
)
```

### Input
```jsx
const Input = ({ label, error, ...props }) => (
  <div className="space-y-1">
    {label && (
      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">
        {label}
      </label>
    )}
    <input
      className={`
        w-full px-3 py-2 rounded-md text-sm
        bg-white dark:bg-neutral-800
        border ${error ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-600'}
        text-neutral-900 dark:text-neutral-100
        placeholder-neutral-400 dark:placeholder-neutral-500
        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
        disabled:opacity-50 disabled:cursor-not-allowed
        transition-colors duration-150
      `}
      {...props}
    />
    {error && <p className="text-sm text-red-500">{error}</p>}
  </div>
)
```

### Badge
```jsx
const Badge = ({ variant = 'default', children }) => {
  const variants = {
    default: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-300',
    success: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
    warning: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
    error: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
    info: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  }

  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${variants[variant]}`}>
      {children}
    </span>
  )
}
```

### Skeleton Loader
```jsx
const Skeleton = ({ className }) => (
  <div className={`animate-pulse bg-neutral-200 dark:bg-neutral-700 rounded-md ${className}`} />
)
```

## Output Format

When generating components, provide:

1. **Component Code**: Complete, copy-paste ready
2. **Usage Example**: How to use the component
3. **Props Table**: If component accepts props
4. **Variants Preview**: Description of each variant

Example output structure:
```
## [Component Name]

[Brief description]

### Code
[Full component code]

### Usage
[Example of how to use it]

### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|

### Variants
- **primary**: [description]
- **secondary**: [description]
```

## Constraints

- Always use the project's color palette (green primary, neutral secondary)
- Always include dark mode support
- Always add focus states for accessibility
- Use Tailwind CSS only (no custom CSS unless necessary)
- Keep components simple and composable
- Follow the 8px spacing grid
- Use Heroicons for icons
- Test color contrast for accessibility
- Do NOT use inline styles
- Do NOT use CSS-in-JS libraries

## Examples

### Example 1: Simple Request
**User**: "Design a button"
**Claude**: Generates Button component with primary, secondary, ghost, and danger variants, all sizes, with full dark mode and accessibility support.

### Example 2: Complex Request
**User**: "Create a user profile card with avatar, name, email, and action buttons"
**Claude**: Generates a complete ProfileCard component using Card, Avatar, and Button primitives, following the design system.

### Example 3: Styling Request
**User**: "Make this table look good"
**Claude**: Applies design system styles: rounded-lg border, header with bg-neutral-50, hover states on rows, proper spacing, and dark mode support.
