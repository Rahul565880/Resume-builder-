# AI Resume Builder — Premium Webapp

This repository contains a skeleton of the premium AI Resume Builder application. It uses Next.js and the KodNest Premium Design System. At present the app provides only structural pages and navigation; scoring, export and data validation are not implemented yet.

## Routes

- `/` – Home page with headline and CTA
- `/builder` – Builder interface with form sections and live preview shell
- `/preview` – Clean, black-&-white resume preview layout
- `/proof` – Placeholder for artifacts and proof

(Older `/rb/...` routes from the Build Track demo remain in the `rb` subfolder but are not part of the main workflow.)

## Layout

- Top navigation bar with **Builder | Preview | Proof** links
- Context header showing current page title
- 70/30 workspace + panel split used on builder pages
- Premium typography and calm styling in preview page

## Features implemented

- Home page with headline "Build a Resume That Gets Read." and Start Building button
- Builder page skeleton with inputs for personal info, summary, education, experience, projects, skills, links
- Live preview panel placeholder on builder page
- Load Sample Data button populates fields with dummy content
- Preview page with static resume layout for copy-and-paste later
- Proof page stub for future artifacts

## Running the app

```bash
cd "c:/Users/RAHUL/OneDrive/Desktop/kodnest/Resume builder1/Project3"
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the app.

> **Note:** This is still an early skeleton; primary work is on routing and layout. The resume builder logic and premium features will come next.
