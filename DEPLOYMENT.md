# Deployment Guide for KarazMed Website

## Deploying to Netlify (Recommended)

### Method 1: Drag and Drop (Fastest)

1. Build your project locally:
   ```bash
   npm run build
   ```

2. Go to [Netlify Drop](https://app.netlify.com/drop)

3. Drag and drop the `dist` folder to deploy instantly

4. Your site will be live with a random URL (e.g., `random-name-123.netlify.app`)

5. You can claim the site and customize the URL in your Netlify dashboard

---

### Method 2: Netlify CLI (Recommended for ongoing development)

1. Install Netlify CLI globally:
   ```bash
   npm install -g netlify-cli
   ```

2. Login to Netlify:
   ```bash
   netlify login
   ```

3. Initialize your site:
   ```bash
   netlify init
   ```
   - Choose "Create & configure a new site"
   - Select your team
   - Choose a site name (e.g., `karazmed`)
   - Build command: `npm run build`
   - Publish directory: `dist`

4. Deploy:
   ```bash
   netlify deploy --prod
   ```

---

### Method 3: GitHub Integration (Best for teams)

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. Go to [Netlify](https://app.netlify.com)

3. Click "Add new site" → "Import an existing project"

4. Connect to GitHub and select your repository

5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

6. Click "Deploy site"

7. Netlify will automatically deploy on every push to main branch

---

## Deploying to Vercel

### Method 1: Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```
   
3. Follow the prompts and your site will be deployed

### Method 2: GitHub Integration

1. Push code to GitHub

2. Go to [Vercel](https://vercel.com)

3. Click "Import Project" and select your GitHub repository

4. Vercel will auto-detect Vite and configure settings

5. Click "Deploy"

---

## Deploying to Azure Static Web Apps

1. Install Azure CLI and login:
   ```bash
   az login
   ```

2. Create a static web app:
   ```bash
   az staticwebapp create \
     --name karazmed \
     --resource-group YOUR_RESOURCE_GROUP \
     --source . \
     --location "Central US" \
     --branch main \
     --app-location "/" \
     --output-location "dist"
   ```

3. Or use the [Azure Portal](https://portal.azure.com) to create via UI

---

## Deploying to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Add base path to `vite.config.js`:
   ```javascript
   export default defineConfig({
     base: '/REPO_NAME/',
     // ... rest of config
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

---

## Custom Domain Setup (Any Platform)

After deployment, you can add a custom domain like `karazmed.com`:

### Netlify:
1. Go to Site settings → Domain management
2. Add custom domain
3. Update DNS records with your domain provider:
   - CNAME record pointing to `your-site.netlify.app`

### Vercel:
1. Go to Project Settings → Domains
2. Add domain and follow DNS instructions

---

## Environment Variables (if needed in future)

Create `.env.production` file (don't commit sensitive data):
```
VITE_API_URL=https://api.karazmed.com
VITE_CONTACT_EMAIL=info@karazmed.com
```

Add in Netlify/Vercel dashboard under Environment Variables section.

---

## Performance Optimization Before Deployment

Already configured:
- ✅ Vite for optimized builds
- ✅ Code splitting
- ✅ Asset optimization
- ✅ Caching headers (Netlify)

---

## Monitoring & Analytics (Optional)

Add to your site:
- Google Analytics
- Netlify Analytics
- Vercel Analytics
- Microsoft Clarity

---

## SSL/HTTPS

All recommended platforms provide free SSL certificates automatically.

---

## Recommended: Start with Netlify

For KarazMed, start with **Netlify's drag-and-drop** method:
1. `npm run build`
2. Drag `dist` folder to netlify.com/drop
3. Done! Share the URL.

Then upgrade to GitHub integration for automatic deployments.
