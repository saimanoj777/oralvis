# Quick Deploy to Render

## Prerequisites
1. GitHub repository with your code
2. Cloudinary account (free tier available)
3. Render account (free tier available)

## Step-by-Step Deployment

### 1. Prepare Your Repository
```bash
# Make sure all files are committed
git add .
git commit -m "Prepare for Render deployment"
git push origin main
```

### 2. Set Up Cloudinary
1. Go to [cloudinary.com](https://cloudinary.com) and create a free account
2. Note down your:
   - Cloud Name
   - API Key  
   - API Secret

### 3. Deploy to Render
1. Go to [render.com](https://render.com) and sign up/login
2. Click "New +" → "Blueprint"
3. Connect your GitHub repository
4. Render will detect the `render.yaml` file automatically
5. Click "Apply" to create both services

### 4. Configure Environment Variables
In your Render dashboard, go to the backend service and add:

```
JWT_SECRET=your-strong-random-string-here
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
NODE_ENV=production
```

### 5. Test Your Deployment
1. Wait for both services to deploy (5-10 minutes)
2. Visit your frontend URL
3. Login with:
   - Technician: `tech@example.com` / `techpass`
   - Dentist: `dentist@example.com` / `dentistpass`
4. Test uploading and viewing scans

## Troubleshooting

### Common Issues:
- **CORS errors**: Make sure FRONTEND_URL is set correctly
- **Database errors**: SQLite will be created automatically
- **PDF download issues**: Should be fixed with the latest changes
- **Image upload fails**: Check Cloudinary credentials

### Logs:
- Check Render service logs for detailed error messages
- Backend logs: Render dashboard → Backend service → Logs
- Frontend logs: Render dashboard → Frontend service → Logs

## URLs After Deployment
- Frontend: `https://your-frontend-name.onrender.com`
- Backend API: `https://your-backend-name.onrender.com`
- Health Check: `https://your-backend-name.onrender.com/health`
