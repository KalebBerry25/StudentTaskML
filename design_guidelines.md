# Campus Task Manager - Design Guidelines

## Design Approach
**System Selected:** Material Design with productivity app inspirations (Linear, Notion, Google Calendar)

**Rationale:** This is a utility-focused productivity application requiring data-dense layouts, clear information hierarchy, and consistent interaction patterns. Material Design provides robust component foundations while allowing customization for student-oriented aesthetics.

## Typography Hierarchy

**Font Families:**
- Primary: Inter (via Google Fonts) - body text, UI elements
- Display: Space Grotesk (via Google Fonts) - headings, emphasis

**Type Scale:**
- Page Titles: text-3xl font-bold (Space Grotesk)
- Section Headers: text-xl font-semibold (Space Grotesk)
- Subsections: text-lg font-medium (Inter)
- Body Text: text-base font-normal (Inter)
- Captions/Labels: text-sm font-medium (Inter)
- Small Text: text-xs font-normal (Inter)

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12 for consistent rhythm
- Component padding: p-4, p-6, p-8
- Section gaps: gap-6, gap-8
- Card spacing: space-y-4, space-y-6
- Icon-text gaps: gap-2

**Grid Structure:**
- Main Container: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- Sidebar Navigation: Fixed w-64 (desktop), drawer on mobile
- Content Area: flex-1 with appropriate max-width constraints
- Analytics Cards: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6

## Component Library

### Navigation
**Sidebar:**
- Fixed left navigation (w-64) with logo at top
- Navigation items with icons (Heroicons) aligned left
- Active state with subtle background treatment
- User profile section at bottom with avatar, name, role
- Mobile: Collapsible drawer with hamburger trigger

### Calendar Interface
**Monthly Grid:**
- 7-column grid for weekdays
- Day cells with equal height (min-h-24)
- Task indicators as small pills within cells (max 3 visible, "+N more" for overflow)
- Header showing month/year with prev/next navigation arrows
- Clear visual separation between current month and adjacent dates

**Task Pills (within calendar):**
- Small rounded rectangles (rounded-md px-2 py-1)
- Text truncation with ellipsis (truncate)
- Time display in text-xs

### Cards & Containers
**Standard Card:**
- Rounded corners (rounded-lg)
- Subtle border treatment
- Padding: p-6
- Stack content vertically (space-y-4)

**Metric Cards (Analytics):**
- Grid layout for 3-4 metrics across
- Large number display (text-4xl font-bold)
- Label below (text-sm text-gray-600)
- Icon in corner (Heroicons, w-8 h-8)

### Modals & Overlays
**Task Detail/Create Modal:**
- Centered overlay with backdrop (backdrop-blur-sm)
- Modal container: max-w-2xl, rounded-xl, p-8
- Header with title and close button (X icon)
- Form sections with clear spacing (space-y-6)
- Footer with action buttons right-aligned

**Form Elements:**
- Input fields: Full-width with consistent height (h-10), rounded-md border
- Labels: text-sm font-medium, mb-2 spacing
- Dropdowns: Styled select with chevron icon
- Checkboxes/Toggles: Material Design style switches
- Date/Time Pickers: Calendar popup interface
- Text Areas: min-h-32 for descriptions

### Data Visualization (Analytics Page)
**Chart Containers:**
- Padding: p-6
- Charts fill container width
- Axis labels: text-xs
- Grid lines: subtle opacity
- Legend positioned top-right with small pills

**Heatmap:**
- Grid with days (rows) × hours (columns)
- Cell size: Consistent square ratio
- Hover state shows exact values in tooltip

**Optimization Panel:**
- List items with icon bullets (Heroicons: lightbulb, clock, etc.)
- Each suggestion as separate card-like container
- Clear action-oriented text

### Reminder Settings
**Priority Levels Section:**
- Three-row layout for High/Medium/Low
- Each row: Label (left), time selector (right)
- Time inputs with dropdown format

**Quiet Hours Configuration:**
- Time range picker (From/To)
- Toggle switches for Weekend Mode
- Visual indication of enabled states

**Sound Options:**
- Radio button group (vertical stack)
- Each option with descriptive label
- Audio preview icon (play button)

### Buttons & Actions
**Primary Actions:**
- Solid fill, rounded-md, px-6 py-2.5
- Icons preceding text (gap-2)
- Prominent sizing (text-base font-medium)

**Secondary Actions:**
- Border style, transparent background
- Same sizing as primary

**Icon Buttons:**
- Square (w-10 h-10), rounded-md
- Icon centered (w-5 h-5)

### Quick Rearrange Panel (Analytics)
**Drag Items:**
- List format with grab handle icon (left)
- Task name, time indicator, duration
- Drag-and-drop visual feedback via subtle scale
- Reorder vertically with smooth transitions

### Icons
**Library:** Heroicons (outline style) via CDN
**Common Uses:**
- calendar-days (calendar views)
- chart-bar (analytics)
- bell (reminders)
- cog-6-tooth (settings)
- plus (create actions)
- x-mark (close/dismiss)
- chevron-left/right (navigation)
- clock (time indicators)

## Responsive Behavior
**Breakpoints:**
- Mobile: Single column, drawer navigation, stacked cards
- Tablet (md:): 2-column grids, visible sidebar
- Desktop (lg:): Full multi-column layouts, expanded analytics

**Calendar Responsiveness:**
- Mobile: Compact view with abbreviated day names, smaller cells
- Desktop: Full spacing with readable text

## Accessibility
- Minimum touch target: 44×44px for interactive elements
- Focus visible states on all interactive components
- ARIA labels for icon-only buttons
- Keyboard navigation throughout calendar and forms
- Form validation with clear error messages below inputs

## Animation Constraints
Minimal animations - productivity focus:
- Modal entry/exit: Simple fade (150ms)
- Dropdown menus: Slide down (100ms)
- NO scroll animations, parallax, or decorative motion
- Hover states: Instant visual feedback without transitions