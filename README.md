# Mradul Shrivas — Full-Stack Portfolio

A responsive dark editorial-style portfolio built with HTML, CSS and JavaScript, now backed by Node.js + Express + Nodemailer for a real contact form.

## Project structure

```text
mradul-portfolio/
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
├── .env.example
├── .gitignore
└── assets/
    └── mradul-photo.png
```

## 1. Install Node.js

Install a current LTS version of Node.js from the official Node.js website.

## 2. Install dependencies

Open a terminal in this folder:

```bash
npm install
```

## 3. Create your environment file

Copy `.env.example` and rename the copy to `.env`.

Then set:

```env
GMAIL_USER=mradulshrivas18@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
PORT=3000
```

**Never put your normal Gmail password in `.env`, and never upload `.env` to GitHub.**

## 4. Create a Google App Password

Your Gmail account needs 2-Step Verification enabled. In your Google Account security settings, create an App Password for this portfolio and put the generated 16-character password in `.env`.

## 5. Start the portfolio

```bash
npm start
```

Open:

```text
http://localhost:3000
```

Do not open `index.html` directly when testing the contact form. The page must be served by the Express server so `/api/contact` is available.

## How the contact form works

1. Visitor enters name, email and message.
2. `script.js` sends the data to `POST /api/contact`.
3. Express validates the input.
4. Nodemailer sends the message through Gmail SMTP.
5. The message arrives at `GMAIL_USER`.
6. `replyTo` is set to the visitor's email, so you can click Reply in Gmail.

## Security included

- `.env` is ignored by Git.
- Input length and email validation.
- HTML escaping before inserting user text into the HTML email.
- Helmet security headers.
- Rate limiting: 5 contact requests per 15 minutes per IP.
- Request body limited to 10 KB.

## Important for deployment

Deploy the **whole project**, not just `index.html`, because the contact form needs the Node/Express backend.

Set `GMAIL_USER` and `GMAIL_APP_PASSWORD` as environment variables in your hosting provider's dashboard. Never commit those values to GitHub.
