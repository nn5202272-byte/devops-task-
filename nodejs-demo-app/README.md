# 🚀 Node.js Demo App — CI/CD Pipeline with GitHub Actions & Docker

A simple Node.js + Express web app demonstrating a complete CI/CD pipeline using **GitHub Actions** and **DockerHub**.

---

## 📁 Project Structure

```
nodejs-demo-app/
├── .github/
│   └── workflows/
│       └── main.yml        # GitHub Actions CI/CD workflow
├── app.js                  # Main Express app
├── app.test.js             # Jest unit tests
├── Dockerfile              # Docker image definition
├── .dockerignore
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ CI/CD Pipeline Overview

The pipeline runs automatically on every **push to `main`** and has two jobs:

```
Push to main
    │
    ▼
[JOB 1] test
    ├── Checkout code
    ├── Setup Node.js 18
    ├── npm install
    └── npm test  ✅
    │
    ▼ (only if tests pass)
[JOB 2] build-and-push
    ├── Checkout code
    ├── Login to DockerHub
    ├── docker build
    └── docker push  ✅
```

---

## 🔐 Setting Up GitHub Secrets

Before the pipeline works, add these two secrets in your GitHub repo:

1. Go to your repo → **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret** and add:

| Secret Name       | Value                        |
|-------------------|------------------------------|
| `DOCKER_USERNAME` | Your DockerHub username      |
| `DOCKER_PASSWORD` | Your DockerHub access token  |

> ⚠️ Use a DockerHub **Access Token** (not your password). Create one at: https://hub.docker.com/settings/security

---

## 🐳 Run Locally with Docker

```bash
# Build the image
docker build -t nodejs-demo-app .

# Run the container
docker run -p 3000:3000 nodejs-demo-app

# Visit in browser
http://localhost:3000
http://localhost:3000/health
```

---

## 🧪 Run Tests Locally

```bash
npm install
npm test
```

---

## 🏃 Run App Locally (without Docker)

```bash
npm install
npm start
# App runs at http://localhost:3000
```

---

## 📋 Interview Questions & Answers

### 1. What is CI/CD?
**CI (Continuous Integration)** is the practice of automatically testing and integrating code changes into a shared repo. **CD (Continuous Deployment/Delivery)** automatically deploys the tested code to a server or registry. Together, CI/CD eliminates manual steps and speeds up the software delivery cycle.

### 2. How do GitHub Actions work?
GitHub Actions is an automation platform built into GitHub. You define **workflows** in `.github/workflows/*.yml` files. These workflows are triggered by events (like `push`, `pull_request`), and run a series of **jobs** on virtual machines called **runners**. Each job has multiple **steps** that execute commands or reusable **actions**.

### 3. What are runners?
Runners are the virtual machines (servers) that execute your workflow jobs. GitHub provides **hosted runners** (e.g., `ubuntu-latest`, `windows-latest`, `macos-latest`) for free. You can also set up **self-hosted runners** on your own infrastructure for more control or performance.

### 4. Difference between jobs and steps?
| | **Job** | **Step** |
|---|---|---|
| Definition | A collection of steps that run on the same runner | A single task inside a job |
| Runs on | Its own fresh virtual machine | Same machine as the job |
| Parallelism | Jobs run in parallel by default | Steps run sequentially |
| Dependency | Use `needs:` to make jobs sequential | Steps are always sequential |

### 5. How to secure secrets in GitHub Actions?
- Store sensitive values (passwords, tokens, API keys) in **GitHub Secrets** (Settings → Secrets → Actions).
- Reference them in workflows as `${{ secrets.SECRET_NAME }}` — they are never exposed in logs.
- Never hardcode credentials in your workflow `.yml` or source code.
- Use **DockerHub Access Tokens** instead of passwords for Docker login.

### 6. How to handle deployment errors?
- Use `needs:` to chain jobs — deployment only runs if tests pass.
- Add `if: failure()` steps to send notifications (Slack, email) on failure.
- Use `continue-on-error: false` (default) so failures stop the pipeline.
- Check the **Actions tab** in GitHub for detailed logs per step.
- Use `docker inspect` and container logs to debug runtime issues.

### 7. Explain the Docker build-push workflow.
1. **`docker build`** — Reads the `Dockerfile`, executes each instruction layer-by-layer, and produces a local image tagged with a name.
2. **`docker login`** — Authenticates with DockerHub (or another registry) using credentials.
3. **`docker push`** — Uploads the locally built image to the remote registry, making it available for deployment anywhere.

In GitHub Actions, the `docker/login-action` handles login securely, then we run `docker build` and `docker push` as shell commands.

### 8. How can you test a CI/CD pipeline locally?
- Use **[act](https://github.com/nektos/act)** — a CLI tool that runs GitHub Actions workflows locally using Docker.
  ```bash
  # Install act, then:
  act push
  ```
- Test individual steps manually (e.g., run `npm test`, `docker build` locally before pushing).
- Use a **feature branch** and push to it — create a workflow trigger for that branch to test without affecting `main`.
- Check GitHub's **dry-run** or use workflow `workflow_dispatch` trigger for manual testing.

---

## 🛠 Tools Used
- **Node.js** — Runtime
- **Express** — Web framework
- **Jest + Supertest** — Testing
- **Docker** — Containerization
- **DockerHub** — Image registry
- **GitHub Actions** — CI/CD automation
