# Quick Start Guide

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# Opens at http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Customization Checklist

- [ ] Replace `/public/mahika.jpg` with your photo
- [ ] Update social media links in `src/components/Hero.jsx`
- [ ] Update social links in `src/components/Footer.jsx`
- [ ] Configure EmailJS:
  1. Sign up at https://emailjs.com
  2. Create email service and template
  3. Update credentials in `src/components/Contact.jsx`
- [ ] Update project details in `src/components/Projects.jsx`
- [ ] Modify About section in `src/components/About.jsx`
- [ ] Update Education details in `src/components/Education.jsx`
- [ ] Adjust skills in `src/components/Skills.jsx`
- [ ] Update email in Contact section
- [ ] Modify pastel colors in `tailwind.config.js` (optional)

## Deploy to Vercel

1. Push code to GitHub
2. Visit https://vercel.com
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"

That's it! Your portfolio will be live in minutes.

## Deploy to Netlify

1. Push code to GitHub
2. Visit https://netlify.com
3. Click "New site from Git"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx     # Navigation with mobile menu
│   ├── Hero.jsx       # Hero section
│   ├── About.jsx      # About section
│   ├── Education.jsx  # Education section
│   ├── Skills.jsx     # Skills section
│   ├── Projects.jsx   # Projects showcase
│   ├── Contact.jsx    # Contact form
│   └── Footer.jsx     # Footer
├── App.jsx           # Main component
├── main.jsx          # Entry point
└── index.css         # Global styles
```

## Color Palette

The portfolio uses a custom pastel color scheme:

- **Pink**: #FFD1DC
- **Blue**: #AEC6CF
- **Purple**: #E0BBE4
- **Green**: #C1E1C1
- **Yellow**: #FDFD96
- **Peach**: #FFCCB6

Modify these in `tailwind.config.js` under `theme.extend.colors.pastel`.

## Technologies Used

- React 19
- Vite 7
- Tailwind CSS 4
- Framer Motion
- EmailJS
- Lucide React (icons)

## Support

For issues or questions:
1. Check the main README.md
2. Review the component documentation
3. Visit the official docs for each technology
