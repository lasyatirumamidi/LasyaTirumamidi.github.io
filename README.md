# Developer Resume & Portfolio Website

A responsive, dark-first resume and portfolio website built with **HTML5**, **CSS3**, and **vanilla JavaScript**, ready to deploy on **GitHub Pages**.

## Features

- **Dark / Light Mode Toggle**: Dark-first developer theme with `localStorage` persistence and a one-click theme toggle in the header.
- **Interactive Experience Timeline**: Clicking any job entry displays a bottom-center toast notification that fades out after 3 seconds.
- **Animated Skills Grid**: Skill progress bars animate smoothly on page load.
- **Project Showcase**: Responsive card grid with tech tags and Code/Live links.
- **Downloadable PDF Resume**: Exports the page as `resume-portfolio.pdf` using `html2pdf.js`.
- **Contact Form Validation**: Validates name, email format, and message length (>= 10 characters) with inline feedback.

## Project Structure

```text
resume-portfolio/
├── assets/
│   └── avatar.svg      # Replace with your own headshot (e.g. avatar.jpg)
├── index.html          # Main resume & portfolio markup
├── styles.css          # Theme variables, layout, and responsive styles
├── script.js           # Theme toggle, skill animation, toast, PDF export, form validation
└── README.md           # Setup & GitHub Pages deployment guide
```

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g., `username.github.io` or `resume-portfolio`).
2. Initialize Git and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial resume portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **main** and **/ (root)**, then click **Save**.
5. Your site will be live at `https://<your-username>.github.io/<your-repo>/` (or `https://<your-username>.github.io/` if named `<your-username>.github.io`).

