# Nasir Khan — Developer Portfolio

A minimal, modern personal portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Project Structure

```text
public/
  favicon.svg
  Nasir_Khan_Resume.pdf        # Replace with your actual resume PDF
src/
  components/
    About.jsx
    Contact.jsx
    Footer.jsx
    Hero.jsx
    Navbar.jsx
    ProjectCard.jsx
    Projects.jsx
    TechStack.jsx
  data/
    projects.js                # Project entries, screenshots, live/repo links
    skills.js                  # Technical stack categories
    socialLinks.js             # Personal info, availability, contact & social links
  App.jsx
  index.css
  main.jsx
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Build for production**

   ```bash
   npm run build
   ```

4. **Preview the production build**

   ```bash
   npm run preview
   ```

## Customization

- **Personal details, contact email, social links & availability**: Edit `src/data/socialLinks.js`.
- **Projects, screenshots & repository links**: Edit `src/data/projects.js`. Place project screenshots in `public/images/projects/` and set `screenshot: '/images/projects/your-image.png'`.
- **Technical stack**: Edit `src/data/skills.js`.
- **Resume file**: Replace `public/Nasir_Khan_Resume.pdf` with your actual resume PDF.

## Deployment

This is a static Vite application and can be deployed directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**:

- **Build command**: `npm run build`
- **Output directory**: `dist`
