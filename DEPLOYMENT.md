# OralVis Deployment Guide for Render

## Environment Variables Required

Set these environment variables in your Render dashboard:

### Backend Service (oralvis-backend)
- `JWT_SECRET`: A strong random string for JWT token signing
- `CLOUDINARY_CLOUD_NAME`: Your Cloudinary cloud name
- `CLOUDINARY_API_KEY`: Your Cloudinary API key
- `CLOUDINARY_API_SECRET`: Your Cloudinary API secret
- `NODE_ENV`: Set to `production`
- `PORT`: Render will set this automatically

### Frontend Service (oralvis-frontend)
- `VITE_API_URL`: Will be automatically set to your backend URL

## Deployment Steps

1. **Push your code to GitHub**
2. **Connect to Render**:
   - Go to [render.com](https://render.com)
   - Create a new account or sign in
   - Click "New +" and select "Blueprint"
   - Connect your GitHub repository
   - Render will automatically detect the `render.yaml` file

3. **Set Environment Variables**:
   - In the Render dashboard, go to your backend service
   - Navigate to Environment tab
   - Add all the required environment variables listed above

4. **Deploy**:
   - Render will automatically build and deploy both services
   - The frontend will be available at the provided URL
   - The backend API will be available at its own URL

## Cloudinary Setup

1. Go to [cloudinary.com](https://cloudinary.com)
2. Create a free account
3. Get your cloud name, API key, and API secret from the dashboard
4. Add these to your Render environment variables

## Testing the Deployment

1. Visit your frontend URL
2. Login with the seeded users:
   - Technician: `tech@example.com` / `techpass`
   - Dentist: `dentist@example.com` / `dentistpass`
3. Test uploading scans (as Technician)
4. Test viewing and downloading PDFs (as Dentist)

## Notes

- The SQLite database will be created automatically on first run
- Seeded users will be created automatically
- PDF downloads should work with the fixed implementation
- All images are stored in Cloudinary cloud storage
