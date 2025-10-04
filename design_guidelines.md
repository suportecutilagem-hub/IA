# MANNY - Design Guidelines

## Design Approach
**Reference-Based Approach**: Modern wellness/beauty app aesthetic inspired by feminine tech products with strong emphasis on approachability and professionalism. Think Canva's friendly interface meets beauty industry sophistication.

## Core Design Principles
- **Empowerment through Design**: Every element should feel supportive and confidence-building
- **Professional yet Approachable**: Balance between expertise and warmth
- **Clear Information Hierarchy**: Instant visual understanding of different functional areas
- **Smooth Interactions**: Ultra-smooth animations that feel premium without being distracting

## Color System

### Light Mode
- **Primary Background**: #FFFFFF (pure white)
- **Primary Rose**: #F8D7DA (soft rose - main brand color)
- **Rose Accent**: #F1A7B0 (stronger rose for emphasis)
- **Rose Light**: #FFD6E0 (subtle backgrounds)
- **Text Primary**: #333333 (charcoal for main text)

### Dark Mode
- **Primary Background**: #1E1E1E (rich dark gray)
- **Primary Rose**: #F8D7DA (rose - inverted as primary text/accent)
- **Accent Glow**: Add soft neon rose glow effect to interactive elements
- **Cards/Surfaces**: #2A2A2A (slightly lighter than background)

### Category-Specific Accent Colors
- **Técnicas** (Techniques): Rose (#F8D7DA)
- **Marketing & Vendas**: Coral/Peach (#FF9AA2)
- **Finanças**: Gold/Amber (#FFD700 tones)
- **Atendimento**: Soft Purple (#E4C1F9)
- **Autoestima**: Lilac (#C7B8EA)
- **Organização**: Mint (#B5EAD7)
- **Saúde**: Sage Green (#C9E4CA)

## Typography

### Font Families
- **Headings**: 'Poppins', sans-serif (weights: 400, 500, 600, 700)
- **Body Text**: 'Inter', sans-serif (weights: 400, 500, 600)

### Type Scale
- **Hero Title**: text-4xl md:text-5xl font-bold (Poppins)
- **Section Headings**: text-2xl md:text-3xl font-semibold (Poppins)
- **Card Titles**: text-lg md:text-xl font-medium (Poppins)
- **Body Text**: text-base (Inter)
- **Small Text**: text-sm (Inter)

## Layout System

### Spacing Primitives
Use Tailwind units: **2, 4, 6, 8, 12, 16, 20** (e.g., p-4, m-8, gap-6)

### Container Structure
- **Max Width**: max-w-7xl for main content container
- **Padding**: px-4 md:px-6 lg:px-8 for responsive edge spacing
- **Section Spacing**: py-12 md:py-16 lg:py-20 between major sections

### Grid System
- **Icon Grid**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- **Gap**: gap-6 md:gap-8 for icon cards

## Component Library

### Hero Section
- **Layout**: Centered, full-width with gradient background (rose tones)
- **Content**: 
  - Large greeting: "💅 Olá, eu sou a MANNY — sua mentora de manicure!"
  - Subheading: "✨ Vamos cuidar do seu sucesso juntas?"
  - Dark/Light mode toggle button (🌙/☀️) in top-right corner
- **Background**: Subtle gradient from #F8D7DA to #FFD6E0

### Icon Cards (7 Categories)
- **Style**: Ultra-realistic 3D-style icons with smooth hover animations
- **Card Design**:
  - Border radius: rounded-2xl (16px)
  - Shadow: Soft shadow that lifts on hover
  - Padding: p-6 md:p-8
  - Background: White (light mode) / #2A2A2A (dark mode)
- **Icon Treatment**:
  - Large size: 48px-64px
  - Animated on hover: subtle scale (1.05) and glow effect
  - Use emoji combinations as shown: 🩷✂️, 💸📈, 🧾💰, 💬🤝, 🧘‍♀️💖, 📅🕐, 🩺✋
- **Text**: 
  - Title: Bold, 18-20px
  - Description: 2-3 lines, 14px, subtle gray

### Chat Interface
- **Layout**: Modal overlay OR dedicated page per category
- **Header**: Category-specific colored banner with icon
- **Messages**: 
  - User messages: Aligned right, rose background
  - MANNY messages: Aligned left, white/gray background
  - Bubble style: rounded-2xl with tail
- **Input**: Fixed bottom bar with rounded input and send button
- **History**: LocalStorage persistence with clear history option

### Dark Mode Toggle
- **Position**: Fixed top-right corner
- **Icon**: 🌙 (dark mode) / ☀️ (light mode)
- **Button Style**: Circular, semi-transparent background with backdrop blur
- **Transition**: Smooth 300ms transition for all color changes

### Motivational Quotes Section
- **Layout**: Horizontal card on main screen
- **Auto-rotation**: Daily quote changes automatically
- **Style**: Italic text, rose background, sparkle emoji decoration ✨
- **Content**: Empowering phrases for manicurists

## Animations

### Micro-interactions
- **Icon Hover**: Scale 1.05, subtle glow, 200ms ease-out
- **Button Hover**: Brightness 1.1, 150ms ease
- **Card Entrance**: Fade in + slide up (staggered), 400ms ease-out
- **Mode Toggle**: Smooth color transition, 300ms ease-in-out

### Chat Animations
- **Message Entry**: Slide in from respective side, 250ms ease-out
- **Typing Indicator**: Pulsing dots animation
- **Send Button**: Scale bounce on click

## Responsive Behavior

### Mobile (< 768px)
- Single column icon grid
- Larger touch targets (min 44px)
- Simplified navigation
- Full-screen chat modals

### Tablet (768px - 1024px)
- Two column icon grid
- Comfortable spacing
- Side-by-side chat option

### Desktop (> 1024px)
- Three to four column icon grid
- Enhanced hover states
- Split-screen chat interface option

## Accessibility

### Color Contrast
- Maintain WCAG AA standards (4.5:1 for text)
- Dark mode: Ensure rose text has sufficient contrast on dark backgrounds

### Interactive Elements
- Clear focus states with rose outline
- Keyboard navigation support
- ARIA labels for all icons and buttons
- Screen reader friendly chat history

## Key UX Principles

1. **Instant Recognition**: Each category clearly identifiable by icon + color
2. **Minimal Friction**: One click to start chatting in any category
3. **Persistent Context**: Chat history preserved across sessions
4. **Emotional Support**: Design reinforces confidence and professionalism
5. **Mobile-First**: Optimize for manicurists using phones between clients

## Brand Personality Expression

- **Tone**: Feminine, professional, supportive, modern
- **Visual Language**: Soft curves, gentle shadows, warm colors
- **Emoji Usage**: Strategic, meaningful, ultra-realistic style preferred
- **Interaction Feel**: Smooth, responsive, delightful without being gimmicky