# Portfolio

**Live site: [malekazaiz.github.io](https://malekazaiz.github.io)**

Source of my portfolio site, built with [Astro](https://astro.build) and published on GitHub Pages.

```
npm install
npm run dev       # local site with live reload, on http://localhost:4321
npm run build     # checks the project files and builds dist/
npm test          # checks the built pages
npm run links     # opens every external link, logged out
```

## Add a project

1. Create `src/content/projects/<name>.md`, using an existing file as a model. The build fails if a required field is missing.
2. Put its image in `src/content/projects/images/`.

The home page card and the project page are generated from that file. Leave out `demo`, `api` or `repo` when there is no link to show.
