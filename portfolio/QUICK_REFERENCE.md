# Quick Reference Guide

## 🚀 Common Commands

### Development
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Deployment
```bash
# Build and deploy to S3
npm run build
aws s3 sync dist/ s3://your-bucket-name --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

## 📝 Quick Edits

### Update Profile Image
**File**: `src/components/Hero.jsx`
**Line**: ~155
```jsx
<img src="/IMG_6015.jpeg" alt="Stephane Fotso" />
```
Change to: `/IMG_6016.jpeg` or `/IMG_6017.jpeg`

### Update Contact Info
**Files**: 
- `src/components/Contact.jsx` (lines 8-24)
- `src/components/Hero.jsx` (lines 110-130)

### Update LinkedIn/GitHub URLs
**Files**:
- `src/components/Hero.jsx` (lines 110-130)
- `src/components/Contact.jsx` (lines 26-40)

### Add New Project
**File**: `src/components/Projects.jsx`
**Location**: Add to `projects` array (line 8)

```jsx
{
  title: 'Your Project Title',
  client: 'Client Name',
  description: 'Project description...',
  technologies: ['Tech1', 'Tech2'],
  icon: FaIcon,
  color: 'from-blue-500 to-cyan-500',
  highlights: [
    'Achievement 1',
    'Achievement 2',
  ],
}
```

### Add New Skill
**File**: `src/components/Skills.jsx`
**Location**: Add to `skillCategories` array (line 23)

```jsx
{
  category: 'Category Name',
  skills: [
    { name: 'Skill Name', icon: IconComponent, level: 90 },
  ],
}
```

### Update Experience
**File**: `src/components/Experience.jsx`
**Location**: Modify `experiences` array (line 7)

## 🎨 Styling

### Change Primary Color
**File**: `tailwind.config.js`
**Lines**: 7-17
```js
primary: {
  500: '#f97316',  // Change this hex color
  600: '#ea580c',  // And this one
}
```

### Change Background Colors
**File**: `tailwind.config.js`
**Lines**: 18-28
```js
dark: {
  800: '#1e293b',  // Card background
  900: '#0f172a',  // Page background
}
```

## 🔍 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Styling Not Working
```bash
# Rebuild Tailwind
npm run dev
# Hard refresh browser: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
```

## 📱 Testing

### Test Responsive Design
1. Open http://localhost:5173
2. Press F12 (Developer Tools)
3. Click device toolbar icon
4. Test different screen sizes:
   - Mobile: 375px, 414px
   - Tablet: 768px, 1024px
   - Desktop: 1440px, 1920px

### Test in Different Browsers
- Chrome
- Firefox
- Safari
- Edge

## 🌐 URLs

### Development
- Local: http://localhost:5173

### After Deployment
- S3 Website: http://your-bucket.s3-website-region.amazonaws.com
- CloudFront: https://your-distribution.cloudfront.net
- Custom Domain: https://your-domain.com

## 📦 File Locations

### Components
- All in: `src/components/`
- Main app: `src/App.jsx`

### Styles
- Global: `src/index.css`
- Config: `tailwind.config.js`

### Images
- Public folder: `public/`
- Profile images: `public/IMG_*.jpeg`

### Configuration
- Vite: `vite.config.js`
- Tailwind: `tailwind.config.js`
- PostCSS: `postcss.config.js`
- Package: `package.json`

## 🔐 Environment Variables

Create `.env` file for sensitive data:
```env
VITE_API_URL=your-api-url
VITE_CONTACT_EMAIL=your-email
```

Access in code:
```jsx
const email = import.meta.env.VITE_CONTACT_EMAIL;
```

## 📊 Performance Tips

1. **Optimize Images**
   ```bash
   # Install image optimizer
   npm install -D vite-plugin-imagemin
   ```

2. **Enable Compression**
   - Handled automatically by Vite in production

3. **Lazy Load Components**
   ```jsx
   const Component = lazy(() => import('./Component'));
   ```

## 🆘 Getting Help

1. Check browser console for errors (F12)
2. Check terminal for build errors
3. Review documentation:
   - React: https://react.dev
   - Tailwind: https://tailwindcss.com
   - Vite: https://vitejs.dev

## 📞 Contact

**Email**: s92fotso@gmail.com
**Phone**: 202-360-2285

---

**Last Updated**: January 2025

