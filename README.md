# GST RECON — Next-Gen ITC Risk Intelligence

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)

A modern web frontend for **GST Reconciliation & Input Tax Credit (ITC) Risk Intelligence**, featuring real-time graph analytics, automated mismatch detection, and interactive entity network visualization.

---

## ✨ Features

- **🔐 Authentication & Onboarding** (`index.html`, `register.html`) — Clean login and registration flow.
- **📊 Executive Dashboard** (`dashboard.html`) — Overview of GST filings, ITC claims, mismatch alerts, and risk summaries.
- **📈 Risk & Mismatch Analytics** (`analytics.html`) — Deep-dive analytics on vendor compliance, tax discrepancies, and trend breakdowns.
- **🕸️ Interactive Knowledge Graph** (`graph.html`) — Visualizes relationships between taxpayers, invoices, and suppliers to spot circular trading and anomalies.
- **⚙️ Settings & Configuration** (`settings.html`) — Manage workspace preferences and backend connection settings.

---

## 📁 Project Structure

```text
gst/
├── .github/
│   └── workflows/
│       └── pages.yml       # Automated GitHub Pages deployment
├── css/
│   └── styles.css          # Global dark-theme UI & layout styles
├── js/
│   ├── api.js              # Backend API client & request helpers
│   ├── config.js           # Backend URL configuration (Cloudflare Tunnel)
│   └── shared.js           # Shared UI utilities & navigation logic
├── index.html              # Landing / Login page
├── register.html           # User registration page
├── dashboard.html          # Main GST reconciliation dashboard
├── analytics.html          # Mismatch & risk analytics
├── graph.html              # Interactive entity relationship graph
├── settings.html           # Application settings
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🚀 Quick Start

### 1. Run Locally
Since this is a static frontend, you can serve it with any local HTTP server:

```bash
# Using Python
python -m http.server 8080

# Or using Node.js (npx)
npx serve .
```

Then open `http://localhost:8080` in your browser.

### 2. Connect Your Backend (Cloudflare Tunnel)
This frontend is designed to connect to a local/remote backend via `js/config.js`:

1. Start your backend server locally.
2. Expose it using Cloudflare Tunnel:
   ```bash
   cloudflared tunnel --url http://localhost:<PORT>
   ```
3. Copy the generated `https://<random>.trycloudflare.com` URL.
4. Update `window.BACKEND_URL` in [`js/config.js`](js/config.js):
   ```js
   window.BACKEND_URL = 'https://your-tunnel-url.trycloudflare.com';
   ```
5. Commit and push to `main` — GitHub Pages will automatically deploy the update.

---

## 🌐 Deployment

This repository includes a GitHub Actions workflow (`.github/workflows/pages.yml`) that automatically deploys the site to **GitHub Pages** on every push to `main`.

To enable it:
1. Go to **Settings → Pages** in your GitHub repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.
