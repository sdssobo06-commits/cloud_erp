.PHONY: help build dev prod test lint format clean docker-build docker-run docker-stop docker-logs deploy

help:
	@echo "Cloud ERP - Makefile Commands"
	@echo "=============================="
	@echo "make dev          - Start development server"
	@echo "make build        - Build production app"
	@echo "make test         - Run tests"
	@echo "make lint         - Run linter"
	@echo "make format       - Format code"
	@echo "make clean        - Clean build artifacts"
	@echo "make docker-build - Build Docker image"
	@echo "make docker-run   - Run Docker containers (docker-compose)"
	@echo "make docker-stop  - Stop Docker containers"
	@echo "make docker-logs  - Show Docker logs"
	@echo "make deploy       - Deploy to production"

install:
	npm ci --legacy-peer-deps

dev:
	npm run dev

build:
	npm run build

test:
	npm test

lint:
	npm run lint

format:
	npm run format

clean:
	rm -rf dist .output node_modules coverage .turbo

docker-build:
	docker build -t cloud-erp:latest .

docker-run: docker-build
	docker-compose up -d

docker-stop:
	docker-compose down

docker-logs:
	docker-compose logs -f

deploy: build
	@bash scripts/deploy.sh

health:
	@bash scripts/health-check.sh

.DEFAULT_GOAL := help
