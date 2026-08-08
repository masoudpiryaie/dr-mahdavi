#!/usr/bin/env bash
set -euo pipefail
docker compose up -d db wordpress adminer
echo "Waiting for WordPress..."
for i in {1..60}; do
  if curl -fsS http://localhost:8080 >/dev/null 2>&1; then break; fi
  sleep 2
done
if ! docker compose run --rm wpcli core is-installed >/dev/null 2>&1; then
  docker compose run --rm wpcli core install --url=http://localhost:8080 --title="Dr. Mahdavi Local CMS" --admin_user=admin --admin_password=admin-local-only --admin_email=admin@example.test --skip-email
fi
docker compose run --rm wpcli plugin activate drmahdavi-headless-core
docker compose run --rm wpcli rewrite structure '/%postname%/' --hard
docker compose run --rm wpcli term create content_language en --porcelain >/dev/null 2>&1 || true
docker compose run --rm wpcli term create content_language fa --porcelain >/dev/null 2>&1 || true
docker compose run --rm wpcli term create content_language ar --porcelain >/dev/null 2>&1 || true
curl -fsS http://localhost:8080/wp-json/drmahdavi/v1/health
echo "WordPress: http://localhost:8080 | Admin: http://localhost:8080/wp-admin | Adminer: http://localhost:8081"
