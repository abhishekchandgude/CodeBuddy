# Abhishek Chandgude — Portfolio (React + Vite + Tailwind)

Modern, dark, and fully responsive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and an **EmailJS** contact form.

## Features

- Hero with **Resume download** + quick contact buttons
- About (summary + objective)
- Skills (grouped cards)
- Experience timeline
- Project cards (GitHub + Live links placeholders)
- “What I can do” services section
- GitHub stats section (auto via images)
- Contact section + EmailJS form
- Smooth scrolling navbar + scroll-based active link
- Responsive design (mobile → desktop)

## Project structure

```
src/
  components/
    contact/ContactForm.jsx
    Navbar.jsx
    Section.jsx
  data/
    site.js
  App.jsx
  main.jsx
  index.css
```

## Run locally

```bash
npm install
npm run dev
```

## Test deployed chat API

```bash
curl --location --request POST "https://code-buddybackend-n272-iiuhrx444-abhishek-03d11bc9.vercel.app/api/chat" --header "Content-Type: application/json" --data-raw "{\"message\":\"Hello\",\"model\":\"llama-3.3-70b-versatile\"}"
```

Optional environment override for frontend:

```bash
VITE_CHAT_API_URL=https://code-buddybackend-n272-iiuhrx444-abhishek-03d11bc9.vercel.app/api/chat
```

## Resume download

Put your resume PDF here:

- `public/resume.pdf`

The “Download Resume” button links to `/resume.pdf`.

## EmailJS setup (Contact Form)

1. Create an EmailJS account and create:
   - service id
   - template id
   - public key
2. Create a `.env` file (copy from `.env.example`) and fill values:

```bash
cp .env.example .env
```

3. Restart dev server:

```bash
npm run dev
```

### EmailJS template variables

In your EmailJS template, use:

- `from_name`
- `reply_to`
- `message`
- `to_email`

## Customize your links

Edit `src/data/site.js`:

- `socials` (LinkedIn/GitHub links)
- `github.username` (for GitHub stats)
- projects, experience, skills, etc.
