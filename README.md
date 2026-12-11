# Fiona's Little Creative Space ♡
 
My personal portfolio website, where I showcase my projects, skills and digital artworks.
 
**Live site:** https://fionacaressalonde-plave.github.io/fiona-caress-portfolio/
 
---
 
## About
 
I'm **Fiona Caress Alonde**, a 3rd-year Bachelor of Science in Information Technology student at **Caraga State University**. I love building websites and drawing digital illustrations, and this portfolio brings both together in one soft blue, cute and minimal space.
 
This website was made for **IT 110 - FVGW1**.
 
## Features
 
- **JSON-driven content:** all text, projects, skills and artworks are loaded from one file (`data/portfolio.json`), so updating the site doesn't need any HTML changes
- **Sections:** Home, About Me, Skills, Projects, Art Gallery, Education and Contact
- **Project filters:** filter projects by technology
- **Art gallery with lightbox:** click an artwork to view it larger (close with the button, a click outside, or the `Esc` key)
- **Dark / light mode:** switch themes with the moon / sun button
- **Responsive design:** works on desktop, tablet and mobile, with a collapsible mobile menu
- **Active navigation:** the navbar highlights the section you're currently viewing
- **Smooth scrolling and a back-to-top button**
- **Gentle animations:** floating hearts and sparkles, scroll reveal effects, with reduced-motion support
 
## Built With
 
- **HTML5:** semantic markup and accessibility labels
- **CSS3:** custom properties, Grid, Flexbox, animations and media queries
- **JavaScript (ES6+):** `fetch` API and DOM manipulation
- **Google Fonts:** Fredoka and Plus Jakarta Sans
- **GitHub Pages:** hosting
 
## Project Structure
 
```
Alonde_Fiona Caress_FVGW1/
├── index.html          # Page structure
├── css/
│   └── style.css       # All styling (light and dark themes, responsive)
├── js/
│   └── script.js       # Loads the JSON and builds the page
├── data/
│   └── portfolio.json  # Personal info, skills, projects, artworks, education
├── images/             # Profile picture, artworks, project screenshots, stickers
└── README.md
```
 
## Run It Locally
 
The page loads `portfolio.json` with `fetch`, so it needs a local server. Opening `index.html` by double-clicking it won't work.
 
1. Clone the repository:
   ```bash
   git clone https://github.com/fionacaressalonde-plave/fiona-caress-portfolio.git
   ```
2. Open the folder in **VS Code**.
3. Install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.
 
## Customize
 
Everything is edited in `data/portfolio.json`:
 
| To change... | Edit this part |
| --- | --- |
| Name, role, tagline, profile picture, about text, goals | `personalInfo` |
| Contact buttons | `socialLinks` |
| Skill cards | `skills` |
| Projects (add a new one by copying an entry) | `projects` |
| Gallery artworks | `artworks` |
| School information | `education` |
 
Put new images in the `images/` folder and use the same file name in the JSON (names are case-sensitive on GitHub Pages).
 
## Deployment
 
The site is hosted on **GitHub Pages**, deployed from the `main` branch. After changing any file, run:
 
```bash
git add .
git commit -m "Update portfolio"
git push
```
 
The live site updates in a minute or two.
 
## Connect With Me
 
- GitHub: [fionacaressalonde-plave](https://github.com/fionacaressalonde-plave)
- Instagram: [@marsh_meis](https://www.instagram.com/marsh_meis)
- VGen: [meis_marsh](https://vgen.co/meis_marsh)
 
## Credits
 
- Digital artworks and illustrations by **Fiona Caress Alonde**. Please don't use or repost them without permission.
- Fonts from [Google Fonts](https://fonts.google.com/).
 
---
 
© 2026 Fiona Caress Alonde. All rights reserved.
 