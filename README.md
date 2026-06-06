# 🚀 Cloud ERP - Production Ready

A fully configured TanStack Start + React application ready for production deployment with Docker, Nginx, and GitHub CI/CD.

## 📋 What's Included

### ✅ Docker & Containerization

- Multi-stage Dockerfile for optimized builds
- Docker Compose setup with app + Nginx
- `.dockerignore` for efficient builds
- Non-root user for security
- Health checks configured

### 🔐 Nginx Reverse Proxy

- SSL/TLS configuration
- HTTP → HTTPS redirect
- GZIP compression enabled
- Rate limiting (API: 100 req/s, General: 50 req/s)
- Security headers (HSTS, CSP, etc.)
- Static file caching (30 days)
- WebSocket support

### 🔄 CI/CD Pipeline

- GitHub Actions workflows
- Automated Docker image builds
- Container registry push (ghcr.io)
- Security scanning (npm audit, Trivy, CodeQL)
- Manual deployment triggers

### 📦 Deployment Scripts

- `build.sh` - Production build
- `deploy.sh` - Docker deployment
- `health-check.sh` - System health monitoring
- `Makefile` - Convenient commands

### 🛡️ Security Features

- Environment-based configuration
- SSL/TLS encryption
- Rate limiting
- Security headers
- Vulnerability scanning
- Non-root container execution

## 🚀 Quick Start

### Local Development

```bash
npm install --legacy-peer-deps
npm run dev
# Open http://localhost:8080
```

### Local Docker Testing

```bash
docker-compose up --build
# App: http://localhost:3000
# Nginx: http://localhost:80
```

### Production Build

```bash
npm run build
# Creates dist/ and .output/ directories
```

## 📁 Project Structure

```
cloud_erp/
├── Dockerfile              # Production container definition
├── docker-compose.yml      # Local docker setup
├── nginx.conf              # Nginx configuration
├── .dockerignore           # Docker build exclusions
├── .env.example            # Environment template
├── Makefile                # Convenient commands
│
├── .github/
│   └── workflows/
│       ├── deploy.yml      # Push to registry & deploy
│       └── security.yml    # Security scanning
│
├── scripts/
│   ├── build.sh            # Build script
│   ├── deploy.sh           # Deployment script
│   └── health-check.sh     # Health monitoring
│
├── ssl/                    # SSL certificates (production)
├── src/                    # Application source
├── dist/                   # Built frontend (generated)
└── .output/                # Built backend (generated)
```

## 🔧 Configuration

### Environment Variables

Create `.env` file:

```bash
NODE_ENV=production
NITRO_HOST=0.0.0.0
NITRO_PORT=3000
LOG_LEVEL=info
```

See `.env.example` for all options.

## 📊 Available Commands

Using npm:

```bash
npm run dev           # Development server
npm run build         # Production build
npm run build:dev     # Development build
npm run preview       # Preview production build
npm run lint          # Run linter
npm run format        # Format code
```

Using make:

```bash
make dev              # Start dev server
make build            # Build app
make docker-build     # Build Docker image
make docker-run       # Run Docker containers
make docker-stop      # Stop containers
make deploy           # Full deployment
make health           # Health check
make help             # Show all commands
```

## 🐳 Docker Deployment

### Build Image

```bash
docker build -t cloud-erp:latest .
```

### Run with Docker Compose

```bash
docker-compose up -d
```

### View Logs

```bash
docker-compose logs -f app
docker-compose logs -f nginx
```

### Health Check

```bash
bash scripts/health-check.sh
```

## 🔄 GitHub Actions CI/CD

The pipeline automatically triggers on:

- Push to `main` or `production` branches
- Manual trigger from GitHub Actions tab

### Steps:

1. **Build & Test** - Install deps, lint, build
2. **Docker Build** - Create container image
3. **Push to Registry** - Push to ghcr.io
4. **Deploy** - Your custom deployment step

### Setup:

1. Ensure GitHub Actions is enabled
2. Configure your deployment secrets (optional)
3. Push to trigger, or run manually

### Deployment Options:

- **AWS ECS** - Container orchestration
- **Kubernetes** - Container orchestration
- **VPS/Dedicated Server** - SSH + Docker
- **Docker Swarm** - Clustering

See `production-deploy.md` for detailed instructions.

## 🔐 Production Checklist

- [ ] Configure SSL certificates in `ssl/` directory
- [ ] Update `docker-compose.yml` for your domain
- [ ] Configure `.env` with production values
- [ ] Set up GitHub Actions secrets if needed
- [ ] Test locally with `docker-compose up`
- [ ] Push to `main` branch to trigger CI/CD
- [ ] Monitor with health-check scripts
- [ ] Set up log aggregation
- [ ] Configure monitoring/alerting
- [ ] Set up automated backups

## 📚 Documentation

- **[production-deploy.md](production-deploy.md)** - Detailed deployment guide
- **[nginx.conf](nginx.conf)** - Nginx configuration
- **[docker-compose.yml](docker-compose.yml)** - Docker setup
- **[.github/workflows/deploy.yml](.github/workflows/deploy.yml)** - CI/CD pipeline

## 🆘 Troubleshooting

### App won't start

```bash
docker-compose logs app
```

### Nginx connection refused

```bash
docker-compose logs nginx
docker-compose ps
```

### Build failures

```bash
docker build -t cloud-erp:latest . --no-cache
```

### SSL certificate issues

```bash
openssl s_client -connect localhost:443
```

## 📞 Support

For issues or questions:

1. Check `production-deploy.md`
2. Review logs: `docker-compose logs`
3. Run health check: `bash scripts/health-check.sh`
4. Check GitHub Actions workflow runs

## 📄 License

This project uses the Lovable template configuration. See individual package licenses for details.

---

**Ready to deploy?** Start with `docker-compose up --build` or follow `production-deploy.md` for full setup!
