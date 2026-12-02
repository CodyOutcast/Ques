# Ques Company Website

Official website for Shenzhen Ques Technology Co., Ltd - Building the OSINT Layer of AI Infrastructure.

## Overview

Modern, responsive single-page website with 4 main sections:
1. **About Us** - Company mission, vision, and OSINT AI infrastructure focus
2. **Our Products** - GeoSeer geolocation intelligence platform and MetaMind quantitative research lab
3. **Our Team** - Leadership team profiles with social links
4. **Contact Us** - Email, phone, address, and social media

## Technology Stack

- **React 19.3.0** - UI framework
- **Vite 8.3.2** - Build tool and dev server
- **Tailwind CSS 4.3.3** - Utility-first CSS framework
- **Framer Motion 12.43.0** - Animation library
- **i18next 25.10.10** - Internationalization (English/Chinese)
- **React Icons 5.7.0** - Icon library

## Prerequisites

- Node.js 24 LTS (recommended), or Node.js 22.12+ on the 22.x LTS branch
- npm 11.21+ on the 11.x branch

## Local Development

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Access at: `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output directory: `dist/`

The production build prerenders the homepage into `dist/index.html` and hydrates it on the client.

### Preview Production Build

```bash
npm run preview
```

Access at: `http://localhost:4173`

## Deployment to CVM (Cloud Virtual Machine)

### Quick Deploy with Script (Recommended)

1. **Upload project to CVM**:
   ```bash
   # On your local machine
   rsync -av --exclude=node_modules --exclude='dist*' --exclude=.DS_Store /path/to/Ques_Website/ user@your-server-ip:/home/user/ques-website/
   ```

2. **Run deployment script**:
   ```bash
   # On your CVM
   cd /home/user/ques-website
   sudo ./deploy.sh
   ```

The script will:
- Check Node.js and npm installation
- Upgrade npm to the target release used by the deployment script
- Install/verify Nginx
- Install dependencies and build the project
- Deploy to `/var/www/ques`
- Configure Nginx with optimized settings
- Write an origin-hardening Nginx snippet (Cloudflare real IP + gentle rate limits + invalid-method blocking)
- Enable the site and reload Nginx
- Configure firewall rules

The deployment script manages only the main `quesx.com` site and no longer provisions auxiliary redirect domains.

### Source-only transfer and preflight

Transfer the `Ques_Website/` folder, including `src/`, `public/`, `scripts/`, `index.html`, the build configuration files, `package.json`, `package-lock.json`, and `deploy.sh`. The server installs dependencies and builds locally.

Exclude `node_modules/`, `dist/`, `dist.staging/`, SSR build folders, `.DS_Store`, and logs.

```bash
cd /home/user/ques-website
bash deploy.sh --check
sudo bash deploy.sh
```

The optional preflight requires Node 24 LTS (or Node 22.12+) and npm 11.21+ on 11.x. It checks source files, lockfile consistency, and required public assets without sudo or server changes. Normal deployment installs the tested toolchain when needed.

Dependencies have been refreshed within compatible version ranges. New major releases are intentionally separate migrations. ESLint stays on 9.x because `eslint-plugin-react` 7.x declares support only through ESLint 9; npm reports that ESLint 9 is no longer supported. This is development tooling, not shipped site code.

**Before running**: Confirm the `DOMAIN` value in `deploy.sh`, point both the root and `www` DNS records at the server, and ensure ports 80 and 443 are reachable.

### Manual Deployment

If you prefer manual deployment or need to customize the process:

### Step 1: Build the Project

```bash
npm run build
```

### Step 2: Upload to CVM

Upload the entire `dist/` folder to your CVM server.

### Step 3: Serve with Nginx

Example Nginx configuration:

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    root /path/to/dist;
    index index.html;
    
    error_page 404 /404.html;

    location = / {
        try_files /index.html =404;
    }

    location / {
        try_files $uri $uri/ $uri.html =404;
    }
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

### Step 4: Serve with PM2 + Vite Preview (Alternative)

```bash
# Install PM2 globally
npm install -g pm2

# Start the preview server
pm2 start npm --name "ques-website" -- run preview

# Save PM2 process list
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

### Step 5: Configure Firewall

```bash
# Allow HTTP traffic
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp  # For HTTPS

# Allow Vite preview port (if using PM2 method)
sudo ufw allow 4173/tcp
```

## Features

- **Bilingual Support**: Toggle between English (EN) and Chinese (CN)
- **Smooth Navigation**: Mouse wheel or swipe gestures to navigate sections
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **iOS Safe Area Support**: Handles notch screens properly
- **Scroll Control**: Threshold-based scrolling prevents accidental section skips
- **Team Social Links**: Click team member photos/names to visit their X (Twitter) profiles
- **Product Link**: GeoSeer logo and name link to https://geoseeer.com

## Navigation

- **Desktop**: Scroll naturally between sections
- **Mobile**: Native touch scrolling
- **Header**: Click navigation items to jump directly to sections
- **Language Toggle**: Switch in header (desktop) or mobile menu

## Project Structure

```
new/
├── public/
│   ├── brand/                 # Ques logo, favicon, and app icons
│   ├── legal/                 # Registration and compliance assets
│   ├── products/
│   │   └── geoseer/           # GeoSeer logo, demo, and screenshots
│   ├── team/                  # Team portraits
│   ├── 404.html               # Branded static 404 page
│   ├── robots.txt             # Search crawler rules
│   ├── site.webmanifest       # PWA metadata
│   └── sitemap.xml            # Search sitemap
├── scripts/
│   └── build-prerender.mjs    # Production build + homepage prerender
├── src/
│   ├── components/
│   │   ├── AboutSection.jsx   # Company introduction
│   │   ├── ProductsSection.jsx # GeoSeer product showcase
│   │   ├── TeamSection.jsx    # Team profiles
│   │   ├── ContactSection.jsx # Contact information
│   │   ├── Header.jsx         # Navigation header
│   │   └── Footer.jsx         # Footer with legal info
│   ├── i18n/
│   │   ├── en.json            # English translations
│   │   └── cn.json            # Chinese translations
│   ├── App.jsx                # Main app component
│   ├── entry-server.jsx       # SSR entry for homepage prerender
│   ├── main.jsx               # Entry point
│   ├── i18n.js                # i18n configuration
│   ├── index.css              # Global styles
│   └── viewportFix.css        # iOS viewport fixes
├── package.json
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
└── postcss.config.js          # PostCSS configuration
```

## Configuration Files

### vite.config.js
- Configured to bind to `0.0.0.0` for CVM deployment
- Dev server: port 5173
- Preview server: port 4173

### tailwind.config.js
- Tailwind CSS v4 configuration
- Custom color palette based on blue gradient theme

### postcss.config.js
- Uses `@tailwindcss/postcss` plugin for Tailwind v4 compatibility

## Environment Requirements

### Development
- Node.js 24 LTS (or Node.js 22.12+ on 22.x)
- Modern browser with ES6+ support

### Production (CVM)
- Debian/Ubuntu server using `apt-get` and systemd
- Nginx or similar web server
- OR PM2 for Node.js process management
- Firewall configured for HTTP/HTTPS

## Contact

**Email**: support@quesx.com  
**Phone**: +86 (755) 26400640  
**Address**: Floor 20, Tower A, Phoenix City, Guangming District, Shenzhen, Guangdong Province

## Social Media

- X (Twitter): [@GeoSeeer](https://x.com/GeoSeeer)
- Instagram: [@geoseeer](https://www.instagram.com/geoseeer/)
- TikTok: [@geoseeer](https://www.tiktok.com/@geoseeer)
- Facebook: [GeoSeer](https://www.facebook.com/profile.php?id=61583773556872)
- YouTube: [@geoseeer](https://www.youtube.com/@geoseeer)
- LinkedIn: [company/geoseer](https://www.linkedin.com/company/geoseer)

## License

© 2025 Shenzhen Ques Technology Co., Ltd. All rights reserved.
