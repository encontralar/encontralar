## Infraestrutura EncontraLar

Provisionamento de cloud, containers, monitoramento e pipelines de deploy.

### Estrutura sugerida
- terraform/ — infraestrutura como código
- docker/ — Dockerfiles e docker-compose
- .github/workflows/ — CI/CD
- monitoring/ — alertas e dashboards

### Stack sugerida
Terraform + Docker + GitHub Actions + AWS/GCP

### Rodar
terraform init
terraform plan
terraform apply