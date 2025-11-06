# Deployment Guide

This guide will help you deploy the Mahika Dachireddy portfolio to various platforms.

## Vercel (Recommended)

Vercel is the easiest platform to deploy a Vite React application.

### Method 1: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts and your site will be live!

### Method 2: Using Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Vercel will auto-detect Vite and configure everything
6. Click "Deploy"

### Environment Variables on Vercel

If you're using EmailJS:
1. Go to your project settings on Vercel
2. Navigate to "Environment Variables"
3. Add:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

## Netlify

### Method 1: Drag and Drop

1. Build your project:
```bash
npm run build
```

2. Go to [netlify.com](https://netlify.com)
3. Drag and drop the `dist` folder to the upload area

### Method 2: GitHub Integration

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Environment Variables on Netlify

1. Go to "Site settings" > "Environment variables"
2. Add your EmailJS credentials

## GitHub Pages

1. Install gh-pages:
```bash
npm install -D gh-pages
```

2. Update `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/mahi"
}
```

3. Update `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/mahi/' // your repository name
})
```

4. Deploy:
```bash
npm run deploy
```

5. Enable GitHub Pages in repository settings:
   - Go to Settings > Pages
   - Select `gh-pages` branch
   - Click Save

## Custom Domain

### Vercel
1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update your DNS records as instructed

### Netlify
1. Go to "Domain settings"
2. Click "Add custom domain"
3. Follow the DNS configuration instructions

### GitHub Pages
1. Add a `CNAME` file to the `public` directory with your domain
2. Update your DNS records to point to GitHub Pages

## Post-Deployment Checklist

- [ ] Test all sections load correctly
- [ ] Verify smooth scrolling works
- [ ] Test navigation links
- [ ] Check responsive design on mobile
- [ ] Test contact form (if EmailJS is configured)
- [ ] Verify social media links
- [ ] Check all animations work smoothly
- [ ] Test on different browsers

## Updating the Site

After making changes:

### Vercel
```bash
git add .
git commit -m "Your changes"
git push
```
Vercel will automatically redeploy.

### Netlify
```bash
git add .
git commit -m "Your changes"
git push
```
Netlify will automatically redeploy.

### GitHub Pages
```bash
npm run deploy
```

## Troubleshooting

### Build Fails
- Check that all dependencies are installed
- Ensure Node.js version is 18 or higher
- Review error messages in the build log

### Site Displays Blank Page
- Check browser console for errors
- Verify base path in `vite.config.js` for GitHub Pages
- Ensure all file paths are correct

### Environment Variables Not Working
- Ensure variables start with `VITE_`
- Redeploy after adding environment variables
- Check that variables are added in the correct environment (production)

## Performance Tips

1. Enable compression on your hosting platform
2. Use a CDN (Vercel and Netlify provide this automatically)
3. Enable caching headers
4. Consider adding a service worker for offline support

## Security

- Never commit `.env` files
- Use environment variables for all sensitive data
- Keep dependencies updated
- Enable HTTPS (automatic on Vercel and Netlify)
