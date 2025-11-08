# Design Guidelines: Modern Voting Platform

## Design Approach
**Design System Foundation**: Linear + Vercel aesthetic - clean, purposeful, with exceptional typography and subtle depth. Focus on clarity, speed, and trust-building through minimalist modern design.

**Core Principles**:
- Clarity over decoration - every element serves the voting experience
- Trust signals through clean, professional presentation
- Instant visual feedback for all interactions
- Seamless authentication flow that doesn't disrupt voting intent

---

## Typography

**Font Family**: Inter (via Google Fonts CDN)

**Hierarchy**:
- **Display/Hero**: 4xl-6xl, font-bold (poll titles, main headings)
- **Headings**: 2xl-3xl, font-semibold (section titles, admin dashboard)
- **Body Large**: lg, font-medium (voting options, important labels)
- **Body**: base, font-normal (descriptions, form fields)
- **Small**: sm, font-normal (metadata, timestamps, helper text)
- **Micro**: xs, font-medium (badges, status indicators)

---

## Layout System

**Spacing Units**: Consistently use Tailwind units of **2, 4, 6, 8, 12, 16** (e.g., p-4, gap-8, my-12)

**Container Strategy**:
- Admin dashboard: Full-width with max-w-7xl centered
- Poll creation: max-w-4xl for focused content
- Voting interface: max-w-3xl for optimal readability
- Authentication popup: max-w-md, centered overlay

**Grid Patterns**:
- Admin poll list: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Voting options: Single column stack for clarity (avoid multi-column for voting choices)
- Poll option editor: Flexible single-column with image preview

---

## Component Library

### Core UI Elements

**Buttons**:
- Primary CTA: Rounded-lg, px-6 py-3, font-medium
- Secondary: Border-2, rounded-lg, px-6 py-3
- Icon buttons: Square aspect, p-2, rounded-md
- When placed over images: backdrop-blur-md with semi-transparent background

**Input Fields**:
- Height: h-12 for all text inputs
- Border: border-2, rounded-lg
- Focus state: Ring-2 with offset
- Consistent padding: px-4
- Label: font-medium, mb-2, positioned above input

**Cards**:
- Poll cards in admin: Rounded-xl, p-6, border, with hover lift effect
- Voting option cards: Rounded-lg, p-4, border-2 (thick border for selection state)
- Results cards: Rounded-lg with progress bars

### Navigation

**Admin Dashboard Header**:
- Fixed top bar, h-16
- Logo/site name left, admin controls right
- "Create New Poll" primary CTA prominently placed
- Minimal, clean separation from content

**Poll View Navigation**:
- Minimal header showing poll creator info
- Back navigation if needed
- No distracting elements during voting flow

### Forms

**Authentication Popup**:
- Modal overlay: backdrop-blur-sm with dark overlay
- Modal card: max-w-md, rounded-2xl, p-8, centered
- Clean close button (X) top-right
- Stacked form fields with generous spacing (gap-6)
- Single "Username or Email" field with helpful placeholder
- Password field with show/hide toggle icon
- Large sign-up button spanning full width
- Micro text below explaining username vs email detection

**Poll Creation Form**:
- Vertical flow with clear section breaks
- Poll title: Large text input (text-2xl when typing)
- Image upload zones: Dashed border, rounded-lg, drag-and-drop area with icon
- Add option button: Subtle, positioned after each option
- Image preview: Rounded-lg, aspect-video or aspect-square
- Remove option: Small icon button on hover over option card

**Voting Interface**:
- Large, touch-friendly option cards
- Radio-style selection (only one active at a time)
- Selected state: Thick border, subtle background shift
- Submit vote: Fixed bottom bar with backdrop-blur or prominent button at bottom

### Data Displays

**Poll Options Display**:
- Image (if provided): aspect-video, rounded-lg, object-cover, mb-4
- Option text: text-lg, font-medium
- Clean card with hover state for interactivity feedback

**Results View**:
- Horizontal bar charts showing vote percentages
- Vote count displayed: font-semibold
- Winner highlighted with subtle accent treatment
- Total votes summary at top

### Overlays

**Authentication Modal**: 
- Z-index layered above all content
- Dismissible by clicking outside (with confirmation if partially filled)
- Smooth fade-in animation
- Lock scroll on body when active

**Success/Error States**:
- Toast notifications: Top-right, rounded-lg, slide-in animation
- Inline validation: Below fields, text-sm, immediate feedback

---

## Images

**Poll Option Images**:
- Aspect ratio: 16:9 (aspect-video) for consistency
- Upload placeholder: Dashed border with upload icon and "Add image" text
- Image previews: Fully rounded corners (rounded-lg), object-cover

**Admin Dashboard**:
- Poll thumbnails: aspect-video, rounded-lg in grid layout
- Empty state illustration: Centered, friendly graphic encouraging first poll creation

**Hero/Landing** (if creating public landing page):
- Not applicable - voting interface is direct and focused

---

## Animations

**Minimal, purposeful only**:
- Modal fade-in: 200ms ease
- Card hover lift: translateY(-2px), 150ms
- Button press: Subtle scale (0.98), 100ms
- Success feedback: Check mark icon with scale-in
- Loading states: Subtle spinner, no skeleton screens

---

## Page-Specific Layouts

### Admin Dashboard
- Clean header with "Create Poll" CTA
- Grid of existing polls (3 columns on desktop)
- Each poll card shows: thumbnail, title, vote count, creation date, "View Results" link
- Empty state with friendly illustration when no polls exist

### Poll Creation Page
- Centered form, max-w-4xl
- Poll title input at top (prominent)
- "Add Voting Option" cards stacked vertically
- Each option: Image upload + text description
- Dynamic add/remove option buttons
- Preview mode toggle
- "Publish Poll" button at bottom (primary, large)

### Voting Page
- Poll title: Large, centered at top
- Authentication popup overlays immediately if not signed in
- Voting options: Stacked cards, single column
- Each option: Image (if present) + text, selectable card
- Fixed "Submit Vote" at bottom or prominent after options
- After voting: Automatic redirect to results view

### Results Page
- Poll title at top
- Total votes count
- Horizontal bar chart for each option showing percentage
- Option details: Image thumbnail, name, vote count, percentage
- "Share Poll" button to copy link