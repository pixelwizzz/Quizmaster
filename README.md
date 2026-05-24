# QuizMaster 🎯

An interactive quiz app with a cyberpunk twist — built with React, Vite, and Tailwind CSS. Pick from 16+ preset quizzes across science, tech, geography, and more, or generate your own on the fly.

![QuizMaster screenshot](https://lh3.googleusercontent.com/aida-public/AB6AXuCkP0K8Yj4fDBDhzgkVxM22Df1NI-hxX-78_3hTW1vV4v3OosvVKET9VB4SzIoDPS6lMYA5pwUGWsoo7xeJZX3UTsalYWGgTV_9H-VVumX5DOf7JXqd93x3Z4fMnMLAE3NK9fnY_l9Nv0A61dtl-zUuG7y8g0zizQwZ9cFfv0mHqynAMVHqp87z8Ji-lGh12EKPAPibkq-uPGc5we0miFHnvsbfvv-7CtzA797KBYqSQZYzBJo-W0WC4_aznqYKKPt7bEWIncRAtxc)

## Features

- **16 preset quizzes** — Quantum physics, European capitals, machine learning, organic chemistry, classical composers, blockchain, DevOps, and more.
- **Custom quiz generator** — Type in any topic and get a procedurally generated quiz with explanations.
- **Gamified progression** — Earn XP, level up, maintain streaks, and climb the leaderboard.
- **Resume support** — Pick up where you left off if you exit mid-quiz.
- **Sound effects** — Retro synth sounds for clicks, correct/incorrect answers, and level-ups (Web Audio API).
- **Persistent progress** — All your scores and progress are saved to localStorage.
- **Cyberpunk dark theme** — Neon pink, cyan, and gold palette with glass-morphism panels.
- **Responsive** — Desktop sidebar navigation, mobile bottom tab bar.

## Built With

- React 19
- Vite 6
- Tailwind CSS v4
- TypeScript
- Lucide React (icons)
- Motion (animations)
- Web Audio API (sound FX)

## Getting Started

```bash
# install dependencies
npm install

# fire up the dev server
npm run dev
```

The app runs on `http://localhost:3000`.

### Environment Variables

Set `GEMINI_API_KEY` in `.env.local` if you want to connect AI generation (the custom quiz creator currently works with a procedural fallback generator).


## Scripts

| Command           | Description                     |
| ----------------- | ------------------------------- |
| `npm run dev`     | Start dev server on port 3000   |
| `npm run build`   | Production build                |
| `npm run preview` | Preview production build        |
| `npm run lint`    | Type-check with TypeScript      |

## License

MIT
