# Rizky Cloud & DevOps Portfolio

A modern personal portfolio website built with React 19, Vite, Bootstrap 5, AOS, Framer Motion, Typed.js, React Scroll, React CountUp, and React Icons.

The project is designed as a semester project for Cloud Computing & DevOps Fundamentals students. It demonstrates component-based frontend architecture, responsive UI, interactive animation, dark/light theme persistence, and Docker deployment readiness.

## Features

- Sticky responsive navbar with active section indicator
- Dark mode and light mode with localStorage persistence
- Full-screen hero with typing animation, profile image, and social icons
- About section with animated counters
- Technology stack cards with hover animation
- Animated skill progress bars
- Learning journey and experience timelines
- Filterable featured projects
- Certificate cards with zoom interaction
- GitHub statistics dashboard placeholder
- Testimonials carousel
- Contact cards, contact form toast notification, and map placeholder
- Scroll progress bar, back-to-top button, loading screen, floating shapes, smooth scrolling
- Docker-ready production deployment with Nginx

## Folder Structure

```txt
.
├── public/
│   └── Rizky-CV.txt
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── BackToTop.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── FloatingShapes.jsx
│   │   ├── Footer.jsx
│   │   ├── GithubStats.jsx
│   │   ├── Hero.jsx
│   │   ├── Journey.jsx
│   │   ├── LoadingScreen.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── Skills.jsx
│   │   ├── TechStack.jsx
│   │   ├── Testimonials.jsx
│   │   └── ToastContext.jsx
│   ├── data/
│   │   └── portfolio.js
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── Dockerfile
├── nginx.conf
├── package.json
├── vite.config.js
└── README.md
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Docker Deployment

Build the image:

```bash
docker build -t rizky-portfolio .
```

Run the container:

```bash
docker run -p 8080:80 rizky-portfolio
```

Open:

```txt
http://localhost:8080
```

## Future Improvements

- Replace placeholder profile, project, certificate, and CV assets with final personal files
- Connect the contact form to EmailJS, Formspree, or a serverless function
- Integrate live GitHub API data
- Add CI/CD with GitHub Actions for automated build and deployment
- Add Lighthouse performance and accessibility checks to the deployment pipeline
