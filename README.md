# Portfolio — Dewinson Cruz

Portfolio personal de **Dewinson Cruz**, Frontend Engineer (Angular) · Full Stack con NestJS.

🌐 **[dewinson.dev](https://dewinson.dev)** · 📄 [CV](https://dewinson.dev/CV-Dewinson-Cruz.pdf) · 💼 [LinkedIn](https://www.linkedin.com/in/dewinson-manuel-cruz-familia-7685682a1) · 🐙 [GitHub](https://github.com/dewinsonbusiness)

## Stack

- **Angular 21**: standalone components, `@defer` por sección, `NgOptimizedImage` y `OnPush`
- **SSR + prerender** con `@angular/ssr`, para que el HTML llegue completo a buscadores y redes
- **Tailwind CSS 4** con modo claro/oscuro, que respeta la preferencia del sistema y la guarda
- **SEO**: Open Graph, Twitter Card, JSON-LD `Person`, `sitemap.xml` y `robots.txt`
- **Accesibilidad**: enlace para saltar al contenido, foco visible, `aria-*` en navegación y enlaces externos

## Estructura

```
src/app/
├── types/interfaces.ts   ← todo el contenido (perfil, experiencia, proyectos, skills)
├── header/               ← hero + logros clave + CTA (CV, contacto)
├── experience/           ← línea de tiempo
├── proyects/ + card/     ← proyecto destacado + rejilla
├── skills/               ← habilidades agrupadas
├── about-me/             ← perfil, formación e idiomas
└── footer/               ← contacto
```

Para actualizar el contenido basta con editar `src/app/types/interfaces.ts`. Para el CV, reemplaza `public/CV-Dewinson-Cruz.pdf`.

## Desarrollo

```bash
npm install
npm start          # http://localhost:4200
npm run build      # salida en dist/porfolio (no se versiona)
```
