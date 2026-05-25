# AI Text Summarizer

A simple React + Vite application for summarizing long text with Gemini.

## Features

- Clean responsive interface
- Character limit feedback
- Loading, empty, and error states
- Gemini API integration through environment variables

## Getting Started

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env
```

Then fill in:

```bash
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

Run the development server:

```bash
npm run dev
```

## Available Scripts

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run lint` checks code quality with ESLint.
- `npm run preview` serves the production build locally.
