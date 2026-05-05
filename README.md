# Gestion Étudiant — Projet Complet (Parties 1→4)

## Structure

```
projet-etudiants/
├── api-spring-boot/          # Micro service Étudiant (Spring Boot + JPA + Redis)
│   ├── src/main/             # Code source principal
│   ├── src/test/
│   │   ├── unit/             # [P4] Tests unitaires JUnit 5 + Mockito
│   │   └── integration/      # [P4] Tests intégration Testcontainers
│   └── src/gatling/          # [P4] Tests de stress Gatling
├── auth-service/             # [P4] Auth Node.js + MongoDB + JWT
├── grading-service/          # Micro service Notes (Spring Boot)
├── api-gateway/              # Spring Cloud Gateway
├── eureka-server/            # Service Discovery
├── frontend/
│   └── cypress/e2e/          # [P4] Tests E2E Cypress
├── .github/workflows/        # [P4] CI/CD + publication Xray
├── k8s/                      # Manifests Kubernetes
└── docker-compose.yml        # [P4] Mis à jour avec MongoDB + auth-service
```

## Démarrage rapide

```bash
docker compose up -d
```

| Service        | URL                        |
|----------------|----------------------------|
| Frontend       | http://localhost:3000      |
| API Gateway    | http://localhost:8080      |
| Etudiant API   | http://localhost:8081      |
| Auth Service   | http://localhost:3001      |
| Eureka         | http://localhost:8761      |

## Tests (Partie 4)

```bash
# Tests unitaires + intégration + JaCoCo
cd api-spring-boot && mvn verify

# Tests de stress (app doit tourner sur :8081)
cd api-spring-boot && mvn gatling:test

# Tests E2E Cypress
cd frontend && npx cypress run

# Tests auth-service
cd auth-service && npm test
```

## Auth Service — Endpoints

| Méthode | URL              | Description       |
|---------|------------------|-------------------|
| POST    | /auth/register   | Inscription       |
| POST    | /auth/login      | Connexion → JWT   |
| POST    | /auth/verify     | Vérifier un token |
| GET     | /health          | Health check      |

## Convention Git (GitHub ↔ Jira)

```bash
git checkout -b feature/PROJ-XX-description
git commit -m "PROJ-XX : description de la modification"
```
