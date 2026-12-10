# Promise Ajimajasan Damilare: Portfolio

Static, framework-free portfolio built in layers (the same idea as Clean Architecture):

```
portfolio/
├── index.html          # Shell: structure only, no content
├── css/
│   └── styles.css      # Design tokens, base, components, motion
├── js/
│   ├── data.js         # DATA layer: all your content (edit this)
│   ├── components.js   # PRESENTATION layer: data → HTML (pure functions)
│   └── main.js         # APPLICATION layer: render, typewriter, menu, theme
├── assets/
│   ├── images/profile.jpg
│   └── resume.pdf      # add your resume here (not included yet)
└── README.md
```

## Edit your content
Open `js/data.js`. Change email, GitHub and LinkedIn links, projects, client sites, dates and skills. Nothing else needs touching.

## Run locally
Double-click `index.html`, or run `python -m http.server` in this folder.

## Deploy (free)
Drag the folder onto Netlify Drop (app.netlify.com/drop), or push it to GitHub and enable GitHub Pages / Vercel.

## Change the colours
Edit the tokens at the top of `css/styles.css`.
