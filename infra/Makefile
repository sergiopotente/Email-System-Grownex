.PHONY: help up down logs clean restart db-shell redis-shell test-email

help: ## Muestra esta ayuda
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

up: ## Levanta todos los servicios
	docker compose up -d
	@echo "✅ Servicios levantados"
	@echo "📊 Postgres: postgresql://platform:platform_dev@localhost:5432/cold_outreach"
	@echo "🔴 Redis: redis://localhost:6379"
	@echo "📧 Mailhog UI: http://localhost:8025"
	@echo "📬 IMAP Server: localhost:1143 (user: test@example.com, pass: test)"

up-debug: ## Levanta servicios + herramientas de debug (pgAdmin, Redis Commander)
	docker compose --profile debug up -d
	@echo "✅ Servicios + Debug tools levantados"
	@echo "🔧 pgAdmin: http://localhost:5050 (admin@example.com / admin)"
	@echo "🔧 Redis Commander: http://localhost:8081"

down: ## Detiene todos los servicios
	docker compose down

down-volumes: ## Detiene servicios y elimina volúmenes (⚠️ BORRA DATOS)
	docker compose down -v

logs: ## Muestra logs de todos los servicios
	docker compose logs -f

logs-api: ## Logs de Postgres
	docker compose logs -f postgres

logs-redis: ## Logs de Redis
	docker compose logs -f redis

logs-mailhog: ## Logs de Mailhog
	docker compose logs -f mailhog

restart: ## Reinicia todos los servicios
	docker compose restart

restart-db: ## Reinicia solo Postgres
	docker compose restart postgres

db-shell: ## Abre shell de Postgres
	docker compose exec postgres psql -U platform -d cold_outreach

redis-shell: ## Abre shell de Redis
	docker compose exec redis redis-cli

test-email: ## Envía un email de prueba a Mailhog
	@echo "Enviando email de prueba..."
	@curl -v --url 'smtp://localhost:1025' \
		--mail-from 'test@example.com' \
		--mail-rcpt 'recipient@example.com' \
		--upload-file - <<EOF
	From: Test Sender <test@example.com>
	To: Recipient <recipient@example.com>
	Subject: Test Email from Cold Outreach Platform
	
	This is a test email sent via Mailhog.
	Check http://localhost:8025 to see it.
	EOF
	@echo "\n✅ Email enviado. Ver en: http://localhost:8025"

health: ## Verifica salud de los servicios
	@echo "🔍 Verificando servicios..."
	@docker compose ps
	@echo "\n🐘 Postgres:"
	@docker compose exec -T postgres pg_isready -U platform -d cold_outreach || echo "❌ Postgres no disponible"
	@echo "\n🔴 Redis:"
	@docker compose exec -T redis redis-cli ping || echo "❌ Redis no disponible"

clean: ## Limpia contenedores, volúmenes e imágenes (⚠️ DESTRUCTIVO)
	docker compose down -v --rmi local --remove-orphans
	@echo "✅ Limpieza completa"

backup-db: ## Backup de la base de datos
	@mkdir -p backups
	@docker compose exec -T postgres pg_dump -U platform cold_outreach > backups/backup_$$(date +%Y%m%d_%H%M%S).sql
	@echo "✅ Backup creado en backups/"

restore-db: ## Restaura backup más reciente (requiere archivo en backups/)
	@echo "⚠️  Restaurando último backup..."
	@docker compose exec -T postgres psql -U platform -d cold_outreach < $$(ls -t backups/*.sql | head -1)
	@echo "✅ Base de datos restaurada"

