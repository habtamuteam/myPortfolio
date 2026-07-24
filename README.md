# Portfolio (React + Tailwind CSS)

## Getting started
```bash
npm install
npm run dev
```
Then open the printed local URL (usually http://localhost:5173).

## Build for production
```bash
npm run build
```
Output goes to `dist/`.

## What to update

1. **Your real photo & project screenshots** — replace the placeholder files in
   `public/assets/images/` (profile.jpg, project-1.png, project-2.jpeg, project-3.jpg)
   with your actual images, keeping the same filenames (or update the paths in `src/data.js`).

2. **Project links** — open `src/data.js` and update the `link` field for each
   project with the correct GitHub repo URL.

3. **Skills / social links** — also editable in `src/data.js`.

4. **Contact form** — currently shows a "Thank you" message on submit but doesn't
   send an email anywhere. Wire it up to a service like Formspree or EmailJS in
   `src/components/Contact.jsx` when you're ready.

## Structure
```
src/
  components/
    Header.jsx
    Hero.jsx
    About.jsx
    Projects.jsx
    Skills.jsx
    Contact.jsx
    Footer.jsx
  data.js       <- projects, skills, social links (edit here)
  App.jsx
  index.css     <- Tailwind + theme tokens (colors match your original design)
```
