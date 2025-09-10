# Portfolio React - Cristian Calvo

Modern portfolio website built with React and TypeScript, featuring a dark Matrix-inspired design with smooth animations and interactive effects.

## 🛠️ Built With

- **React 19** - Modern UI library
- **TypeScript** - Type-safe development
- **React Router DOM** - Client-side routing
- **CSS3** - Custom properties, Grid, Flexbox
- **Custom Hooks** - Reusable logic for effects
- **Netlify Forms** - Contact form integration

## ✨ Features

- ⚡ **Modern React Architecture** - Component-based with custom hooks
- 🎯 **TypeScript** - Full type safety
- 📱 **Responsive Design** - Mobile-first approach
- ⌨️ **Typewriter Effect** - Animated title text
- 🌐 **Language Selector** - EN/ES switching with notifications
- 📧 **Contact Form** - Integrated with Netlify Forms
- 🔴 **Scanline Animation** - Matrix-style visual effects
- 🚀 **Fast Loading** - Optimized performance
- 🎨 **Matrix Theme** - Dark, minimalist design inspired by INSIDE game

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout/           # Navigation, Footer, Scanline
│   ├── UI/              # Reusable UI components
│   └── Forms/           # Contact form
├── pages/               # Route components
├── hooks/               # Custom React hooks
├── styles/              # CSS modules and globals
└── App.tsx              # Main app with routing
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/crigca/personalweb-react
   cd personalweb-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```
   
   Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

4. **Build for production**
   ```bash
   npm run build
   ```

## 📋 Available Scripts

- `npm start` - Runs development server
- `npm run build` - Creates production build
- `npm test` - Runs test suite
- `npm run eject` - Ejects from Create React App (irreversible)

## 🎨 Key Components

### Custom Hooks
- `useTypewriter` - Animated typing effect
- `useLanguage` - Language switching with persistence
- `useMatrixNotification` - Toast notifications system

### Layout Components  
- `Navigation` - Responsive navigation with active states
- `Footer` - Social links
- `Scanline` - Matrix-style scanning effect

### Pages
- `Home` - Hero section with about information
- `Projects` - Portfolio showcase
- `Contact` - Contact form
- `Resume` - CV download and skills overview

## 🌐 Deployment

The app is ready to be deployed to any static hosting service:

- **Netlify** (Recommended for forms)
- **Vercel**
- **GitHub Pages**
- **AWS S3 + CloudFront**

## 🔧 Customization

### Colors (CSS Variables)
```css
:root {
  --bg: #0b0b0b;        /* Background */
  --panel: #171717;     /* Panels */
  --text: #dcdcdc;      /* Text */
  --muted: #a0a0a0;     /* Muted text */
  --line: #2b2b2b;      /* Borders */
  --accent: #00ff41;    /* Matrix green */
}
```

### Adding New Pages
1. Create component in `src/pages/`
2. Add route in `App.tsx`
3. Update navigation in `Navigation.tsx`

## 👤 Author

**Cristian Calvo**
- GitHub: [@crigca](https://github.com/crigca)
- LinkedIn: [cristian-calvo80](https://www.linkedin.com/in/cristian-calvo80)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
