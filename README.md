<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# 🌌 Evi - System Analyst Portfolio

A stunning, space-themed portfolio website showcasing system analysis expertise with elegant animations and modern design.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/YOUR_REPO)

## ✨ Features

- 🎨 **Beautiful Space Theme** - Cosmic gradients, stars, and nebula effects
- ⚡ **Lightning Fast** - Built with Vite + React + TypeScript
- 🎭 **Smooth Animations** - Framer Motion for fluid interactions
- 📱 **Fully Responsive** - Perfect on all devices
- 🎯 **Interactive Projects** - Detailed case studies with modals
- 📄 **CV Preview** - Built-in PDF viewer
- 🔍 **SEO Optimized** - Meta tags, Open Graph, Twitter Cards
- 📊 **Analytics Ready** - Vercel Analytics integrated
- ✨ **Magic Cursor** - Custom animated cursor on desktop

## 🚀 Quick Start

**Prerequisites:** Node.js 18+

1. **Clone the repository**

   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
   cd YOUR_REPO
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up your CV**

   - Add your CV PDF as `public/cv.pdf`
   - (Optional) Add favicon as `public/favicon.svg`
   - (Optional) Add OG image as `public/og-image.png`

4. **Update social media links**
   Edit `components/Footer.tsx` with your real social media URLs

5. **Run development server**

   ```bash
   npm run dev
   ```

6. **Open browser**
   Visit `http://localhost:3000`

## 📦 Build for Production

```bash
npm run build
npm run preview
```

## 🌐 Deploy to Vercel

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Option 2: Manual Deploy

1. Push your code to GitHub/GitLab/Bitbucket
2. Visit [vercel.com](https://vercel.com) and import your repo
3. Set project name as `evi` or `evinur` to get domain:
   - `evi.vercel.app` or
   - `evinur.vercel.app`
4. Click Deploy!

**For detailed deployment guide, see [DEPLOYMENT.md](DEPLOYMENT.md)**

## 🛠️ Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 6
- **Language**: TypeScript
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Styling**: Tailwind CSS (via CDN)
- **Analytics**: Vercel Analytics
- **Deployment**: Vercel

## 📁 Project Structure

```
PORTOFOLIO/
├── components/          # React components
│   ├── About.tsx
│   ├── CVPreview.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── MagicCursor.tsx
│   ├── ProjectDetail.tsx
│   ├── Projects.tsx
│   ├── StarBackground.tsx
│   └── Timeline.tsx
├── public/              # Static assets
│   ├── cv.pdf          # Your CV (add this!)
│   ├── favicon.svg     # Browser icon
│   └── og-image.png    # Social media preview
├── App.tsx             # Main app component
├── index.html          # HTML entry point
├── index.tsx           # React entry point
├── types.ts            # TypeScript types
├── metadata.json       # Project metadata
├── package.json        # Dependencies
├── tsconfig.json       # TypeScript config
├── vite.config.ts      # Vite config
└── vercel.json         # Vercel config
```

## ⚙️ Configuration

### Update Personal Info

1. **Social Media Links** - `components/Footer.tsx`
2. **CV File** - `public/cv.pdf`
3. **Meta Tags** - `index.html` (update URLs after deploy)
4. **Projects Data** - `metadata.json`

### Environment Variables (Optional)

If using Gemini AI features:

```bash
# .env.local
GEMINI_API_KEY=your_api_key_here
```

## 📝 Customization

### Add New Project

Edit `metadata.json`:

```json
{
  "title": "Your Project",
  "description": "Project description",
  "category": "Category",
  "image": "/project-image.jpg",
  "tags": ["Tag1", "Tag2"]
}
```

### Change Colors

Edit Tailwind config in `index.html`:

```javascript
colors: {
  nebula: {
    pink: '#ff00cc',    // Your color
    deep: '#b700ff',    // Your color
  }
}
```

## 🎨 Features Breakdown

- **Hero Section** - Animated introduction with CTA buttons
- **About** - Skills showcase with expertise cards
- **Projects** - Interactive project cards with detailed modals
- **Timeline** - Professional experience timeline
- **CV Preview** - Full-screen PDF viewer with download
- **Footer** - Social links and contact info

## 📊 Performance

- **Build Size**: ~370 KB (gzipped: ~117 KB)
- **Code Splitting**: Vendor, Motion, and Icons chunks
- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)

## 🐛 Troubleshooting

### Build fails?

```bash
rm -rf node_modules dist
npm install
npm run build
```

### CV not showing?

Make sure `public/cv.pdf` exists and is committed to Git

### Domain taken?

Try variations: `evinur`, `evi-portfolio`, `evi-sa`

## 📄 License

MIT License - Feel free to use this template for your own portfolio!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💬 Support

For detailed deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md)

---

<div align="center">

**[View Demo](https://evi.vercel.app)** • **[Report Bug](https://github.com/YOUR_USERNAME/YOUR_REPO/issues)** • **[Request Feature](https://github.com/YOUR_USERNAME/YOUR_REPO/issues)**

Made with 💜 by Evi

</div>
