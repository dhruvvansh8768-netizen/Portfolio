# Dhruv Vansh Portfolio

A responsive Next.js portfolio with TypeScript, Tailwind CSS and Motion for React.

## Install and launch

Install Node.js 20 or newer. In this directory run

```sh
npm install
npm run dev
```

Open <http://localhost:3000>. For a production build run

```sh
npm run build
npm start
```

## Replace the portrait

Place your portrait in `public/` and update `portrait` and `portraitAlt` in `data/profile.ts`. The included SVG is an illustrative placeholder. A transparent WebP or PNG with red and cyan lighting works well.

## Update projects

Edit `data/projects.ts`. Add objects matching the exported Project type to the projects array. The first entry appears in the spotlight. Include the repository URL, verified technologies, features, process and outcome. Add `demo` only for a working demo. Put screenshots in `public/` and use a path such as `/my-project.webp` for `preview`. Without a preview, the card displays the project name.

GitHub could not be reached during creation, so the gallery starts empty and links to the public profile. Review the repository READMEs before adding projects.

## Other settings

Personal information and links live in `data/profile.ts`. Styles live in `app/globals.css`. The contact form opens the visitor's email application with a prefilled message. It does not send mail from the website.
