---
description: How to start the project after a restart
---
# Project Startup Guide

## 1. Start Infrastructure (Docker)
This starts the Database, Backend (API), Prometheus, and Grafana.

1.  Open your terminal (Command Prompt or PowerShell).
2.  Navigate to the project folder:
    ```bash
    cd c:\Users\USER\projectroot
    ```
3.  Start the containers:
    ```bash
    docker-compose up -d
    ```

## 2. Start Frontend (Development)
This starts the Next.js frontend with hot-reloading for development.

1.  Open a new terminal tab (or a separate window).
2.  Navigate to the frontend folder:
    ```bash
    cd c:\Users\USER\projectroot\frontend
    ```
3.  Start the dev server:
    ```bash
    npm run dev
    ```

## 3. Access the Project
- **Frontend**: [http://localhost:3000](http://localhost:3000) (or the port shown in terminal, e.g., 3001/3002 if 3000 is busy)
- **Backend API**: [http://localhost:4002](http://localhost:4002)
- **Database (phpMyAdmin)**: [http://localhost:8080](http://localhost:8080)
- **Prometheus**: [http://localhost:9090](http://localhost:9090)
- **Grafana**: [http://localhost:3001](http://localhost:3001)
