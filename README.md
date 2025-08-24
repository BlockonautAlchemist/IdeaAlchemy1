# IdeaAlchemy Landing Page

A high-converting, dark-themed landing page for IdeaAlchemy - a service that helps founders transform ideas into AI-powered prototypes in under a week.

## 🎨 Design System

### Colors
- **Background**: `#0B0B12` (deep dark violet/black)
- **Foreground/Text**: `#F5F5F7` (off-white)
- **Primary Accent**: `#FED66D` (gold - evokes alchemy/gold-making)
- **Secondary Accent**: `#AD19D1` (mystical purple)
- **Tertiary Accent**: `#5CFBF7` (aqua glow)

### Typography
- **Headings**: Playfair Display (serif, mystical feel)
- **Body**: Inter (clean, modern sans-serif)

### Key CSS Classes
- `.btn-primary` - Gold gradient buttons with hover effects
- `.btn-secondary` - Aqua outline buttons
- `.alchemy-glow` - Adds subtle glow animation on hover
- `.mystical-bg` - Background gradient with mystical colors
- `.energy-line` - Gradient divider lines between sections

## 🏗️ Structure

### Components
- **Header** - Sticky navigation with mobile menu
- **HeroSection** - Main value proposition with dual CTAs
- **OutcomesBar** - 4 key value highlights
- **HowItWorks** - 3-step process explanation
- **WhatYouReceive** - Detailed deliverables breakdown
- **WhyChooseUs** - 4 key differentiators
- **Pricing** - Two package options with clear CTAs
- **FAQ** - Accordion-style frequently asked questions
- **FinalCTA** - Bottom conversion section
- **Footer** - Contact info and links
- **IdeaIntakeForm** - Complete form with validation
- **IdeaIntakeModal** - Modal wrapper for the form

## 🚀 Features

### Performance
- Mobile-first responsive design
- Lazy loading for images
- Optimized CSS with Tailwind
- Fast load times with Next.js

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- High contrast ratios (AA+ compliant)
- Keyboard navigation support
- Focus indicators

### SEO
- Complete meta tags and Open Graph
- Twitter Cards support
- JSON-LD structured data
- Semantic markup
- Optimized page titles and descriptions

### Analytics
- Data attributes on all CTAs for tracking
- Form submission tracking
- Conversion funnel analytics ready

## 🔧 Customization Guide

### Changing Colors
Update the color palette in `app/globals.css`:

```css
:root {
  --gold: #YOUR_GOLD_COLOR;
  --purple: #YOUR_PURPLE_COLOR;
  --aqua: #YOUR_AQUA_COLOR;
}
```

And in `tailwind.config.ts` for the color system.

### Updating Pricing
Modify the packages array in `components/Pricing.tsx`:

```javascript
const packages = [
  {
    name: 'Your Package Name',
    price: '$XXX',
    // ... other properties
  }
];
```

### Customizing Copy
All text content is in the respective component files. Key sections:
- Hero copy: `components/HeroSection.tsx`
- Value propositions: `components/WhyChooseUs.tsx`
- Process steps: `components/HowItWorks.tsx`
- FAQ content: `components/FAQ.tsx`

### Branding Changes
Update the logo and brand name in:
- `components/Header.tsx` - Navigation logo
- `components/Footer.tsx` - Footer branding
- `app/layout.tsx` - Site metadata

### Form Integration
The intake form in `components/IdeaIntakeForm.tsx` currently uses a placeholder API. To integrate with your backend:

1. Update the API endpoint in the `handleSubmit` function
2. Modify the form fields as needed
3. Add any additional validation rules

## 🛠️ Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📱 Mobile Optimization

The design is mobile-first with specific breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px  
- Desktop: > 1024px

All components are fully responsive with optimized layouts for each screen size.

## 🔍 SEO Configuration

Update the metadata in `app/layout.tsx` for your domain:
- `metadataBase` - Your actual domain
- Open Graph images - Add your og-image.jpg
- Google verification - Add your verification code
- Social media handles - Update Twitter and LinkedIn URLs

## 📊 Analytics Integration

The page includes data-analytics attributes on all conversion elements:
- `data-analytics="header-cta-start-prototype"`
- `data-analytics="hero-cta-start-prototype"`
- `data-analytics="pricing-prototype-package"`
- etc.

Connect these to your analytics platform (Google Analytics, Mixpanel, etc.) to track conversions and user behavior.

## 🚀 Deployment

This Next.js app is configured for static export and can be deployed to:
- Vercel (recommended)
- Netlify
- GitHub Pages
- Any static hosting provider

The `next.config.js` is already configured for static export.

---

Built with ❤️ using Next.js, Tailwind CSS, and the magic of alchemy ✨# IdeaAlchemy1
