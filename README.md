# Aadhithyan A - Portfolio Website

## Overview

This is my personal portfolio website built with React and Vite. It showcases my skills as a Full Stack Developer, including projects, education, and contact information. The site features a modern dark theme with neon accents, a typing effect in the hero section, responsive design for mobile/desktop, and smooth scrolling navigation.

### Key Features

- **Responsive Design**: Fully mobile-friendly with hamburger menu for navigation on small screens, stacked hero layout, and adaptive grids for skills/projects.
- **Typing Effect**: Dynamic subtitle animation in the hero section.
- **Sections**: Home/Hero, About, Skills (with progress rings), Projects, Resume, Education, Contact (form + info).
- **Tech Stack**: React (for components and state), Vite (build tool), Vanilla CSS (styling with flexbox/grid/media queries), HTML5 semantics for accessibility.
- **Deployment**: Hosted on Netlify for fast, automatic deploys from GitHub.

Live Demo: [portfolio.netlify.app](https://aadhithyan-portfolio.netlify.app)

## Tech Stack

- **Frontend**: React 18+, Vite 5+
- **Styling**: Custom CSS (Inter font from Google Fonts)
- **Build/Dev**: Vite, ESLint
- **Deployment**: Netlify (connected to GitHub repo)
- **Other**: No external libraries for core functionality (lightweight ~200KB bundle)

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- Git

### Deployment

- **Netlify**: Connect your GitHub repo to Netlify. It auto-builds on push to main (build command: `npm run build`, publish directory: `dist`).
- **GitHub Pages**: Run `npm run build`, then deploy `dist` via gh-pages or manual upload.
- **Vercel**: Similar to Netlify—drag/drop `dist` or connect repo.

## Project Structure

```
my-portfolio/
├── public/          # Static assets (PDF resume, images)
├── src/
│   ├── App.jsx      # Main component (layout, sections, typing effect)
│   ├── App.css      # Global styles (responsive media queries, neon theme)
│   ├── main.jsx     # Entry point (React root)
│   └── index.css    # Base resets
├── package.json     # Dependencies (React, Vite)
├── vite.config.js   # Vite configuration
└── README.md        # This file
```

## Recent Updates

- **Mobile Responsiveness**: Fixed mismatches—hamburger menu (≤768px), hero stacking, reduced fonts/paddings for small screens (≤480px).
- **Performance**: Optimized CSS, no heavy libs.
- **Accessibility**: Semantic HTML, ARIA labels on nav toggle.

## Contributing

Feel free to fork and submit PRs for improvements (e.g., add TypeScript, animations). Issues welcome!

## License

This project is open-source under the MIT License. See [LICENSE](LICENSE) for details (create if needed).

## Contact

- GitHub: [Aadhi486](https://github.com/Aadhi486)
- Email: aadhithyan486@gmail.com
- LinkedIn: [linkedin.com/in/aadhithyan-a-](https://www.linkedin.com/in/aadhithyan-a-)

Built with ❤️ by Aadhithyan A. © 2025
