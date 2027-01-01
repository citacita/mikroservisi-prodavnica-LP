# Mikroservisna online prodavnica

**Student:** MOMČILO MARAVIĆ, broj indeksa
**Repozitorijum:** https://github.com/citacita/mikroservisi-prodavnica-LP
**Istorija pull request-ova:** https://github.com/citacita/mikroservisi-prodavnica-LP/pulls?q=is%3Apr
**Aplikacija (lokalni deploy):** http://localhost:3000

## 1\. Opis

Jednostavna online prodavnica napravljena od četiri mikroservisa i API Gateway-a. Cilj projekta je primena DevOps prakse: Git workflow, testiranje, kontejnerizacija, CI/CD, statička analiza i monitoring.

Tehnologije: Node.js, Express, PostgreSQL, RabbitMQ, RxJS, Docker Compose, GitHub Actions, SonarCloud, OpenTelemetry i Grafana.

## 2\. Arhitektura

```mermaid
flowchart LR
    K\[Klijent] --> G\[API Gateway :3000]
    G --> U\[user-service :3004]
    G --> P\[product-service :3001]
    G --> O\[order-service :3002]
    G --> N\[notification-service :3003]
    O -- REST + RxJS --> P
    P --> DB\[(PostgreSQL)]
    O -- poruka --> R\[\[RabbitMQ]]
    R --> N
```

|Servis|Uloga|Endpointi|
|-|-|-|
|api-gateway|jedina ulazna tačka|prosleđuje zahteve, `/health`|
|product-service|proizvodi (iz baze)|`GET /products`, `GET /products/:id`, `/health`|
|order-service|porudžbine|`POST /orders`, `GET /orders`, `/health`|
|notification-service|obaveštenja|`GET /notifications`, `/health`|
|user-service|korisnici|`GET /users`, `GET /users/:id`, `/health`|

### Komunikacija između servisa

* **REST API:** gateway prema servisima i order-service prema product-service.
* **Message Queue (RabbitMQ):** order-service šalje poruku u red `orders`, a notification-service je obrađuje.
* **Reaktivna komunikacija (RxJS):** poziv ka product-service ima timeout od 2 s i još 2 pokušaja u slučaju greške.

## 3\. Pokretanje

Potrebno: Git, Docker Desktop i Node.js 26 (za testove).

```bash
git clone https://github.com/citacita/mikroservisi-prodavnica-LP.git
cd mikroservisi-prodavnica-LP
```

Napraviti fajl `.env` po uzoru na `.env.example`:

```
DB\_PASSWORD=upisi\_lozinku
RABBIT\_PASSWORD=upisi\_lozinku
```

Zatim:

```bash
docker compose up --build -d --wait
```

Primer porudžbine (PowerShell):

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/orders -ContentType "application/json" -Body '{"productId":1,"quantity":2}'
```

Zaustavljanje: `docker compose down`

## 4\. Docker

* Svaki servis ima svoj `Dockerfile` (multi-stage build, `node:26-alpine`, korisnik koji nije root) i `.dockerignore`.
* Lokalno tagovanje: `docker build -t product-service:0.1.0 ./product-service`
* U CI pipeline-u image se taguje commit SHA oznakom i čuva kao artefakt.
* `compose.yaml` definiše mrežu `shop-net`, environment varijable, healthcheck mehanizme i volume `db-data` za bazu.

## 5\. Git workflow

* Razvoj se radi u `feature/...` granama, a izmene ulaze u `main` kroz pull request.
* `main` je zaštićena: merge je moguć tek kada obavezne provere prođu.

## 6\. Testiranje

* **Unit testovi (Jest):** `npm test` u folderu svakog servisa (pre toga `npm ci`).
* **End-to-end test:** `node --test e2e/shop.test.js` (sistem mora biti pokrenut). Test šalje porudžbinu preko gateway-a i proverava da je stiglo obaveštenje.

## 7\. CI pipeline (`.github/workflows/ci.yml`)

Pokreće se na svaki push i pull request.

|Posao|Šta radi|
|-|-|
|build (po servisu)|instalacija, unit testovi, Docker build, čuvanje image-a kao artefakta|
|e2e|podiže ceo sistem i izvršava end-to-end test|
|lint|ESLint|
|sonar|SonarCloud analiza (bagovi, code smells, bezbednost)|

Merenje pokrivenosti testovima u SonarCloud-u je isključeno.

## 8\. CD pipeline i deploy (`.github/workflows/cd.yml`)

Deploy je lokalni, u kontejnerima. Pokreće se kada se pull request spoji u `main`, na self-hosted runner-u.

1. `docker compose up --build -d --wait`
2. provera health endpointa
3. end-to-end provera
4. ispis logova ako neki korak ne uspe

Pre deploy-a moraju biti pokrenuti Docker Desktop i runner (`run.cmd`). Lozinke se čuvaju kao GitHub Secrets.

## 9\. Monitoring i observability

Servisi preko OpenTelemetry-ja šalju logove, metrike i trace-ove u kontejner `grafana/otel-lgtm`.

* Grafana: http://localhost:3005
* Dashboard **Prodavnica** (`monitoring/prodavnica.json`): latency (95. percentil), throughput i error rate
* Trace-ovi: Explore → Tempo
* Logovi: Explore → Loki
* RabbitMQ konzola: http://localhost:15672 (korisnik `shop`)

## 10\. Slike
![Dashboard](docs/dashboard.png)

![Trace porudžbine](docs/trace.png)

![CI pipeline](docs/ci.png)

![CD pipeline](docs/cd.png)

## 11\. Ograničenja i moguća unapređenja

* Porudžbine, obaveštenja i korisnici čuvaju se u memoriji, pa se gube pri restartu. U bazi su samo proizvodi.
* Nema autentifikacije.
* gRPC (opcioni zahtev) nije implementiran.

