# Full Stack Monitoring Project

This project demonstrates a full-stack application (Node.js Backend + Next.js Frontend) monitored by Prometheus and Grafana.

## Stack
- **Backend**: Node.js, Express, Prisma
- **Database**: MySQL, phpMyAdmin
- **Frontend**: Next.js
- **Monitoring**: Prometheus, Grafana
- **Infrastructure**: Docker Compose

## Prerequisites
- Docker & Docker Compose installed

## Getting Started

1. **Start the stack**:
   ```bash
   docker-compose up -d --build
   ```

2. **Access the services**:
   - **Frontend**: [http://localhost:3000](http://localhost:3000)
   - **Backend API**: [http://localhost:4000](http://localhost:4000)
   - **Prometheus**: [http://localhost:9090](http://localhost:9090)
   - **Grafana**: [http://localhost:3001](http://localhost:3001) (User: `admin`, Pass: `admin`)
   - **phpMyAdmin**: [http://localhost:8080](http://localhost:8080)

3. **Verify Monitoring**:
   - Go to Grafana -> Dashboards.
   - You should see "Backend Monitoring" dashboard.
   - Make some requests to the backend (e.g., refresh `http://localhost:4000/users`) to see metrics populate.

## Development Status
All components are containerized. The backend runs migrations automatically (via docker command or manual step if needed, currently `prisma generate` is in Dockerfile, migration might need `prisma migrate deploy` if using migration files, but `db push` is often easier for dev).

*Note: The backend Dockerfile runs `prisma generate`. For the first run, if you don't have migration files, you might need to run `npx prisma db push` inside the container or locally pointing to the DB.*

## Development Status

### PromQl Commands to execute:
0. rate(http_requests_total[1m])

1. HTTP Request Rate & Status Codes
   sum(rate(http_requests_total[5m])) by (status_code, method, path)

2. Application Response Time (P95 Latency)
   histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le, path))

