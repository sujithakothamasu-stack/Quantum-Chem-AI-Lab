# Vercel Deployment Guide

This project is configured for deployment on Vercel. Follow these steps to deploy:

## Prerequisites
- Vercel account (free at https://vercel.com)
- Git repository with this code pushed to GitHub, GitLab, or Bitbucket

## Deployment Steps

### 1. Connect to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New" → "Project"
3. Import your Git repository
4. Select the root directory of this project

### 2. Environment Variables
Before deploying, set up your environment variables in Vercel:

1. Go to your project settings → "Environment Variables"
2. Add the following variables:
   - `VITE_OPENAI_API_KEY`: Your OpenAI API key (required for AI features)
   - Any other required environment variables

**Important:** Vercel uses `VITE_` prefix for client-side variables exposed to the frontend.

### 3. Deploy
1. Click "Deploy"
2. Vercel will automatically:
   - Install dependencies
   - Build your Vite app
   - Deploy to production

Your app will be live at `your-project.vercel.app`

## Build Configuration

The project is configured with:
- **Framework**: Vite (React)
- **Build Command**: `npm run build`
- **Install Command**: `npm run install:app`
- **Output Directory**: `QuantumChem-Ai-Lab/quantumchem-ai-lab/dist`
- **Node Version**: ≥18

All configuration is in `vercel.json` and `vite.config.js`.

## Development

For local development:
```bash
npm run dev
```

For production build locally:
```bash
npm run build
```

## Troubleshooting

**Build fails with module not found**
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version: `node -v` (should be ≥18)

**Environment variables not working**
- Ensure variables start with `VITE_` for frontend access
- Redeploy after adding new environment variables

**Performance issues**
- Check bundle size: `npm run build` shows the output size
- Review vite.config.js for optimization settings

## Continuous Deployment

Every push to your main branch will automatically deploy to production. To preview changes before production:
1. Create a pull request
2. Vercel will create a preview deployment
3. Test the preview URL
4. Merge to deploy to production

## Further Help

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Documentation](https://vitejs.dev)
