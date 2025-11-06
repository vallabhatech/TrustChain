# Mahika Dachireddy - Portfolio Website

A modern, responsive portfolio website built with React, Tailwind CSS, and Framer Motion.

## 🌟 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Smooth Animations**: Beautiful animations powered by Framer Motion
- **Modern UI**: Clean, pastel-themed design with gradient buttons
- **Smooth Scrolling**: Seamless navigation between sections
- **Contact Form**: Integrated EmailJS for contact functionality
- **Performance**: Optimized build with Vite

## 📋 Sections

- **Hero**: Introduction with name, tagline, photo placeholder, and social links
- **About**: Personal introduction and background
- **Education**: Academic details from CVR College of Engineering
- **Skills**: Technical skills organized by category (Frontend, Backend, Languages, Tools)
- **Projects**: Showcase of 3 sample projects with descriptions
- **Contact**: Contact form with EmailJS integration and contact information

## 🛠️ Technologies Used

- **React**: Frontend framework
- **Vite**: Build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library
- **EmailJS**: Email service for contact form
- **React Icons**: Icon library

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/vallabhatech/mahi.git
cd mahi
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 📧 EmailJS Setup (Optional)

To enable the contact form:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an email service
3. Create an email template
4. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
5. Update the credentials in `.env`:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
6. Uncomment the EmailJS code in `src/sections/Contact.jsx`

## 🏗️ Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## 🌐 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Deploy to GitHub Pages

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to GitHub Pages

### Deploy to Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`

## 📁 Project Structure

```
mahi/
├── public/              # Public assets
├── src/
│   ├── assets/         # Images and static files
│   ├── components/     # Reusable components
│   │   └── Navbar.jsx
│   ├── sections/       # Page sections
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Education.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   └── Contact.jsx
│   ├── App.jsx         # Main App component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎨 Customization

### Colors

The pastel color palette is defined in `tailwind.config.js`. You can customize the colors:

```javascript
colors: {
  pastel: {
    pink: '#FFD6E8',
    purple: '#E6D9FF',
    blue: '#D9E8FF',
    green: '#D9FFE8',
    yellow: '#FFF5D9',
    peach: '#FFE6D9',
  }
}
```

### Content

- Update personal information in `src/sections/Hero.jsx`
- Modify the about text in `src/sections/About.jsx`
- Update education details in `src/sections/Education.jsx`
- Add/remove skills in `src/sections/Skills.jsx`
- Replace sample projects in `src/sections/Projects.jsx`
- Update contact information in `src/sections/Contact.jsx`

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Mahika Dachireddy**
- Student at CVR College of Engineering
- Pursuing B.Tech in Computer Science Engineering
- Expected Graduation: 2027

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show your support

Give a ⭐️ if you like this project!
