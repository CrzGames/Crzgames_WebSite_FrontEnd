# Crzgames - Website / Front-end
## TODO / WARNING
- TailwindCSS v3.x marche très bien mais dès qu'ont passe a la v4.x c'est catastrophique, danger si upgrade.

<br /><br /><br /><br />


## <span style="color: green;">Tech Stack 🛠</span>

- Vue.js (framework front-end)
- Vite (bundler)
- NodeJS (environnement)
- Cypress (tests e2e)
- Vitest (tests unitaire)
- CI / CD (Github actions)
- Docker / Docker Compose (Develop)
- Kubernetes (Staging / Prod)
- API External : https://exchangeratesapi.io/ / proxycheck.io

<br /><br /><br /><br />


## <span style="color: red;">Launch the project WITH Docker</span>
### Setup Environment
1. Download and Install Docker Desktop : https://www.docker.com/products/docker-desktop/

### Cycle Development :
1. Open Docker Desktop.
2. Run command :
    ```bash
    # Start the development server on http://localhost:1450 (Vue.js + Vite)
    docker-compose up
    ```
   
<br />

## <span style="color: red;">Launch the project WITHOUT Docker</span>
### Setup Environment
```bash
# nvm
# nvm install : https://github.com/coreybutler/nvm-windows/releases
# Install Node.js latest LTS
nvm install lts && nvm use lts

# npm
# Install dependencies
npm install
```
### Cycle Development :
Start the development server on http://localhost:1450
```sh
# npm
npm run dev
```

<br /><br /><br /><br />

## <span style="color: green">Unit / E2E Tests</span>
### Development :
```sh
# npm
# test e2e (Cypress)
# No GUI
npm run test:e2e:dev:chrome
npm run test:e2e:dev:firefox
npm run test:e2e:dev:edge

# GUI
npm run test:e2e:dev:gui:chrome
npm run test:e2e:dev:gui:firefox
npm run test:e2e:dev:gui:edge



# npm
# test unit (Vitest)
# No GUI
npm run test:unit:dev

# GUI
npm run test:unit:dev:gui
```

### Staging :
```sh
# npm
# test e2e (Cypress)
Production use Docker to pipeline CI/CD

# npm
# test unit (Vitest)
npm run test:unit:staging-prod
```

### Production :
```sh
# npm
# test e2e (Cypress)
Production use Docker to pipeline CI/CD

# npm
# test unit (Vitest)
npm run test:unit:staging-prod
```

<br /><br /><br /><br />


## <span style="color: green">Production :</span>
