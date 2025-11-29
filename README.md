# Mahika Dachireddy - Portfolio

A responsive, modern portfolio website built with React, Tailwind CSS, and Framer Motion.

## 🌟 Features

- **Responsive Design**: Works beautifully on all devices
- **Smooth Animations**: Powered by Framer Motion
- **Pastel Color Theme**: Clean and moder
-
- n aesthetic
- **Smooth Scrolling**: Enhanced user experience
- **Contact Form**: Integrated with EmailJS
- **SEO Optimized**: Meta tags and semantic HTML

## 🚀 Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **EmailJS** - Email service for contact form
- **Lucide React** - Icon library

## 📋 Sections

1. **Hero** - Introduction with name, tagline, photo, and social links
2. **About** - Personal introduction and interests
3. **Education** - Academic background at CVR College of Engineering
4. **Skills** - Programming languages, web development, and tools
5. **Projects** - Showcase of 3 sample projects
6. **Contact** - EmailJS-powered contact form

## 🛠️ Installation & Setup

1. Clone the repository:
```bash
git clone https://github.com/vallabhatech/mahi.git
cd mahi
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📧 EmailJS Configuration

To enable the contact form:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email service
3. Create an email template
4. Update `src/components/Contact.jsx` with your credentials:
   - Replace `YOUR_SERVICE_ID`
   - Replace `YOUR_TEMPLATE_ID`
   - Replace `YOUR_PUBLIC_KEY`

## 🎨 Customization

### Profile Picture
Replace `/public/mahika.jpg` with your own photo

### Personal Information
Update the following files with your information:
- `src/components/Hero.jsx` - Name, tagline, social links
- `src/components/About.jsx` - About section content
- `src/components/Education.jsx` - Educational background
- `src/components/Skills.jsx` - Your skills and expertise
- `src/components/Projects.jsx` - Your projects
- `src/components/Contact.jsx` - Contact email

### Colors
Modify the pastel color palette in `tailwind.config.js`:
```javascript
colors: {
  pastel: {
    pink: '#FFD1DC',
    blue: '#AEC6CF',
    purple: '#E0BBE4',
    green: '#C1E1C1',
    yellow: '#FDFD96',
    peach: '#FFCCB6',
  },
}
```

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Visit [Vercel](https://vercel.com/)
3. Import your repository
4. Vercel will automatically detect Vite and deploy

Or use the Vercel CLI:
```bash
npm install -g vercel
vercel
```

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/mahi",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Update `vite.config.js`:
```javascript
export default {
  base: '/mahi/',
  // ... other config
}
```

4. Deploy:
```bash
npm run deploy
```

### Deploy to Netlify

1. Push your code to GitHub
2. Visit [Netlify](https://www.netlify.com/)
3. Import your repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

## 📦 Build for Production

```bash
npm run build
```

The optimized files will be in the `dist` folder.

## 🧹 Linting

```bash
npm run lint
```

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Mahika Dachireddy**
- CSE Student at CVR College of Engineering
- Graduating Class of 2027

---

Made with ❤️ by Mahika Dachireddy
