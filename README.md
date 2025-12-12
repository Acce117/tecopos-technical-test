# Project - Running Locally (Docker + Docker Compose)

This project is composed of multiple NestJS services and a PostgreSQL database orchestrated via Docker Compose.

Files:
- Compose configuration: [docker-compose.yml](docker-compose.yml)
- Service READMEs:
  - [api-gateway/README.md](api-gateway/README.md)
  - [single-sign-on/README.md](single-sign-on/README.md)
  - [bank-accounts-service/README.md](bank-accounts-service/README.md)

Prerequisites
- Docker (Engine and CLI)
- Docker Compose (v2 or newer)
- Optional: Node.js and npm if you run services locally instead of using Docker

Environment (.env) overview
- Each service has an .env and .env.example that define service-specific variables:
  - API Gateway: [api-gateway/.env.example](api-gateway/.env.example), Dockerfile: [api-gateway/Dockerfile](api-gateway/Dockerfile)
    - NODE_ENV (example: production)
    - THROTTLER_TTL (example: 60000)
    - THROTTLER_LIMIT (example: 100)
  - Single Sign-On (SSO): [single-sign-on/.env.example](single-sign-on/.env.example), Dockerfile: [single-sign-on/Dockerfile](single-sign-on/Dockerfile)
    - NODE_ENV (example: production)
    - DB_HOST (compose service name: postgres-ms1)
    - DB_PORT (example: 5432)
    - DB_NAME (example: sso_db)
    - DB_USER (example: postgres)
    - DB_PASSWORD (example: postgres)
    - JWT_SECRET (example: secretKey)
    - JWT_EXPIRATION (example: "2h")
    - HASH_SALT (example: 10)
  - Bank Accounts Service: [bank-accounts-service/.env.example](bank-accounts-service/.env.example), Dockerfile: [bank-accounts-service/Dockerfile](bank-accounts-service/Dockerfile)
    - TECOPOS_BASE_PATH (example: https://693b1a9d9b80ba7262cc70cc.mockapi.io/)

Docker Compose mapped files and init scripts:
- PostgreSQL in compose mounts an initialization SQL file referenced in compose:
  - `./databases/init-scripts/ms1-init.sql` (check or add this file if you need DB initialization)

Default service ports exposed by Compose
- API Gateway: 3000 (host port 3000 -> container port 3000)
- PostgreSQL: 5432 (host port 5432 -> container port 5432)

How to run (recommended - Docker Compose)
1. Make sure you have the .env files set for each service (copy .env.example to .env if needed):
   - Use [api-gateway/.env.example](api-gateway/.env.example) as template
   - Use [single-sign-on/.env.example](single-sign-on/.env.example) as template
   - Use [bank-accounts-service/.env.example](bank-accounts-service/.env.example) as template
2. Build and start the full stack:
```sh
docker-compose up --build
# or run detached:
docker-compose up -d --build