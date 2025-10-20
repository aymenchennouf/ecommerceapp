# Cloudflare R2 Setup Guide

## Step 1: Create R2 Bucket

1. **Go to R2 Object Storage** in your Cloudflare dashboard:
   - Navigate to: https://dash.cloudflare.com/[your-account-id]/r2
   - Click **"Create bucket"**

2. **Create bucket**:
   - **Bucket name**: `ecommerce-images` (or your preferred name)
   - **Location**: Choose closest to your users
   - Click **"Create bucket"**

## Step 2: Create R2 API Token

1. **Go to R2 API tokens**:
   - In R2 dashboard, click **"Manage R2 API tokens"**
   - Click **"Create API token"**

2. **Configure API token**:
   - **Token name**: `Ecommerce Upload Token`
   - **Permissions**: 
     - `Object Read & Write`
   - **Specify bucket**: Select your `ecommerce-images` bucket
   - Click **"Create API token"**

3. **Copy credentials**:
   - **Access Key ID**: Copy this value
   - **Secret Access Key**: Copy this value
   - **Jurisdiction**: Note this (usually `auto`)

## Step 3: Enable Public Access (Important!)

1. **Enable R2.dev subdomain**:
   - Go to your bucket settings
   - Under **"Public access"**, click **"Connect Domain"**
   - Choose **"R2.dev subdomain"**
   - Click **"Enable R2.dev"**

2. **Note your public URL**:
   - Your images will be accessible at: `https://pub-[account-id].r2.dev/`

## Step 4: Configure Your App

I need you to provide me with:

1. **Access Key ID**: `(from Step 2)`
2. **Secret Access Key**: `(from Step 2)`
3. **Bucket Name**: `ecommerce-images` (or what you named it)

## Example Values Needed:

```
R2_ACCESS_KEY_ID=abc123def456...
R2_SECRET_ACCESS_KEY=xyz789uvw456...
R2_BUCKET_NAME=ecommerce-images
```

## Benefits of R2 vs Images:

✅ **Cost-effective**: Much cheaper than Cloudflare Images  
✅ **Full control**: Complete ownership of your files  
✅ **S3 compatible**: Industry standard API  
✅ **Global CDN**: Fast delivery worldwide  
✅ **No vendor lock-in**: Standard S3 interface  
✅ **Unlimited storage**: Scale as much as needed  

## What I Need From You:

Please go to your Cloudflare dashboard and:

1. Create the R2 bucket named `ecommerce-images`
2. Create API credentials with read/write access
3. Enable the R2.dev public subdomain
4. Share the **Access Key ID** and **Secret Access Key** with me

Once you provide these, I'll immediately configure the app and you can start uploading images!