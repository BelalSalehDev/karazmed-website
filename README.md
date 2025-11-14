# KarazMed Website 🏥

[![Deploy to GitHub Pages](https://github.com/belalsaleh/karazmed-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/belalsaleh/karazmed-website/actions/workflows/deploy.yml)
[![CI Build](https://github.com/belalsaleh/karazmed-website/actions/workflows/ci.yml/badge.svg)](https://github.com/belalsaleh/karazmed-website/actions/workflows/ci.yml)

A modern React-based website for Karaz Medical Est., a company specializing in the distribution of medical supplies and healthcare products.

🌐 **Live Site**: [https://belalsaleh.github.io/karazmed-website/](https://belalsaleh.github.io/karazmed-website/)

## ✨ Features

- **React** - Modern UI library for building interactive interfaces
- **React Router** - Client-side routing for seamless navigation
- **Bootstrap 5** - Responsive CSS framework with cherry-themed customization
- **Vite** - Fast build tool and development server
- **GitHub Actions** - Automated CI/CD pipeline
- **GitHub Pages** - Free hosting with automatic deployments

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/belalsaleh/karazmed-website.git
cd karazmed-website

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to GitHub Pages
npm run deploy
```

## 📁 Project Structure

```
KarazMedVibedOut/
├── .github/
│   ├── workflows/           # GitHub Actions CI/CD pipelines
│   │   ├── deploy.yml      # Auto-deploy to GitHub Pages
│   │   ├── ci.yml          # Continuous Integration
│   │   └── release.yml     # Automated releases
│   ├── ISSUE_TEMPLATE/     # Issue templates
│   └── pull_request_template.md
├── public/                  # Static assets
│   ├── cherry-icon.svg     # Favicon
│   └── images/products/    # Product images
├── src/
│   ├── components/         # Reusable components
│   │   ├── Navigation.jsx  # Header navigation
│   │   └── Footer.jsx      # Footer component
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Products.jsx
│   │   ├── Services.jsx
│   │   ├── Partners.jsx
│   │   ├── Contact.jsx
│   │   └── Donate.jsx
│   ├── data/               # Static data
│   │   └── productsData.js
│   ├── styles/             # Custom CSS
│   │   └── theme.css       # Cherry theme colors
│   ├── App.jsx             # Main application component
│   └── main.jsx            # Application entry point
├── index.html              # HTML template
├── package.json            # Project dependencies
├── vite.config.js          # Vite configuration
├── netlify.toml            # Netlify config (alternative)
├── CONTRIBUTING.md         # Contribution guidelines
├── GITHUB_GUIDE.md         # Comprehensive GitHub learning guide
├── QUICKSTART.md           # Quick deployment guide
└── README.md               # This file

```

## 🎨 Design & Theme

The website features a **cherry-themed** color scheme:
- Primary Color: `#DC143C` (Crimson)
- Accent Color: `#FFB6C1` (Light Pink)
- Clean, modern design with Bootstrap 5
- Fully responsive across all devices
- Smooth animations and transitions

## 🔄 GitHub Workflows

### Automated Deployment
- Pushes to `main` branch automatically deploy to GitHub Pages
- Build and deployment typically completes in 2-3 minutes
- View deployment status in the Actions tab

### Continuous Integration
- Runs on pull requests and `develop` branch
- Tests builds on Node.js 18 and 20
- Ensures code quality before merging

### Release Management
- Create releases by pushing version tags: `git tag v1.0.0 && git push origin v1.0.0`
- Automatically creates GitHub releases

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Learning Resources

This project is designed for learning GitHub workflows:

- **[QUICKSTART.md](QUICKSTART.md)** - Deploy in 5 minutes
- **[GITHUB_GUIDE.md](GITHUB_GUIDE.md)** - Comprehensive GitHub learning guide
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Multi-platform deployment options

### Practice Areas
- ✅ Git basics (branches, commits, merges)
- ✅ GitHub Issues and project management
- ✅ Pull Requests and code review
- ✅ GitHub Actions and CI/CD
- ✅ Automated deployments
- ✅ Release management with tags
- ✅ Branch protection rules

## 📞 Contact Information

**Karaz Medical Est.**
- 📱 Mobile: +962 789722637
- 📠 Telefax: +962 6 5062167
- 📧 Email: info@karazmed.com
- 📍 Address: Tareq Street, P.O. Box 4, Amman 11947, Jordan
- 🌐 Website: https://karazmed.com
- 📘 Facebook: https://www.facebook.com/karaz.medical/

## 📄 License

Copyright © 2025 – Karaz Medical Est.
