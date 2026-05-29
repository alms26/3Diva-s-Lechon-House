# 🚀 Deployment Guide - 3 Diva's Lechon House

This guide explains how to deploy your website to GitHub Pages or other hosting services.

## Option 1: GitHub Pages (Free & Easy)

### Step 1: Initialize Git Repository

```bash
cd "d:\3divs website"
git init
git add .
git commit -m "Initial commit: 3 Diva's Lechon House responsive website"
```

### Step 2: Create Repository on GitHub

1. Go to [GitHub.com](https://github.com)
2. Click "New repository"
3. Repository name: `3divs-lechon-house` (or your preferred name)
4. Description: "Responsive e-commerce website for 3 Diva's Lechon House"
5. Make it **Public**
6. Click "Create repository"

### Step 3: Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/3divs-lechon-house.git
git branch -M main
git push -u origin main
```

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings**
3. Scroll to **Pages** section
4. Under "Build and deployment":
   - Source: Select "Deploy from a branch"
   - Branch: Select `main` and `/ (root)`
5. Click **Save**
6. Wait 1-2 minutes for deployment
7. Your site will be live at: `https://YOUR_USERNAME.github.io/3divs-lechon-house`

## Option 2: Netlify (Recommended Alternative)

### Step 1: Connect GitHub

1. Go to [Netlify.com](https://www.netlify.com)
2. Click "Sign up" (use GitHub account)
3. Authorize Netlify
4. Click "New site from Git"
5. Select GitHub
6. Find and select your repository

### Step 2: Configure Settings

- Build command: (leave empty - no build needed)
- Publish directory: `/` (root)
- Click **Deploy site**

Your site will be live at a Netlify-provided URL instantly!

## Option 3: Vercel

### Step 1: Connect Repository

1. Go to [Vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Select the repository
5. Click **Import**

### Step 2: Deploy

- Vercel auto-detects it's a static site
- Click **Deploy**
- Your site is live immediately!

## Option 4: Self-Hosted (Your Own Server)

### Via FTP/SFTP

1. Connect to your server using FTP client (FileZilla, WinSCP)
2. Upload all files to `public_html` or `www` directory
3. Ensure file permissions are correct (644 for files, 755 for directories)
4. Visit your domain

### Via SSH

```bash
ssh user@yourdomain.com
cd public_html/
git clone https://github.com/YOUR_USERNAME/3divs-lechon-house.git
```

## File Structure for Deployment

Ensure all files are uploaded correctly:

```
/ (root)
├── index.html
├── main.js
├── style.css
├── README.md
├── .gitignore
├── LICENSE
└── asset/
    ├── Belly/
    │   ├── b1.png
    │   ├── B2.png
    │   ├── b3.png
    │   └── b4.png
    └── Lechon/
        ├── L1.png
        ├── L2.png
        ├── L3.png
        ├── L4.png
        ├── L5.png
        └── L6.png
```

## Pre-Deployment Checklist

- ✅ All image files (B1, B2, B3, B4, L1-L6, menu.png) are included
- ✅ `index.html` references `style.css` and `main.js` (lowercase)
- ✅ No console errors (check browser DevTools)
- ✅ Shopping cart works (add/remove items)
- ✅ Mobile responsive on phone browsers
- ✅ All links work correctly
- ✅ Facebook link points to correct page
- ✅ Phone number (09633241610) is correct

## Testing After Deployment

1. **Mobile Test**
   - Open on phone/tablet
   - Test navigation
   - Add items to cart

2. **Desktop Test**
   - Open on desktop browser
   - Test all sections
   - Verify cart functionality

3. **Cross-Browser Test**
   - Chrome
   - Firefox
   - Safari
   - Edge

4. **Performance Check**
   - Use [Google PageSpeed Insights](https://pagespeed.web.dev)
   - Use [GTmetrix](https://gtmetrix.com)

## Update Domain (Optional)

### For GitHub Pages

If you have a custom domain:

1. Go to repository Settings > Pages
2. Under "Custom domain", enter your domain
3. Add CNAME record to your domain DNS
4. GitHub will handle SSL certificate automatically

### For Other Hosts

Follow your hosting provider's documentation for custom domains.

## Maintenance

### Update Content

1. Make changes locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update pricing/description"
   git push origin main
   ```
3. Netlify/Vercel auto-deploy or GitHub Pages updates automatically

### Update Images

1. Replace images in `asset/Belly/` or `asset/Lechon/`
2. Commit and push changes
3. Deployment happens automatically

### Update Pricing

Edit `main.js` and update the `BELLY_PRODUCTS` and `FULL_PRODUCTS` arrays, or update tables in the HTML.

## Troubleshooting

### Site Not Loading

- Check file paths (should be relative: `./asset/Belly/b1.png`)
- Verify file names match exactly (case-sensitive on GitHub/Linux)
- Clear browser cache (Ctrl+Shift+Del or Cmd+Shift+Del)

### Images Not Showing

- Verify image files exist in correct directories
- Check file extensions (.png, .jpg)
- Ensure file names don't have spaces
- Check relative paths in HTML and CSS

### Cart Not Working

- Open browser console (F12)
- Check for JavaScript errors
- Clear localStorage: `localStorage.clear()`
- Refresh page and try again

### Mobile Navigation Not Showing

- Check viewport meta tag in HTML
- Test on actual mobile device
- Verify CSS media queries are loading

## Performance Tips

### Optimize Images

- Use online tools to compress PNG files
- Recommended tools:
  - [TinyPNG](https://tinypng.com)
  - [Imagemin](https://imagemin.com)
  - [JPEGmini](https://www.jpegmini.com)

### Reduce File Size

- Images should be under 500KB total
- HTML is already optimized
- No external scripts slowing down loading

### Content Delivery

- GitHub Pages/Netlify use CDN (fast everywhere)
- Static hosting is perfect for this site

## Security

- ✅ No server code (can't be hacked)
- ✅ No database (no data loss)
- ✅ No passwords needed
- ✅ All data stored locally in user's browser
- ✅ HTTPS enabled automatically

## Support

If you need help:

1. Check GitHub [Troubleshooting Guide](https://docs.github.com/en/pages)
2. Read Netlify [Deployment Docs](https://docs.netlify.com)
3. Search Stack Overflow for specific issues
4. Contact GitHub/Netlify support

---

**You're all set! 🚀**

Your website is ready to be published. Choose your preferred hosting platform and follow the steps above.

**Questions?** Check the README.md for more information about the project structure and features.
