# Deploy Mradul's Portfolio to GitHub + Render

## 1. Test locally

```bash
npm install
npm start
```

Open http://localhost:3000 and submit the contact form.

## 2. Create your Gmail App Password

Use Google Account -> Security -> 2-Step Verification -> App passwords.
Never put your normal Gmail password in `.env` or GitHub.

## 3. Create `.env` locally

```env
GMAIL_USER=mradulshrivas18@gmail.com
GMAIL_APP_PASSWORD=your_16_digit_app_password
PORT=3000
```

`.env` is ignored by Git.

## 4. Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mradul-shrivas-portfolio.git
git push -u origin main
```

## 5. Deploy on Render

Create a Render Web Service and connect the GitHub repository.

- Runtime: Node
- Build Command: `npm install`
- Start Command: `npm start`
- Health Check Path: `/health`

Add environment variables in Render:

- `GMAIL_USER` = `mradulshrivas18@gmail.com`
- `GMAIL_APP_PASSWORD` = your Google App Password

Do NOT upload `.env` to GitHub.

## 6. Test production

Open the Render URL. Then submit the Contact form.

If the form fails, check Render -> Service -> Logs.

## 7. Automatic deployments

Render can automatically redeploy when you push to the connected branch.
