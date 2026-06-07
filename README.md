# CampusGuard — Security Operations Center

![CI](https://github.com/YOUR_GITHUB/campusguard-cloud/actions/workflows/ci.yml/badge.svg)

A polyglot cloud-native security monitoring system built with .NET, Python, and React.

## Architecture

| Service | Technology | Port |
|---------|-----------|------|
| Frontend | React + Vite + Tailwind | 3000 |
| Backend API | ASP.NET Core 8 | 5000 |
| Worker | Python 3.11 | — |
| Alert Service | Node.js + Express | 6001 |

## Local Setup

```bash
# Clone the repo
git clone https://github.com/YOUR_GITHUB/campusguard-cloud.git
cd campusguard-cloud

# Run with Docker Compose
docker-compose up --build

# Open in browser
open http://localhost:3000
```

## Docker Swarm

```bash
docker swarm init
docker stack deploy -c docker-stack.yml campusguard
docker service ls
```

## Terraform (Azure)

```bash
cd infra
cp terraform.tfvars.example terraform.tfvars
terraform init
terraform plan
terraform apply
```

## CI/CD

- GitHub Actions runs on every push: tests → lint → build → push to Docker Hub
- Jenkins auto-deploys to Azure VM after CI passes

## Team

| Name | Role |
|------|------|
| [Your Name] | DevOps Lead |

## Cloud URL

`http://YOUR_AZURE_IP:3000`
