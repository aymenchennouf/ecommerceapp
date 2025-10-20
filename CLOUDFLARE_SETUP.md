# Cloudflare Images Setup Guide

## Step 1: Create Cloudflare Account and Setup Images

1. **Sign up for Cloudflare** at https://cloudflare.com if you don't have an account
2. **Navigate to Images** in your Cloudflare dashboard:
   - Go to your Cloudflare dashboard
   - Select "Images" from the sidebar
   - Or go directly to: https://dash.cloudflare.com/[your-account-id]/images

## Step 2: Get Your Account ID

1. In your Cloudflare dashboard, you'll see your **Account ID** in the right sidebar
2. Copy this Account ID

## Step 3: Create API Token

1. Go to **My Profile** > **API Tokens** 
2. Click **"Create Token"**
3. Use **"Custom token"** template
4. Configure the token:
   - **Token name**: "Ecommerce Images Upload"
   - **Permissions**: 
     - Account - Cloudflare Images:Edit
   - **Account Resources**: 
     - Include - [Your Account]
   - **Zone Resources**: 
     - Include - All zones (or specific if preferred)

5. Click **"Continue to summary"** then **"Create Token"**
6. **Copy the token** (you won't see it again!)

## Step 4: Configure Your App

1. Open `/Users/macbook/Desktop/projects/ecommerce-app/frontend/.env`
2. Replace the placeholder values:

```env
VITE_CLOUDFLARE_ACCOUNT_ID=your_actual_account_id_here
VITE_CLOUDFLARE_API_TOKEN=your_actual_api_token_here
```

## Step 5: Test the Upload

1. Restart your frontend server (if needed):
   ```bash
   cd frontend
   npm run dev
   ```

2. Log in as admin (`admin@techstore.com` / `password123`)
3. Go to Products and click "Add Product"
4. Try uploading images using the new image upload area

## Features Implemented

✅ **Drag & Drop Upload**: Drag images directly to the upload area  
✅ **Multiple Images**: Upload up to 5 images per product  
✅ **Image Validation**: Automatically validates file types and sizes  
✅ **Progress Indication**: Shows upload progress and status  
✅ **Error Handling**: Displays upload errors with retry options  
✅ **Image Preview**: Preview images before and after upload  
✅ **Cloudflare Integration**: Automatic upload to Cloudflare Images  

## Supported File Types
- JPEG (.jpg, .jpeg)
- PNG (.png)
- WebP (.webp)
- GIF (.gif)
- Maximum size: 10MB per image

## Cloudflare Images Benefits

- **Global CDN**: Images served from Cloudflare's global network
- **Automatic Optimization**: Images optimized for web delivery
- **Variants**: Can create different sizes/formats on-the-fly
- **Cost Effective**: Pay per image stored and delivered
- **Fast**: Images load quickly worldwide

## Security Note

⚠️ **For Production**: Consider moving the Cloudflare API calls to your backend to keep your API token secure. The current implementation is suitable for development but exposes the API token in the frontend.

## Troubleshooting

**Upload fails with "Configuration missing"**:
- Check that your `.env` file has the correct values
- Make sure you've restarted the frontend server after updating `.env`

**Upload fails with "API error"**:
- Verify your API token has the correct permissions
- Check that your Account ID is correct
- Ensure you have Cloudflare Images enabled on your account

**Images don't display**:
- Check the browser console for errors
- Verify the Cloudflare Images URL format is correct
- Make sure your Cloudflare Images are set to public delivery