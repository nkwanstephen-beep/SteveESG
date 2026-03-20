# SteveESG — ESG Report Generator

Professional AI-powered ESG sustainability report generator for small and medium businesses worldwide.

## Built With
- React 18
- Claude AI (Anthropic) — powers the report generation
- Deployed on Vercel

## How to Deploy (First Time)

1. Go to github.com → create a free account
2. Create a new repository called `stevesg`
3. Upload ALL files from this folder into the repository
4. Go to vercel.com → sign up with GitHub
5. Click "Add New Project" → select `stevesg`
6. Click "Deploy" — your site goes live in 60 seconds

## How to Update the Site

1. Go to your GitHub repository
2. Click on `src/App.jsx`
3. Click the pencil (edit) icon
4. Replace the code with the new version
5. Click "Commit changes"
6. Vercel automatically republishes — done in 30 seconds

## Folder Structure

```
stevesg/
├── public/
│   └── index.html        ← Page shell (rarely needs editing)
├── src/
│   ├── App.jsx           ← YOUR MAIN FILE — this is what you update
│   └── index.js          ← Entry point (never needs editing)
├── package.json          ← Project config (never needs editing)
├── vercel.json           ← Vercel config (never needs editing)
└── .gitignore            ← Tells Git what to ignore
```

## The Only File You Ever Update

`src/App.jsx` — This is your entire website.
When Claude gives you an updated version, you only ever replace this one file.

## Contact
contact@stevesg.com
