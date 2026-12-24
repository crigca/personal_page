# Personal Web - Cristian Calvo

## Qué es este proyecto

Web personal / portfolio. React 19 + TypeScript con CRA (react-scripts 5). Sin Tailwind, usa CSS puro por componente. Deploy en Netlify.

## Estructura

```
src/
  pages/         → Home, Projects, Contact, Resume
  components/
    Layout/      → Navigation, Footer, Layout, Scanline
    Forms/       → ContactForm (integrado con Netlify Forms)
    UI/          → LanguageSelector
  contexts/      → LanguageContext (ES/EN, persiste en localStorage)
  hooks/         → useTranslation, useLanguage, useTypewriter, useMatrixNotification
  styles/        → globals.css, animations.css
```

## Decisiones tomadas

- **i18n propio**: el hook `useTranslation` tiene todas las traducciones hardcodeadas en un objeto. Funciona bien para este tamaño. No usar librerías externas.
- **Notificaciones**: `useMatrixNotification` manipula el DOM directamente para crear notificaciones estilo "matrix". Es intencional, va con la estética del sitio.
- **Formulario de contacto**: usa Netlify Forms con honeypot. El fetch va a `/` con `form-name: 'contact'`.
- **Estética**: dark mode terminal/matrix con verde `#00ff41`. Fuente monospace. Mantener coherencia visual en todo cambio.

## Variables CSS globales (globals.css)

```
--bg: #0b0b0b
--panel: #171717
--text: #dcdcdc
--muted: #a0a0a0
--line: #2b2b2b
--accent: #00ff41
```

## Scripts

```bash
npm start    # dev server
npm run build
```
