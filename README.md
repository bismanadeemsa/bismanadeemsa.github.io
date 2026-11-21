# Bisma Nadeem Portfolio
Pure HTML, CSS and JavaScript (Three.js, GSAP and EmailJS from CDN).

## Run locally
1. Put your CV at `assets/Bisma-Nadeem-CV.pdf` (exact name).
2. Open the folder in VS Code, install the "Live Server" extension, right-click `index.html` and choose "Open with Live Server".

## Add LinkedIn (optional)
GitHub is already linked. To add LinkedIn, copy the GitHub link in the footer and Contact section of `index.html` and change the URL. Only add URLs that are really yours.

## Add real project links
In `js/projects.js` you can add a `url` to a project, then show a button for it in `renderProjects` in `js/main.js`.

## Deploy
- GitHub: create a repo, then `git init`, `git add .`, `git commit -m "Portfolio"`, `git remote add origin <repo-url>`, `git push -u origin main`.
- Netlify: netlify.com, "Add new site", "Import from GitHub", choose the repo, leave build command empty and publish directory as `/`.
- Vercel: vercel.com, "Add New Project", import the repo, framework "Other", deploy.
