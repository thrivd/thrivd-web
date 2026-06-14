# Thrivd - Python Cohort 1.0 Landing Page

A modern, professional landing page for Thrivd Education Platform's Python Cohort 1.0 launch.

## 🚀 Features

- **Hero Section**: Compelling headline with early bird stats
- **Features Showcase**: 6 key benefits of the program
- **Course Overview**: Detailed program information
- **Comprehensive Curriculum**: 12-week learning path breakdown
- **Testimonials**: Success stories from graduates
- **Pricing Plans**: 3 flexible pricing tiers
- **Call-to-Action**: Strategic conversion points
- **Responsive Design**: Mobile-first, works on all devices
- **Professional Branding**: Green & white color scheme

## 🛠 Tech Stack

- **Framework**: Next.js 14
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Node Version**: 18+

## 📦 Installation

1. **Clone or navigate to the project**:
```bash
cd /Users/zenitsu/Documents/Thrivd
```

2. **Install dependencies**:
```bash
npm install
```

3. **Run the development server**:
```bash
npm run dev
```

4. **Open in browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── globals.css         # Global styles and Tailwind imports
│   └── page.tsx            # Main landing page
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section
│   ├── Features.tsx        # Key features
│   ├── CourseOverview.tsx  # Program overview
│   ├── Curriculum.tsx      # 12-week curriculum
│   ├── Testimonials.tsx    # Student testimonials
│   ├── Pricing.tsx         # Pricing tiers
│   ├── CTA.tsx             # Call-to-action
│   └── Footer.tsx          # Footer with links
```

## 🎨 Customization

### Colors
Edit the color scheme in `tailwind.config.ts`:
```typescript
colors: {
  primary: '#10b981',        // Main green
  'primary-dark': '#059669', // Darker green
  'primary-light': '#6ee7b7' // Lighter green
}
```

### Content
- Update course details in [Curriculum.tsx](src/components/Curriculum.tsx)
- Modify pricing in [Pricing.tsx](src/components/Pricing.tsx)
- Add real testimonials in [Testimonials.tsx](src/components/Testimonials.tsx)
- Update contact info in [Footer.tsx](src/components/Footer.tsx)

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: > 1024px (lg)

## 🚀 Deployment

### Build for production:
```bash
npm run build
npm start
```

### Deploy to Vercel (recommended for Next.js):
```bash
npm install -g vercel
vercel
```

## 📝 Next Steps

1. Replace placeholder images with actual course visuals
2. Integrate email signup for waitlist
3. Add Google Analytics
4. Set up email notifications
5. Create separate pages (About, Blog, Contact)
6. Implement user dashboard for enrolled students

## 📄 License

Copyright © 2026 Thrivd Education. All rights reserved.

## 💬 Support

For questions or support, contact: info@thrivd.com
# thrivd-web
