 # user_126

 A static, mobile-ready ethics course experience built with React and Vite. The app begins grayscale and earns color through reading, reflection, and the mock exam.

 ## Run locally

 ```bash
 npm install
 npm run dev
 ```

 For a production check, run `npm run build`. The `dist` folder can be deployed to GitHub Pages or Netlify.

 ## Edit the course copy

 All reading cards, scenario prompts, perspective tabs, option tags, exam questions, and result copy live in [`src/content.js`](src/content.js). The option `pattern` values are `deficiency`, `mean`, and `excess`; `trait` values are `honesty`, `diligence`, `humility`, and `courage`.

 The app uses localStorage for progress and has no backend, tracking, or network calls. Geist Pixel is used when installed locally, with Geist Mono as the fallback.

 ## Structure

 - `src/App.jsx` — shared state, persistence, navigation, and the outer shell
 - `src/components/Welcome.jsx` — onboarding section
 - `src/components/Read.jsx` — timed reading cards
 - `src/components/Learner.jsx` — scenarios and perspective tabs
 - `src/components/Exam.jsx` — mock exam and timer
 - `src/components/Result.jsx` — result view, charts, and download card
 - `src/content.js` — editable course content and data
