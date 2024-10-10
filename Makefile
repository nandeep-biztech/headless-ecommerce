.PHONY: start-development
start-development: ## Start the development docker image.
	docker-compose up -d --build

.PHONY: dev-logs
dev-logs: ## Start the development logs.
	docker logs -f $(shell docker ps -a --filter ancestor=headless-ecommerce_app:latest --format "{{.ID}}" | head -n 1)

.PHONY: stop-development
stop-development: ## Start the development docker image.
	docker-compose down

.PHONY: start-production
start-production: ## Start the development docker image.
	docker-compose down && docker build -t headless-ecommerce . && docker run -p 3000:3000 --env-file .env headless-ecommerce