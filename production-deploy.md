# Cloud ERP - Production Deployment Guide

## Overview

This guide helps you deploy the Cloud ERP application to production using Docker, Nginx, and GitHub Pipelines.

## Quick Start

### 1. Local Docker Testing

```bash
# Build and run with Docker Compose
docker-compose up --build

# The app will be available at:
# - App: http://localhost:3000
# - Nginx: http://localhost:80
```

### 2. Building the Docker Image

```bash
# Build image
docker build -t cloud-erp:latest .

# Run container
docker run -p 3000:3000 -e NODE_ENV=production cloud-erp:latest
```

## GitHub Deployment Pipeline

### Setup Steps

1. **Enable GitHub Container Registry**
   - Go to your GitHub repository settings
   - Under "Actions", enable GitHub Actions if not already enabled

2. **Configure Secrets** (optional)
   - Add any required secrets in: Settings → Secrets and variables → Actions
   - The pipeline uses `GITHUB_TOKEN` automatically

3. **Trigger Deployment**
   - Push to `main` or `production` branch
   - Or manually trigger via Actions tab → "Deploy to Production" → "Run workflow"

### Pipeline Stages

1. **Build & Test**
   - Installs dependencies
   - Runs linter
   - Builds application
   - Creates Docker image

2. **Push to Registry**
   - Pushes image to GitHub Container Registry (ghcr.io)
   - Tags with branch, version, and commit SHA

3. **Deploy**
   - Configurable deployment step (see below)

## Production Deployment Options

### Option A: AWS ECS

```yaml
# Update .github/workflows/deploy.yml deploy step
- name: Deploy to ECS
  run: |
    aws ecs update-service \
      --cluster prod-cluster \
      --service cloud-erp \
      --force-new-deployment \
      --region us-east-1
  env:
    AWS_ACCESS_KEY_ID: ${{ secrets.AWS_ACCESS_KEY_ID }}
    AWS_SECRET_ACCESS_KEY: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
```

### Option B: Kubernetes

```yaml
- name: Deploy to Kubernetes
  run: |
    kubectl set image deployment/cloud-erp \
      app=ghcr.io/${{ github.repository }}:latest \
      --record
  env:
    KUBECONFIG: ${{ secrets.KUBECONFIG }}
```

### Option C: VPS/Dedicated Server

```bash
# SSH to your server and:
docker pull ghcr.io/your-org/cloud-erp:latest
docker stop cloud-erp || true
docker run -d \
  --name cloud-erp \
  -p 3000:3000 \
  --restart unless-stopped \
  ghcr.io/your-org/cloud-erp:latest
```

### Option D: Self-hosted Docker Compose

```bash
# On your server
docker-compose down
docker-compose pull
docker-compose up -d
```

## Nginx Configuration

### SSL/HTTPS Setup

1. **Generate SSL Certificates**

   ```bash
   # Using Let's Encrypt with Certbot
   sudo certbot certonly --standalone -d yourdomain.com

   # Copy to ssl directory
   mkdir -p ssl
   cp /etc/letsencrypt/live/yourdomain.com/fullchain.pem ssl/cert.pem
   cp /etc/letsencrypt/live/yourdomain.com/privkey.pem ssl/key.pem
   ```

2. **Auto-renewal**
   ```bash
   # Update docker-compose volumes for Let's Encrypt
   - /etc/letsencrypt/live:/etc/nginx/ssl:ro
   ```

### Nginx Features Included

- HTTP → HTTPS redirect
- SSL/TLS 1.2+
- GZIP compression
- Rate limiting (50-100 req/s)
- Security headers (HSTS, CSP, etc.)
- Static file caching (30 days)
- API endpoint rate limiting (100 req/s)
- WebSocket support

## Environment Variables

Create `.env` file based on `.env.example`:

```bash
NODE_ENV=production
NITRO_HOST=0.0.0.0
NITRO_PORT=3000
LOG_LEVEL=info
```

## Security Best Practices

✅ **Implemented:**

- Non-root user in Docker
- Health checks
- Security headers in Nginx
- Rate limiting
- SSL/TLS encryption
- Signal handling with dumb-init

⚠️ **Additional Steps:**

- [ ] Set up monitoring (DataDog, New Relic, etc.)
- [ ] Configure logging aggregation (ELK, CloudWatch)
- [ ] Enable DDoS protection (Cloudflare, AWS Shield)
- [ ] Set up automated backups
- [ ] Regular security audits

## Troubleshooting

### Container won't start

```bash
docker logs cloud-erp-app
```

### Nginx connection refused

```bash
docker-compose ps
docker-compose logs nginx
```

### High CPU/Memory usage

```bash
docker stats
# Consider adjusting Node.js memory limit
# Add to Dockerfile: NODE_OPTIONS="--max-old-space-size=512"
```

### SSL certificate issues

```bash
# Verify certificate
openssl s_client -connect localhost:443

# Regenerate if needed
rm ssl/*.pem
certbot certonly --standalone -d yourdomain.com
```

## Monitoring & Logs

```bash
# View real-time logs
docker-compose logs -f app

# View Nginx logs
docker-compose logs -f nginx

# View container stats
docker stats cloud-erp-app
```

## Scaling

For multiple instances:

```yaml
# docker-compose.yml
services:
  app:
    deploy:
      replicas: 3
```

Or use Kubernetes/Docker Swarm for orchestration.

## Rollback Procedure

```bash
# Revert to previous image
docker-compose down
git checkout HEAD~1 docker-compose.yml
docker-compose up -d
```

## CI/CD Integration

Your GitHub Actions pipeline automatically:

- Builds on every push to `main`/`production`
- Runs security audits (npm audit, Trivy, CodeQL)
- Creates Docker images
- Pushes to GitHub Container Registry

Push to trigger, or run manually from Actions tab.

---

For questions or issues, check the logs and GitHub Actions workflow runs.
