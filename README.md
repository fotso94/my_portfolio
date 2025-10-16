# 🚀 Stephane Fotso - Portfolio Website

Personal portfolio website showcasing AWS Cloud Architecture and DevSecOps expertise, deployed on AWS S3 with custom domain configuration.

[![Live Website](https://img.shields.io/badge/Live-Website-blue?style=for-the-badge)](http://stephanefotso.zaynetechsolutions.com)
[![AWS S3](https://img.shields.io/badge/AWS-S3-orange?style=for-the-badge&logo=amazon-aws)](https://aws.amazon.com/s3/)
[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

## 🌐 Live Deployment

- **Custom Domain**: [http://stephanefotso.zaynetechsolutions.com](http://stephanefotso.zaynetechsolutions.com)
- **S3 Endpoint**: [http://stephanefotso-portfolio.s3-website-us-east-1.amazonaws.com](http://stephanefotso-portfolio.s3-website-us-east-1.amazonaws.com)

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [AWS Infrastructure](#aws-infrastructure)
- [Local Development](#local-development)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Cost Analysis](#cost-analysis)
- [Contact](#contact)

## 🎯 About

This portfolio website showcases my expertise in:
- ☁️ AWS Cloud Architecture
- 🔒 DevSecOps Engineering
- 🤖 Infrastructure Automation
- 🧠 GenAI & ML Solutions
- 🛠️ CI/CD Pipeline Development

## ✨ Features

- **Responsive Design**: Fully responsive layout optimized for all devices
- **Modern UI/UX**: Built with React and Tailwind CSS for a sleek, professional appearance
- **Smooth Animations**: Framer Motion for engaging user interactions
- **AWS Deployment**: Hosted on AWS S3 with Route 53 DNS management
- **Custom Domain**: Professional custom domain with DNS configuration
- **Performance Optimized**: Fast loading times with optimized assets
- **SEO Friendly**: Proper meta tags and semantic HTML structure

## 🛠️ Tech Stack

### Frontend
- **React** 18.3.1 - UI library
- **Vite** 7.1.10 - Build tool and dev server
- **Tailwind CSS** 3.4.17 - Utility-first CSS framework
- **Framer Motion** 12.0.0 - Animation library
- **React Icons** 5.4.0 - Icon library

### AWS Infrastructure
- **S3** - Static website hosting
- **Route 53** - DNS management and domain routing
- **CloudFront** (Optional) - CDN for improved performance and HTTPS

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## ☁️ AWS Infrastructure

### Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Route 53 DNS                             │
│              (zaynetechsolutions.com)                       │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Hosted Zone: Z040857122ZZ9G8CLX8HG                  │  │
│  │  - NS Records (Nameserver delegation)                │  │
│  │  - CNAME: stephanefotso.zaynetechsolutions.com       │  │
│  │  - CNAME: www.zaynetechsolutions.com                 │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    S3 Static Website                        │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Bucket: stephanefotso.zaynetechsolutions.com        │  │
│  │  Region: us-east-1                                   │  │
│  │  Storage Class: STANDARD                             │  │
│  │  Public Access: Enabled (via bucket policy)          │  │
│  │  Website Hosting: Enabled                            │  │
│  │  Index Document: index.html                          │  │
│  │  Error Document: index.html                          │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### S3 Buckets
- **Primary**: `stephanefotso.zaynetechsolutions.com` (1.5 MiB, 7 objects)
- **Backup**: `stephanefotso-portfolio` (1.5 MiB, 7 objects)

### Route 53 Configuration
- **Hosted Zone**: zaynetechsolutions.com
- **DNS Records**: 4 total (2 NS/SOA + 2 CNAME)
- **Nameservers**: Delegated to AWS Route 53

## 💻 Local Development

### Prerequisites
- Node.js 18+ and npm
- Git
- AWS CLI (for deployment)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/fotso94/my_portfolio.git
   cd my_portfolio
   ```

2. **Navigate to the portfolio directory**
   ```bash
   cd portfolio
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:5173
   ```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🚀 Deployment

### Prerequisites
- AWS Account with appropriate permissions
- AWS CLI configured with credentials
- Domain registered (Namecheap, Route 53, etc.)

### Deployment Steps

1. **Build the production version**
   ```bash
   cd portfolio
   npm run build
   ```

2. **Create S3 bucket (if not exists)**
   ```bash
   aws s3 mb s3://your-domain.com --region us-east-1
   ```

3. **Configure S3 for static website hosting**
   ```bash
   aws s3 website s3://your-domain.com \
     --index-document index.html \
     --error-document index.html
   ```

4. **Apply bucket policy**
   ```bash
   aws s3api put-bucket-policy \
     --bucket your-domain.com \
     --policy file://bucket-policy.json
   ```

5. **Disable public access blocks**
   ```bash
   aws s3api put-public-access-block \
     --bucket your-domain.com \
     --public-access-block-configuration \
     "BlockPublicAcls=false,IgnorePublicAcls=false,BlockPublicPolicy=false,RestrictPublicBuckets=false"
   ```

6. **Upload files to S3**
   ```bash
   aws s3 sync portfolio/dist/ s3://your-domain.com/ --delete
   ```

7. **Configure Route 53 DNS**
   - Create hosted zone for your domain
   - Update nameservers at your domain registrar
   - Create CNAME record pointing to S3 website endpoint

For detailed deployment instructions, see [portfolio/DEPLOYMENT_GUIDE.md](portfolio/DEPLOYMENT_GUIDE.md)

## 📁 Project Structure

```
my_portfolio/
├── portfolio/                      # React application
│   ├── src/
│   │   ├── components/            # React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Expertise.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Certifications.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx                # Main app component
│   │   ├── main.jsx               # Entry point
│   │   └── index.css              # Global styles
│   ├── public/                    # Static assets
│   ├── dist/                      # Production build (excluded from git)
│   ├── package.json               # Dependencies
│   ├── vite.config.js             # Vite configuration
│   ├── tailwind.config.js         # Tailwind configuration
│   └── eslint.config.js           # ESLint configuration
├── bucket-policy.json             # S3 bucket policy
├── route53-record.json            # Route 53 DNS configuration
├── .gitignore                     # Git ignore rules
└── README.md                      # This file
```

## 💰 Cost Analysis

### Monthly AWS Costs (Current Traffic: ~500 visitors/month)

| Service | Component | Monthly Cost |
|---------|-----------|--------------|
| **S3** | Storage (0.0055 GB) | $0.0001 |
| **S3** | GET Requests (12,000) | $0.0048 |
| **S3** | Data Transfer (1.25 GB) | $0.11 |
| **Route 53** | Hosted Zone (1) | $0.50 |
| **Route 53** | DNS Queries (1,000) | $0.0004 |
| **TOTAL** | | **$0.62/month** |

**Annual Cost**: ~$7.44/year

For detailed cost analysis, see the AWS infrastructure cost report.

## 📞 Contact

**Stephane Fotso**
- 📧 Email: [s92fotso@gmail.com](mailto:s92fotso@gmail.com)
- 📱 Phone: 202-360-2285
- 📍 Location: Silver Spring, MD 20903
- 💼 LinkedIn: [linkedin.com/in/stephanefotso](https://linkedin.com/in/stephanefotso)
- 🐙 GitHub: [github.com/fotso94](https://github.com/fotso94)

## 📄 License

This project is open source and available for reference and learning purposes.

---

*"I can do all things through Christ who strengthens me" - Philippians 4:13*

**Built with ❤️ by Stephane Fotso**

