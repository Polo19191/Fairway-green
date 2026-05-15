# Fairway Green Publishing Website

A modern, responsive website for Fairway Green Publishing featuring books on personal and business branding by MinNefer Mjayi Mernahkem.

## Features

- **Next.js 14** - Latest React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Modern utility-first styling
- **Responsive Design** - Mobile-first approach
- **SEO Optimized** - Metadata and structured content
- **Interactive Components** - Newsletter signup, smooth scrolling
- **Book Catalog** - Display 15+ books with details

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Polo19191/Fairway-green.git
cd Fairway-green
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

## Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   └── BrandingBooksWebsite.tsx  # Main website component
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── next.config.js          # Next.js configuration
```

## Customization

### Update Author Information
Edit `components/BrandingBooksWebsite.tsx` to update:
- Author name
- Author bio
- Contact email

### Add Books
Add new book objects to the `books` array in the component:

```typescript
{
  category: 'Personal Branding',
  title: 'Your Book Title',
  subtitle: 'Your subtitle here',
  description: 'Book description...',
  status: 'Available Now' | 'Coming Soon',
  publisher: 'Fairway Green Publishing',
}
```

### Update Styling
Modify colors and styles in `tailwind.config.js` or override Tailwind classes directly in components.

## Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Deploy automatically on every push

### Deploy to Other Platforms

```bash
npm run build
npm run start
```

## Environment Variables

Create a `.env.local` file for any environment-specific variables needed for email services, analytics, etc.

## Technologies Used

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Font**: System fonts (optimized)
- **Deployment**: Vercel (recommended)

## Features to Add

- [ ] Email service integration (Mailchimp, ConvertKit, etc.)
- [ ] Blog section for author posts
- [ ] Book purchase links (Amazon, etc.)
- [ ] Author testimonials carousel
- [ ] Social media integration
- [ ] Analytics tracking
- [ ] Contact form with backend

## License

Copyright © 2026 MinNefer Mjayi Mernahkem. All rights reserved.

## Support

For issues or questions, contact: mjmm45@gmail.com
