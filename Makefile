.PHONY: start-development
start-development: ## Start the development docker image.
	docker-compose up -d --build

.PHONY: stop-development
stop-development: ## Start the development docker image.
	docker-compose down

.PHONY: start-production
start-production: ## Start the development docker image.
	docker build -t headless-ecommerce . && docker run -p 3000:3000 --env-file .env headless-ecommerce