# AWS S3 Deployment Guide

Complete guide for deploying your portfolio website to AWS S3 with CloudFront.

## Prerequisites

- AWS CLI installed and configured
- AWS account with appropriate permissions
- Domain name (optional, for custom domain)

## Step 1: Build the Project

```bash
cd portfolio
npm run build
```

This creates an optimized production build in the `dist` folder.

## Step 2: Create S3 Bucket

```bash
# Replace 'your-portfolio-bucket' with your desired bucket name
aws s3 mb s3://your-portfolio-bucket --region us-east-1
```

## Step 3: Configure Bucket for Static Website Hosting

```bash
aws s3 website s3://your-portfolio-bucket \
  --index-document index.html \
  --error-document index.html
```

## Step 4: Set Bucket Policy

Create a file named `bucket-policy.json`:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-portfolio-bucket/*"
    }
  ]
}
```

Apply the policy:

```bash
aws s3api put-bucket-policy \
  --bucket your-portfolio-bucket \
  --policy file://bucket-policy.json
```

## Step 5: Upload Files

```bash
aws s3 sync dist/ s3://your-portfolio-bucket --delete
```

## Step 6: Access Your Website

Your website will be available at:
```
http://your-portfolio-bucket.s3-website-us-east-1.amazonaws.com
```

## Optional: CloudFront Distribution (Recommended)

For HTTPS, custom domain, and better performance:

### Create CloudFront Distribution

```bash
aws cloudfront create-distribution \
  --origin-domain-name your-portfolio-bucket.s3.amazonaws.com \
  --default-root-object index.html
```

### Configure Custom Error Pages

In CloudFront console:
1. Go to Error Pages tab
2. Create custom error response for 404 → /index.html (for SPA routing)

### Add Custom Domain (Optional)

1. Request SSL certificate in ACM (us-east-1 region)
2. Add alternate domain name (CNAME) in CloudFront
3. Update Route53 or your DNS provider

## Automated Deployment Script

Create `deploy.sh` in the portfolio folder:

```bash
#!/bin/bash

# Configuration
BUCKET_NAME="your-portfolio-bucket"
DISTRIBUTION_ID="YOUR_CLOUDFRONT_DISTRIBUTION_ID"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}Building project...${NC}"
npm run build

echo -e "${BLUE}Uploading to S3...${NC}"
aws s3 sync dist/ s3://$BUCKET_NAME --delete

echo -e "${BLUE}Invalidating CloudFront cache...${NC}"
aws cloudfront create-invalidation \
  --distribution-id $DISTRIBUTION_ID \
  --paths "/*"

echo -e "${GREEN}Deployment complete!${NC}"
echo -e "Website: https://your-domain.com"
```

Make it executable:
```bash
chmod +x deploy.sh
```

Run deployment:
```bash
./deploy.sh
```

## CI/CD with GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to S3

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: |
        cd portfolio
        npm ci
    
    - name: Build
      run: |
        cd portfolio
        npm run build
    
    - name: Configure AWS credentials
      uses: aws-actions/configure-aws-credentials@v1
      with:
        aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
        aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
        aws-region: us-east-1
    
    - name: Deploy to S3
      run: |
        cd portfolio
        aws s3 sync dist/ s3://your-portfolio-bucket --delete
    
    - name: Invalidate CloudFront
      run: |
        aws cloudfront create-invalidation \
          --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} \
          --paths "/*"
```

## Performance Optimization

### Enable Compression

In S3, files are automatically compressed by CloudFront. Ensure these headers:

```bash
aws s3 cp dist/ s3://your-portfolio-bucket/ \
  --recursive \
  --content-encoding gzip \
  --exclude "*" \
  --include "*.js" \
  --include "*.css"
```

### Cache Control Headers

```bash
# Cache static assets for 1 year
aws s3 cp dist/assets/ s3://your-portfolio-bucket/assets/ \
  --recursive \
  --cache-control "max-age=31536000,public"

# Don't cache HTML
aws s3 cp dist/index.html s3://your-portfolio-bucket/ \
  --cache-control "no-cache,no-store,must-revalidate"
```

## Cost Estimation

For a portfolio website with moderate traffic:
- **S3 Storage**: ~$0.023/GB/month
- **S3 Requests**: ~$0.0004/1000 requests
- **CloudFront**: First 1TB free tier, then ~$0.085/GB
- **Route53** (if using): ~$0.50/month per hosted zone

**Estimated monthly cost**: $1-5 for low to moderate traffic

## Monitoring

### CloudWatch Metrics

Monitor your website:
```bash
aws cloudwatch get-metric-statistics \
  --namespace AWS/S3 \
  --metric-name NumberOfObjects \
  --dimensions Name=BucketName,Value=your-portfolio-bucket \
  --statistics Average \
  --start-time 2025-01-01T00:00:00Z \
  --end-time 2025-01-31T23:59:59Z \
  --period 86400
```

### CloudFront Analytics

View in AWS Console:
- CloudFront → Distributions → Your Distribution → Monitoring

## Troubleshooting

### Issue: 403 Forbidden
- Check bucket policy allows public read
- Verify bucket is configured for static website hosting

### Issue: 404 Not Found
- Ensure index.html is in the root of the bucket
- Check CloudFront error pages configuration

### Issue: Old content showing
- Invalidate CloudFront cache
- Check browser cache (hard refresh: Cmd+Shift+R or Ctrl+Shift+R)

## Security Best Practices

1. **Use CloudFront** instead of direct S3 access
2. **Enable HTTPS** with ACM certificate
3. **Block public S3 access** and use CloudFront Origin Access Identity
4. **Enable CloudFront logging** for security monitoring
5. **Use AWS WAF** for additional protection (optional)

## Backup Strategy

```bash
# Backup current deployment
aws s3 sync s3://your-portfolio-bucket s3://your-portfolio-bucket-backup
```

## Rollback

```bash
# Restore from backup
aws s3 sync s3://your-portfolio-bucket-backup s3://your-portfolio-bucket --delete
```

---

For questions or issues, contact: s92fotso@gmail.com

